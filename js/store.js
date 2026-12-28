(function () {
  "use strict";

  var GOALS_KEY = "study-tracker-goals";
  var THEME_KEY = "study-tracker-theme";
  var TODAY_IDS = ["js-day3", "practice-html", "read-de", "notes-tomorrow"];
  var WEEK_IDS = ["css-layout", "js-exercises", "de-summary", "revise-notes", "plan-week", "read-chapter"];
  var ALL_IDS = TODAY_IDS.concat(WEEK_IDS);

  function readRaw() {
    try {
      return JSON.parse(window.localStorage.getItem(GOALS_KEY));
    } catch (error) {
      return null;
    }
  }

  function readState() {
    var raw = readRaw();
    var state = {};
    ALL_IDS.forEach(function (id) {
      state[id] = false;
    });
    if (Array.isArray(raw)) {
      TODAY_IDS.forEach(function (id, index) {
        state[id] = raw[index] === true;
      });
    } else if (raw && typeof raw === "object") {
      ALL_IDS.forEach(function (id) {
        state[id] = raw[id] === true;
      });
    }
    return state;
  }

  function writeState(state) {
    try {
      window.localStorage.setItem(GOALS_KEY, JSON.stringify(state));
    } catch (error) {
      return false;
    }
    return true;
  }

  function countDone(state, ids) {
    return ids.filter(function (id) {
      return state[id] === true;
    }).length;
  }

  function percent(done, total) {
    if (!total) {
      return 0;
    }
    return Math.round((done / total) * 100);
  }

  function each(selector, callback) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), callback);
  }

  function paint(state) {
    var total = ALL_IDS.length;
    var done = countDone(state, ALL_IDS);
    var todayDone = countDone(state, TODAY_IDS);
    var weekDone = countDone(state, WEEK_IDS);
    var overall = percent(done, total);

    each("[data-progress-text]", function (node) {
      node.textContent = overall + "%";
    });
    each("[data-progress-bar]", function (node) {
      node.style.width = overall + "%";
    });
    each("[data-ring-fill]", function (node) {
      node.style.strokeDashoffset = String(100 - overall);
    });
    each("[data-ring-value]", function (node) {
      node.innerHTML = overall + "<span>%</span>";
    });
    each("[data-goal-count]", function (node) {
      node.textContent = done + " of " + total + " done";
    });
    each("[data-hero-count]", function (node) {
      node.textContent = todayDone + " of " + TODAY_IDS.length + " goals";
    });
    each("[data-today-count]", function (node) {
      node.textContent = todayDone + " of " + TODAY_IDS.length;
    });
    each("[data-today-text]", function (node) {
      node.textContent = percent(todayDone, TODAY_IDS.length) + "%";
    });
    each("[data-today-bar]", function (node) {
      node.style.width = percent(todayDone, TODAY_IDS.length) + "%";
    });
    each("[data-week-count]", function (node) {
      node.textContent = weekDone + " of " + WEEK_IDS.length;
    });
    each("[data-week-bar]", function (node) {
      node.style.width = percent(weekDone, WEEK_IDS.length) + "%";
    });
    each("[data-stat-done]", function (node) {
      node.textContent = String(done);
    });
    each("[data-stat-left]", function (node) {
      node.textContent = String(total - done);
    });
    each("[data-hours-bar]", function (node) {
      var hours = parseFloat(node.getAttribute("data-hours-bar"));
      var share = Math.max(0, Math.min(100, (hours / 4) * 100));
      node.style.width = share + "%";
    });
  }

  window.StudyTracker = {
    GOALS_KEY: GOALS_KEY,
    THEME_KEY: THEME_KEY,
    TODAY_IDS: TODAY_IDS,
    WEEK_IDS: WEEK_IDS,
    ALL_IDS: ALL_IDS,
    readState: readState,
    writeState: writeState,
    countDone: countDone,
    percent: percent,
    paint: paint
  };
})();
