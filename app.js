(function () {
  "use strict";

  const data = window.ClosureCase;
  const engine = window.ClosureState;
  const key = "alder-closure-request-v3";
  const workspace = document.querySelector("#workspace");
  const restart = document.querySelector("#restart");
  const announcement = document.querySelector("#announcement");
  const confirm = document.querySelector("#confirm");
  const title = document.querySelector("#confirm-title");
  const description = document.querySelector("#confirm-description");
  const confirmRecords = document.querySelector("#confirm-records");
  const accept = document.querySelector("#accept");
  const cancel = document.querySelector("#cancel");
  const openingDialog = document.querySelector("#opening-details");
  const narrow = window.matchMedia("(max-width: 820px)");
  const background = "An inspection at Alder Manufacturing found defects on five drill presses that had already been released for use. Internal Audit confirmed the repairs. During follow-up, it found that Production had authorized one of the presses to return to service before recording a passing recheck. Production issued a revised release procedure and has asked Internal Audit to close the finding.";
  const assignmentSteps = "Review your starting records, then request two more. Read your first record before deciding what to request next. Answer the three questions for class discussion.";
  let storageLost = false;
  let pending = null;
  let returnFocus = null;

  function load() {
    let raw;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      storageLost = true;
      return engine.fresh();
    }
    try {
      return engine.restore(JSON.parse(raw));
    } catch {
      return engine.fresh();
    }
  }
  let state = load();

  function persist() {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      storageLost = true;
      const warning = document.querySelector("#storage-message");
      if (warning) warning.hidden = false;
    }
  }

  function element(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  function button(label, action, appearance = "primary") {
    const el = element("button", label, "button " + appearance);
    el.type = "button";
    el.dataset.action = action;
    return el;
  }

  function announce(text) {
    announcement.textContent = text;
  }

  function heading(label, text) {
    const lead = element("header", undefined, "stage-top");
    const copy = element("div");
    const name = element("h1", label);
    name.id = "stage-title";
    name.tabIndex = -1;
    copy.append(name, element("p", text));
    lead.append(copy);
    return lead;
  }

  function openingCopy(leadClass) {
    return [
      element("p", background, leadClass),
      element("h2", "Your assignment"),
      element("p", data.objective, "assignment-text"),
      element("p", assignmentSteps, "assignment-text")
    ];
  }

  function welcome() {
    const intro = element("section", undefined, "intro");
    const story = element("div", undefined, "intro-story");
    const h1 = element("h1", "The Closure Request");
    h1.id = "stage-title";
    h1.tabIndex = -1;
    story.append(h1, ...openingCopy("lead"), button("Open case file", "begin"));
    const photo = element("img", undefined, "workshop-photo");
    photo.src = "assets/alder-workshop.jpg";
    photo.alt = "Inspection paperwork on a workbench in a manufacturing facility.";
    intro.append(story, photo);
    return intro;
  }

  function renderBlock(block, parent) {
    if (block.heading) parent.append(element("h3", block.heading));
    if (block.text) parent.append(element("p", block.text));
    if (block.meta) {
      const meta = element("dl", undefined, "memo-fields");
      for (const [k, v] of block.meta) {
        meta.append(element("dt", k), element("dd", v));
      }
      parent.append(meta);
    }
    if (block.fields) {
      const blank = element("dl", undefined, "checklist-fields");
      for (const field of block.fields) {
        const line = element("dd", undefined, "blank-field");
        line.append(element("span", "Blank", "screen-reader"));
        blank.append(element("dt", field), line);
      }
      parent.append(blank);
    }
    if (block.rows) {
      const scroll = element("div", undefined, "table-scroll");
      const table = element("table");
      table.append(element("caption", block.caption));
      const head = table.createTHead().insertRow();
      for (const name of block.columns) {
        const th = element("th", name);
        th.scope = "col";
        head.append(th);
      }
      const body = table.createTBody();
      for (const row of block.rows) {
        const tr = body.insertRow();
        for (const [i, value] of row.entries()) {
          const cell = element(i === 0 ? "th" : "td", value);
          if (i === 0) cell.scope = "row";
          tr.append(cell);
        }
      }
      scroll.append(table);
      parent.append(scroll);
    }
  }

  function refreshReader() {
    const records = engine.availableRecords(state);
    const record = records.find(item => item.id === state.recordId) || records[0];
    const reader = document.querySelector("#record-reader");
    if (!reader) return;
    reader.replaceChildren(
      element("p", record.source + " · " + record.date, "record-origin"),
      element("h2", record.title)
    );
    record.blocks.forEach(block => renderBlock(block, reader));
    document.querySelectorAll("[data-record]").forEach(control => {
      if (control.dataset.record === record.id) control.setAttribute("aria-current", "true");
      else control.removeAttribute("aria-current");
    });
  }

  function recordPanel({ collapsible = false, openRecord = false } = {}) {
    const panel = element(collapsible ? "details" : "section", undefined, "record-panel");
    if (collapsible) {
      panel.classList.add("collapsible");
      panel.open = !narrow.matches || openRecord || state.requested.length === 1;
      panel.append(element("summary", "Case records"));
    }
    const sources = element("nav", undefined, "record-files");
    sources.setAttribute("aria-label", "Case records");
    function addGroup(label, records, allowAdd = false) {
      if (!records.length) return;
      sources.append(element("h2", label));
      const list = element("ul");
      for (const record of records) {
        const li = element("li");
        const control = element("button", record.title, "record-button");
        control.type = "button";
        control.dataset.action = "read-record";
        control.dataset.record = record.id;
        li.append(control);
        list.append(li);
      }
      if (allowAdd) {
        const slot = element("li");
        const add = element("button", "+ Add second record", "record-button add-record");
        add.type = "button";
        add.dataset.action = "choose";
        add.setAttribute("aria-label", "Add second record");
        slot.append(add);
        list.append(slot);
      }
      sources.append(list);
    }
    addGroup("Starting records", data.starting);
    addGroup("Requested records", engine.availableRecords(state).slice(data.starting.length),
      collapsible && state.requested.length === 1);
    const reader = element("article", undefined, "record-reader");
    reader.id = "record-reader";
    reader.setAttribute("aria-label", "Open record");
    panel.append(sources, reader);
    return panel;
  }

  function caseFile() {
    const area = element("section");
    const top = heading("Case file", "You already have the three records below. Review them, then choose the first additional record you want to obtain. You’ll be able to review it before requesting one more.");
    const objective = element("p");
    objective.append(element("strong", "Objective:"), " " + data.objective);
    top.firstElementChild.append(objective);
    const actions = element("div", undefined, "case-actions");
    const opening = button("Review opening details", "opening-details", "secondary");
    opening.setAttribute("aria-haspopup", "dialog");
    actions.append(opening, button("Choose first record", "choose"));
    top.append(actions);
    area.append(top, recordPanel());
    return area;
  }

  function requestScreen() {
    const area = element("section");
    const second = state.requested.length === 1;
    const top = heading(second ? "Choose your second record" : "Choose your first record",
      second ? "Choose one more record based on what you’ve learned and what you still need to verify."
        : "Choose one record to open. After reviewing it, you can request one more.");
    top.append(button(second ? "Back to team responses" : "Back to case file", "back", "secondary"));
    const sheet = element("div", undefined, "request-sheet");
    const controls = element("div", undefined, "request-top");
    const label = element("h2", "Available records");
    const count = element("span", state.requested.length + " of 2 records opened", "request-count");
    controls.append(label, count);
    const list = element("fieldset", undefined, "request-list");
    list.append(element("legend", "Choose one record", "screen-reader"));

    for (const item of data.available.filter(item => engine.canRequest(state, item.id))) {
      const row = element("label", undefined, "request-row");
      const check = element("input");
      check.type = "radio";
      check.name = "evidence";
      check.value = item.id;
      check.dataset.request = item.id;
      check.checked = state.selected === item.id;
      check.setAttribute("aria-labelledby", "request-" + item.id);
      check.setAttribute("aria-describedby", "summary-" + item.id);
      const content = element("span", undefined, "request-content");
      const name = element("strong", item.title);
      name.id = "request-" + item.id;
      const summary = element("span", item.summary, "request-description");
      summary.id = "summary-" + item.id;
      content.append(name, element("span", item.source + " · " + item.date, "request-meta"), summary);
      row.append(check, content);
      list.append(row);
    }
    const action = button("Confirm request", "confirm");
    action.id = "confirm-request";
    action.disabled = !state.selected;
    const bottom = element("div", undefined, "request-bottom");
    bottom.append(action);
    sheet.append(controls, list, bottom);
    area.append(top, sheet);
    return area;
  }

  function responseScreen({ openRecord = false } = {}) {
    const area = element("section");
    const hasBoth = state.requested.length === 2;
    const top = heading("Team responses",
      hasBoth ? "Use all the records in your file. Refer to the evidence that supports each answer."
        : "Review your first requested record. Use Add second record under Case records when you’re ready. You can start drafting now.");
    const split = element("div", undefined, "workbench");
    const form = element("form", undefined, "response-form");
    form.noValidate = true;
    for (const [id, question] of data.questions) {
      const group = element("div", undefined, "response-field");
      const label = element("label", question);
      label.htmlFor = "answer-" + id;
      const input = element("textarea");
      input.id = label.htmlFor;
      input.dataset.answer = id;
      input.rows = 4;
      input.required = true;
      input.value = state.responses[id];
      if (id === "conclusion") {
        const hint = element("p", "State whether the finding can be closed and what you would tell management about any remaining work.", "field-hint");
        hint.id = "conclusion-hint";
        input.setAttribute("aria-describedby", hint.id);
        group.append(label, hint, input);
      } else group.append(label, input);
      form.append(group);
    }
    const error = element("p", undefined, "form-error");
    error.id = "response-error";
    error.setAttribute("role", "status");
    const submit = element("button", "Review responses", "button primary");
    submit.type = "submit";
    submit.disabled = !hasBoth;
    const actions = element("div", undefined, "response-actions");
    actions.append(error, submit);
    form.append(actions);
    split.append(recordPanel({ collapsible: true, openRecord }), form);
    area.append(top, split);
    return area;
  }

  function reviewScreen() {
    const area = element("section");
    const top = heading("Ready for discussion", "Use your responses to explain what the evidence supports.");
    const sheet = element("div", undefined, "review-sheet");
    sheet.append(element("h2", "Records requested"));
    const list = element("ul", undefined, "review-records");
    for (const id of state.requested) {
      list.append(element("li", data.available.find(item => item.id === id).title));
    }
    sheet.append(list);
    for (const [id, question] of data.questions) {
      const answer = element("section", undefined, "review-answer");
      answer.append(element("h2", question), element("p", state.responses[id].trim()));
      sheet.append(answer);
    }
    const options = element("div", undefined, "review-actions");
    options.append(button("Edit responses", "edit", "secondary"), button("Download responses", "download"));
    sheet.append(options);
    area.append(top, sheet);
    return area;
  }

  const screens = {
    welcome, case: caseFile, requests: requestScreen, responses: responseScreen, review: reviewScreen
  };

  function render({ focus = false, openRecord = false } = {}) {
    const content = screens[state.stage]({ openRecord });
    const warning = element("p", "Browser saving is unavailable. Keep this tab open to keep your work.", "storage-message");
    warning.id = "storage-message";
    warning.setAttribute("role", "status");
    warning.hidden = !storageLost || state.stage === "welcome";
    workspace.replaceChildren(warning, content);
    restart.hidden = state.stage === "welcome";
    refreshReader();
    if (focus) {
      window.scrollTo(0, 0);
      document.querySelector("#stage-title").focus({ preventScroll: true });
    }
  }

  function move(stage) {
    state.stage = stage;
    persist();
    render({ focus: true });
  }

  function openDialog(mode) {
    pending = mode;
    returnFocus = document.activeElement;
    const requests = mode === "request";
    title.textContent = requests ? "Request this record?" : "Start over?";
    description.textContent = requests
      ? "Opening this record uses one of your two requests. Once opened, it stays in your case file."
      : "This clears your record choices and responses on this device.";
    confirmRecords.hidden = !requests;
    confirmRecords.replaceChildren(...(requests
      ? [element("li", data.available.find(item => item.id === state.selected).title)] : []));
    cancel.textContent = requests ? "Keep choosing" : "Keep working";
    accept.textContent = requests ? "Open record" : "Clear and restart";
    accept.className = "button " + (requests ? "primary" : "danger");
    confirm.showModal();
    cancel.focus();
  }

  openingDialog.querySelector(".opening-copy").append(...openingCopy());
  restart.addEventListener("click", () => openDialog("restart"));
  cancel.addEventListener("click", () => confirm.close());
  confirm.addEventListener("close", () => {
    if (confirm.open) return;
    if (returnFocus?.isConnected) returnFocus.focus();
    pending = null;
    returnFocus = null;
  });
  accept.addEventListener("click", () => {
    const choice = pending;
    returnFocus = null;
    confirm.close();
    if (choice === "restart") {
      state = engine.fresh();
      persist();
      render({ focus: true });
    } else if (choice === "request" && engine.openRequest(state)) {
      persist();
      render({ focus: true, openRecord: true });
      const record = engine.availableRecords(state).at(-1);
      announce("Opened " + record.title + ".");
    }
  });

  workspace.addEventListener("click", event => {
    const control = event.target.closest("button[data-action]");
    if (!control) return;
    switch (control.dataset.action) {
      case "begin": move("case"); break;
      case "opening-details":
        openingDialog.showModal();
        break;
      case "choose": move("requests"); break;
      case "back": move(state.requested.length ? "responses" : "case"); break;
      case "edit": move("responses"); break;
      case "read-record":
        if (engine.availableRecords(state).some(record => record.id === control.dataset.record)) {
          state.recordId = control.dataset.record;
          persist();
          refreshReader();
          announce("Opened " + control.textContent + ".");
        }
        break;
      case "confirm":
        if (engine.canRequest(state, state.selected)) openDialog("request");
        break;
      case "download": {
        const file = new Blob([engine.reviewText(state)], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(file);
        const link = document.createElement("a");
        link.href = url;
        link.download = "The Closure Request - Team Responses.txt";
        document.body.append(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
        announce("Responses downloaded.");
        break;
      }
    }
  });

  workspace.addEventListener("change", event => {
    if (!event.target.matches("[data-request]") || !event.target.checked) return;
    if (!engine.choose(state, event.target.value)) return;
    document.querySelector("#confirm-request").disabled = false;
    persist();
  });

  workspace.addEventListener("input", event => {
    const input = event.target;
    if (!input.matches("[data-answer]")) return;
    state.responses[input.dataset.answer] = input.value;
    input.removeAttribute("aria-invalid");
    document.querySelector("#response-error").textContent = "";
    persist();
  });

  workspace.addEventListener("submit", event => {
    if (!event.target.matches(".response-form")) return;
    event.preventDefault();
    if (state.requested.length !== 2) return;
    if (engine.ready(state)) {
      move("review");
      return;
    }
    const missing = [...event.target.querySelectorAll("textarea")].filter(item => !item.value.trim());
    missing.forEach(item => item.setAttribute("aria-invalid", "true"));
    document.querySelector("#response-error").textContent = "Complete all three responses before reviewing.";
    missing[0]?.focus();
  });

  narrow.addEventListener("change", event => {
    const panel = document.querySelector(".record-panel.collapsible");
    if (panel && !event.matches) panel.open = true;
  });

  render();
}());
