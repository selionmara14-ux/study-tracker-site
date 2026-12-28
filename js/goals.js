(function () {
  "use strict";

  var store = window.StudyTracker;
  if (!store) {
    return;
  }

  var inputs = document.querySelectorAll(".goal-input");
  var state = store.readState();
  var result = document.getElementById("result");
  var activeFilter = "all";

  function applyState() {
    Array.prototype.forEach.call(inputs, function (input) {
      var id = input.getAttribute("data-goal");
      input.checked = state[id] === true;
      input.closest(".goal-item").classList.toggle("is-done", input.checked);
    });
  }

  function applyFilter() {
    Array.prototype.forEach.call(inputs, function (input) {
      var item = input.closest(".goal-item");
      var done = state[input.getAttribute("data-goal")] === true;
      var show = activeFilter === "all" || (activeFilter === "done" && done) || (activeFilter === "left" && !done);
      item.classList.toggle("is-hidden", !show);
    });

    Array.prototype.forEach.call(document.querySelectorAll(".goal-list"), function (list) {
      var visible = list.querySelectorAll(".goal-item:not(.is-hidden)").length;
      var label = list.previousElementSibling;
      if (label && label.classList.contains("group-label")) {
        label.classList.toggle("is-hidden", visible === 0);
      }
    });
  }

  function message() {
    var total = inputs.length;
    var done = 0;
    Array.prototype.forEach.call(inputs, function (input) {
      if (input.checked) {
        done += 1;
      }
    });
    if (!total) {
      return "";
    }
    if (done === total) {
      return "All " + done + " goals done. Great job!";
    }
    return "You finished " + done + " of " + total + " goals.";
  }

  function showResult() {
    if (!result) {
      return;
    }
    var total = inputs.length;
    var done = 0;
    Array.prototype.forEach.call(inputs, function (input) {
      if (input.checked) {
        done += 1;
      }
    });
    result.textContent = message();
    result.classList.add("is-visible");
    result.classList.toggle("is-complete", total > 0 && done === total);
  }

  Array.prototype.forEach.call(inputs, function (input) {
    input.addEventListener("change", function () {
      var id = input.getAttribute("data-goal");
      state[id] = input.checked;
      store.writeState(state);
      input.closest(".goal-item").classList.toggle("is-done", input.checked);
      store.paint(state);
      if (result && result.classList.contains("is-visible")) {
        showResult();
      }
      applyFilter();
    });
  });

  var button = document.getElementById("check-btn");
  if (button) {
    button.addEventListener("click", showResult);
  }

  var reset = document.getElementById("reset-btn");
  if (reset) {
    reset.addEventListener("click", function () {
      if (!window.confirm("Clear every tick in this browser?")) {
        return;
      }
      store.ALL_IDS.forEach(function (id) {
        state[id] = false;
      });
      store.writeState(state);
      applyState();
      store.paint(state);
      applyFilter();
      if (result) {
        result.textContent = "";
        result.classList.remove("is-visible", "is-complete");
      }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-goal-filter]"), function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.getAttribute("data-goal-filter");
      Array.prototype.forEach.call(document.querySelectorAll("[data-goal-filter]"), function (other) {
        other.classList.toggle("is-active", other === chip);
      });
      applyFilter();
    });
  });

  applyState();
  store.paint(state);
  applyFilter();
})();
