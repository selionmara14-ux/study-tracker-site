(function () {
  "use strict";

  var rows = document.querySelectorAll("[data-schedule-table] tr");
  var countNode = document.querySelector("[data-schedule-count]");
  var emptyNode = document.querySelector("[data-schedule-empty]");
  var today = new Date().getDay();

  Array.prototype.forEach.call(rows, function (row) {
    var day = parseInt(row.getAttribute("data-day"), 10);
    if (day === today) {
      row.classList.add("is-today");
    }
  });

  function apply(filter) {
    var shown = 0;
    Array.prototype.forEach.call(rows, function (row) {
      var match = filter === "all" || row.getAttribute("data-subject") === filter;
      row.classList.toggle("is-hidden", !match);
      if (match) {
        shown += 1;
      }
    });
    if (countNode) {
      countNode.textContent = shown + (shown === 1 ? " day shown" : " days shown");
    }
    if (emptyNode) {
      emptyNode.classList.toggle("is-hidden", shown > 0);
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-subject-filter]"), function (chip) {
    chip.addEventListener("click", function () {
      Array.prototype.forEach.call(document.querySelectorAll("[data-subject-filter]"), function (other) {
        other.classList.toggle("is-active", other === chip);
      });
      apply(chip.getAttribute("data-subject-filter"));
    });
  });

  apply("all");
})();
