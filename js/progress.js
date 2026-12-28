(function () {
  "use strict";

  var store = window.StudyTracker;
  if (!store) {
    return;
  }

  var state = store.readState();
  var result = document.getElementById("result");
  var button = document.getElementById("check-btn");

  function message() {
    var total = store.ALL_IDS.length;
    var done = store.countDone(state, store.ALL_IDS);
    if (done === total) {
      return "All " + done + " goals done. Great job!";
    }
    return "You finished " + done + " of " + total + " goals.";
  }

  function showResult() {
    if (!result) {
      return;
    }
    result.textContent = message();
    result.classList.remove("is-visible");
    result.classList.toggle("is-complete", store.countDone(state, store.ALL_IDS) === store.ALL_IDS.length);
    void result.offsetWidth;
    result.classList.add("is-visible");
  }

  store.paint(state);
  showResult();

  if (button) {
    button.addEventListener("click", function () {
      store.paint(state);
      showResult();
    });
  }
})();
