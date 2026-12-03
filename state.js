(function (scope) {
  "use strict";
  const data = typeof module === "object" && module.exports ? require("./case.js") : scope.ClosureCase;
  const options = new Map(data.available.map(record => [record.id, record]));
  const starting = data.starting.map(record => record.id);
  const questionKeys = data.questions.map(([key]) => key);
  const stages = new Set(["welcome", "case", "requests", "responses", "review"]);

  function fresh() {
    return {
      stage: "welcome",
      selected: null,
      requested: [],
      recordId: starting[0],
      responses: Object.fromEntries(questionKeys.map(key => [key, ""]))
    };
  }

  function canRequest(state, id) {
    return state.requested.length < 2 && options.has(id) && !state.requested.includes(id);
  }

  function ready(state) {
    return state.requested.length === 2 && questionKeys.every(key => state.responses[key].trim());
  }

  function restore(value) {
    const state = fresh();
    if (!value || typeof value !== "object" || Array.isArray(value)) return state;

    const requests = value.requested;
    if (Array.isArray(requests) && requests.length <= 2 &&
        new Set(requests).size === requests.length && requests.every(id => options.has(id))) {
      state.requested = requests.slice();
    }

    const intended = stages.has(value.stage) ? value.stage : "welcome";
    if (state.requested.length) {
      for (const key of questionKeys) {
        if (typeof value.responses?.[key] === "string") state.responses[key] = value.responses[key];
      }
      state.stage = "responses";
      if (intended === "requests" && state.requested.length === 1) state.stage = "requests";
      if (intended === "review" && ready(state)) state.stage = "review";
    } else if (intended === "case" || intended === "requests") {
      state.stage = intended;
    }
    if (canRequest(state, value.selected)) state.selected = value.selected;
    if (starting.includes(value.recordId) || state.requested.includes(value.recordId)) {
      state.recordId = value.recordId;
    } else if (state.requested.length) {
      state.recordId = state.requested.at(-1);
    }
    return state;
  }

  function availableRecords(state) {
    return data.starting.concat(state.requested.map(id => options.get(id)));
  }

  function choose(state, id) {
    if (state.stage !== "requests" || !canRequest(state, id)) return false;
    state.selected = id;
    return true;
  }

  function openRequest(state) {
    const id = state.selected;
    if (state.stage !== "requests" || !canRequest(state, id)) return false;
    state.requested.push(id);
    state.selected = null;
    state.recordId = id;
    state.stage = "responses";
    return true;
  }

  function reviewText(state) {
    return [
      "Alder Manufacturing",
      "The Closure Request",
      "",
      "Records requested",
      ...state.requested.map(id => "- " + options.get(id).title),
      "",
      ...data.questions.flatMap(([key, question]) => [question, state.responses[key].trim(), ""])
    ].join("\n");
  }

  const api = { fresh, restore, ready, canRequest, availableRecords, choose, openRequest, reviewText };
  if (typeof module === "object" && module.exports) module.exports = api;
  else scope.ClosureState = api;
}(typeof window === "object" ? window : globalThis));
