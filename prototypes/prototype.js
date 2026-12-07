const stage = document.querySelector("#stage");
const editor = document.querySelector("#editor");
const status = document.querySelector("#status");
const fmp = new URLSearchParams(location.search).get("view") === "fmp";
const view = fmp ? "fmp" : "action";
const heading = fmp ? "Forest Management Plan" : "Action Log";
document.title = heading + " Prototype";
document.querySelector("#workspace-title").textContent = heading;
stage.setAttribute("aria-label", document.title);
stage.append(document.querySelector("#" + view + "-template").content.cloneNode(true));

function node(tag, text, className) {
  const result = document.createElement(tag);
  if (text) result.textContent = text;
  if (className) result.className = className;
  return result;
}

function button(text, onClick, className = "primary") {
  const control = node("button", text, className);
  control.type = "button";
  control.addEventListener("click", onClick);
  return control;
}

function panel(title, content, submitLabel, onSubmit) {
  editor.innerHTML =
    '<form class="dialog-form"><header class="panel-head"><h2 id="editor-title"></h2>' +
    '<button class="close-panel" type="button" aria-label="Close window">×</button></header>' +
    '<div class="panel-body">' + content + '</div><footer class="panel-footer"></footer></form>';
  editor.querySelector("h2").textContent = title;
  editor.querySelector(".close-panel").onclick = () => editor.close();
  const form = editor.querySelector("form");
  const footer = editor.querySelector("footer");
  footer.append(button(submitLabel ? "Cancel" : "Close", () => editor.close(), "secondary"));
  if (submitLabel) {
    const submit = node("button", submitLabel, "primary");
    submit.type = "submit";
    footer.append(submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      onSubmit(new FormData(form));
    });
  } else {
    form.addEventListener("submit", event => event.preventDefault());
  }
  if (!editor.open) editor.showModal();
  return form;
}

function setFields(form, values) {
  for (const [name, value] of Object.entries(values)) {
    const field = form.elements.namedItem(name);
    if (!field) continue;
    if (field.type === "checkbox") field.checked = Boolean(value);
    else field.value = value;
  }
}

function announce(message) {
  status.textContent = message;
}

if (fmp) initFmp();
else initActionLog();

function initActionLog() {
  const records = [
    ["Farm 1", "CB Audit", true, false, "Group Scheme 1"],
    ["Farm 2", "Ad hoc", true, false, "Group Scheme 1"],
    ["Farm 3", "Audit", false, false, "Group Scheme 2"],
    ["Farm 4", "Audit", false, true, "Group Scheme 2"],
    ["Farm 5", "Audit", false, true, "Group Scheme 2"],
  ].map(([farm, type, major, closed, scheme], index) => ({
    farm, type, major, closed, scheme, finding: "Test finding " + (index + 1),
    reason: "Management", raised: "2024-02-26", due: "2024-06-26",
    required: "Sample corrective action " + (index + 1),
  }));
  const rows = document.querySelector("#action-rows");
  const search = document.querySelector("#action-search");

  function refresh() {
    rows.replaceChildren();
    const term = search.value.trim().toLowerCase();
    const matches = records.filter(record =>
      [record.farm, record.finding, record.type, record.scheme].some(value => value.toLowerCase().includes(term))
    );
    for (const record of matches) {
      const row = node("tr", "", "action-row");
      const controls = node("td", "", "record-actions");
      if (!record.closed) controls.append(button("Edit", () => editAction("edit", record)));
      const inspect = button("View", () => editAction("view", record));
      inspect.setAttribute("aria-label", "View action for " + record.farm);
      controls.append(inspect);
      const label = record.closed ? "Closed" : record.major ? "Major" : "Minor";
      const statusCell = node("td");
      const flag = node("span", label, "flag " + label.toLowerCase());
      statusCell.append(flag);
      flag.append(button(record.closed ? "View" : "Close", () => editAction(record.closed ? "view" : "close", record), ""));
      const values = [record.raised, record.due, record.closed ? record.due : "Pending", record.scheme,
        record.scheme === "Group Scheme 2" ? "Region 2" : "Region 1", record.farm, record.type, record.finding, record.required];
      row.append(controls, statusCell, ...values.map(value => node("td", value)));
      rows.append(row);
    }
    if (!matches.length) {
      const row = node("tr");
      const message = node("td", "No actions found.", "empty");
      message.colSpan = 11;
      row.append(message);
      rows.append(row);
    }
  }

  function editAction(mode, record) {
    const labels = { add: "Create Action", edit: "Edit Action", view: "View Action", close: "Close Action" };
    const content = '<div class="fields"><label class="field wide">Finding Name and Description<textarea name="finding" required></textarea></label>' +
      '<label class="field">Type<select name="type"><option>Ad hoc</option><option>Audit</option><option>CB Audit</option></select></label>' +
      '<label class="switch"><input name="major" type="checkbox"> Major Action</label>' +
      '<label class="field">Date Raised<input name="raised" type="date" required></label>' +
      '<label class="field">Due Date<input name="due" type="date" required></label>' +
      '<label class="field">Group Scheme<select name="scheme"><option>Group Scheme 1</option><option>Group Scheme 2</option></select></label>' +
      '<label class="field">Farm<input name="farm" required></label>' +
      '<label class="field">NC Reason<select name="reason"><option>Management</option><option>Environmental</option><option>Operational</option></select></label>' +
      '<label class="field wide">Action Required<textarea name="required"></textarea></label></div>';
    const form = panel(labels[mode], content, mode === "view" ? "" : "Confirm", data => {
      const values = Object.fromEntries(data);
      values.major = data.has("major");
      values.closed = mode === "close";
      if (mode === "add") records.unshift(values);
      else Object.assign(record, values);
      editor.close();
      search.value = "";
      refresh();
      announce(mode === "add" ? "Action added." : mode === "close" ? "Action closed." : "Action updated.");
    });
    setFields(form, record ?? { raised: "2024-02-26", due: "2024-06-26", major: true });
    if (mode === "view") {
      form.querySelectorAll("input, textarea, select").forEach(control => { control.disabled = true; });
    }
  }

  stage.querySelector(".action-add").onclick = () => editAction("add");
  stage.querySelector(".action-summary").onclick = () => {
    const count = records.filter(record => record.closed).length;
    panel("Action Summary", '<p>Total actions <strong>' + records.length + '</strong></p><p>Open <strong>' +
      (records.length - count) + '</strong></p><p>Closed <strong>' + count + '</strong></p>');
  };
  stage.querySelector(".action-multiple").onclick = () => {
    const open = records.filter(record => !record.closed);
    if (!open.length) {
      panel("Close Multiple Actions", "<p>There are no open actions.</p>");
      return;
    }
    const form = panel("Close Multiple Actions", '<div class="close-options"></div>', "Confirm", data => {
      const selected = data.getAll("action");
      if (!selected.length) {
        form.querySelector(".selection-message").textContent = "Select at least one action.";
        return;
      }
      for (const index of selected) open[Number(index)].closed = true;
      editor.close();
      refresh();
      announce(selected.length + " actions closed.");
    });
    const options = form.querySelector(".close-options");
    open.forEach((record, index) => {
      const label = node("label");
      const input = node("input");
      input.type = "checkbox";
      input.name = "action";
      input.value = index;
      label.append(input, " " + record.farm);
      options.append(label);
    });
    const message = node("p", "", "selection-message");
    message.setAttribute("role", "alert");
    options.append(message);
  };
  search.addEventListener("input", refresh);
  refresh();
}

function initFmp() {
  const register = document.querySelector("#circle-register");
  const rows = document.querySelector("#circle-rows");
  const start = document.querySelector(".circle-link");
  const home = start.closest(".fmp-home");
  const names = ["Details", "Parameters", "Create Working Circle"];
  const activityOptions = ["Test Activity 1", "Test Activity 2", "Test Activity 3", "Test Activity 4", "Test Activity 5"];
  const sampleActivities = [
    { name: activityOptions[0], method: "Manual", timing: 12, plant: false },
    { name: activityOptions[1], method: "Manual", timing: 1, plant: false },
    { name: activityOptions[2], method: "Manual", timing: 1, plant: true },
  ];
  const circles = [
    { scheme: "Group Scheme 1", code: "TEST-WC-01", name: "Working Circle 1", species: "Species Group 1", product: "Product Group 1", active: true, activities: sampleActivities },
    { scheme: "Group Scheme 2", code: "TEST-WC-02", name: "Working Circle 2", species: "Species Group 2", product: "Product Group 2", active: true, activities: [] },
  ];

  function refresh() {
    rows.replaceChildren();
    circles.forEach((circle, index) => {
      const row = node("tr");
      const edit = node("td");
      edit.append(button("Edit", () => startWizard(index)));
      row.append(edit, ...[circle.scheme, circle.code, circle.name, circle.species, circle.product,
        circle.active ? "Active" : "Inactive"].map(value => node("td", value)));
      rows.append(row);
    });
  }

  function startWizard(index) {
    const existing = circles[index];
    const draft = {
      scheme: "Group Scheme 1", code: "", name: "", description: "", species: "Species Group 1", product: "Product Group 1",
      rotation: 25, yield: 0, method: "Manual", active: true, ...existing,
      activities: (existing?.activities ?? sampleActivities).map(activity => ({ ...activity })),
    };
    const contents = [
      '<h3>Working Circle Details</h3><div class="fields">' +
      '<label class="field">Groupscheme<select name="scheme"><option>Group Scheme 1</option><option>Group Scheme 2</option></select></label>' +
      '<label class="field">Id<input name="code" required></label>' +
      '<label class="field wide">Working Circle Name<input name="name" required></label>' +
      '<label class="field wide">Description<textarea name="description"></textarea></label></div>',
      '<h3>Working Circle Parameters</h3><div class="fields">' +
      '<label class="field">Species Group<select name="species"><option>Species Group 1</option><option>Species Group 2</option><option>Species Group 3</option></select></label>' +
      '<label class="field">Product Group<select name="product"><option>Product Group 1</option><option>Product Group 2</option><option>Product Group 3</option></select></label>' +
      '<label class="field">Rotation Age (Years)<input name="rotation" type="number" min="1" required></label>' +
      '<label class="field">Expected Yield (m³/ha)<input name="yield" type="number" min="0" step="any"></label></div>',
      '<h3>Add Activity to your Working Circle</h3><div class="fields">' +
      '<label class="field">Select Method<select name="method"><option>Hybrid</option><option>Manual</option><option>Chemical</option><option>Mechanical</option></select></label>' +
      '<label class="field">Select Activity<select id="select-activity"><option value="">Select Activity</option>' +
      activityOptions.map(name => "<option>" + name + "</option>").join("") + '</select></label></div>' +
      '<h3 class="activity-heading">Activities Added to the Working Circle</h3><div class="activities"></div>' +
      '<label class="switch"><input name="active" type="checkbox"> Working Circle is Active</label>',
    ];

    function show(step) {
      const steps = '<ol class="steps" aria-label="Working Circle steps">' + names.map((name, position) =>
        '<li' + (position === step ? ' aria-current="step"' : position < step ? ' class="complete"' : '') +
        '>' + name + '<span>' + (position < step ? '✓' : position + 1) + '</span></li>'
      ).join("") + '</ol>';
      const form = panel(existing ? "Edit Working Circle" : "Create Working Circle", steps + contents[step],
        step === 2 ? "Finish" : "Next", data => {
          Object.assign(draft, Object.fromEntries(data));
          if (step < 2) {
            show(step + 1);
            return;
          }
          draft.active = data.has("active");
          if (existing) circles[index] = draft;
          else circles.push(draft);
          editor.close();
          refresh();
          announce(existing ? "Working circle updated." : "Working circle created.");
        });
      setFields(form, draft);
      if (step > 0) {
        const back = button("Back", () => {
          Object.assign(draft, Object.fromEntries(new FormData(form)));
          if (step === 2) draft.active = form.elements.active.checked;
          show(step - 1);
        });
        form.querySelector("footer").insertBefore(back, form.querySelector('[type="submit"]'));
      }
      if (step === 2) {
        const list = form.querySelector(".activities");
        const picker = form.querySelector("#select-activity");
        function refreshActivities() {
          list.replaceChildren();
          for (const activity of draft.activities) {
            const row = node("div", "", "activity");
            const timing = node("input");
            timing.type = "number";
            timing.min = 0;
            timing.required = true;
            timing.value = activity.timing;
            timing.setAttribute("aria-label", activity.name + " timing");
            timing.oninput = () => { activity.timing = timing.value; };
            const checkbox = node("input");
            checkbox.type = "checkbox";
            checkbox.checked = activity.plant;
            checkbox.onchange = () => { activity.plant = checkbox.checked; };
            const label = node("label");
            label.append(checkbox, " Is Plant Date");
            const remove = button("×", () => {
              draft.activities.splice(draft.activities.indexOf(activity), 1);
              refreshActivities();
              picker.focus();
            }, "danger");
            remove.setAttribute("aria-label", "Remove " + activity.name);
            row.append(node("span", activity.name + " (" + activity.method + ")"), timing, label, remove);
            list.append(row);
          }
          if (!draft.activities.length) list.append(node("p", "Select an activity to add it."));
        }
        picker.onchange = () => {
          if (!picker.value) return;
          const method = form.elements.method.value;
          if (!draft.activities.some(activity => activity.name === picker.value && activity.method === method)) {
            draft.activities.push({ name: picker.value, method, timing: 1, plant: false });
            refreshActivities();
          }
          picker.value = "";
        };
        refreshActivities();
      }
      form.querySelector(".panel-body").scrollTop = 0;
      form.querySelector(".panel-body :is(input, select, textarea)")?.focus();
    }

    show(0);
  }

  start.onclick = () => {
    home.hidden = true;
    register.hidden = false;
    register.querySelector("#add-circle").focus();
  };
  register.querySelector(".breadcrumb").onclick = () => {
    register.hidden = true;
    home.hidden = false;
    start.focus();
  };
  register.querySelector("#add-circle").onclick = () => startWizard();
  refresh();
}
