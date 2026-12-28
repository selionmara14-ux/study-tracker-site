(function () {
  "use strict";

  var cards = document.querySelectorAll("[data-tip-grid] .tip-card");
  var search = document.getElementById("tip-search");
  var countNode = document.querySelector("[data-tip-count]");
  var emptyNode = document.querySelector("[data-tip-empty]");
  var activeTag = "all";

  function matches(card, term) {
    if (activeTag !== "all" && card.getAttribute("data-tip-tag") !== activeTag) {
      return false;
    }
    if (!term) {
      return true;
    }
    return card.textContent.toLowerCase().indexOf(term) !== -1;
  }

  function apply() {
    var term = search ? search.value.trim().toLowerCase() : "";
    var shown = 0;
    Array.prototype.forEach.call(cards, function (card) {
      var show = matches(card, term);
      card.classList.toggle("is-hidden", !show);
      if (show) {
        shown += 1;
        card.classList.add("is-visible");
      }
    });
    if (countNode) {
      countNode.textContent = shown + (shown === 1 ? " tip" : " tips");
    }
    if (emptyNode) {
      emptyNode.classList.toggle("is-hidden", shown > 0);
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-tip-filter]"), function (chip) {
    chip.addEventListener("click", function () {
      activeTag = chip.getAttribute("data-tip-filter");
      Array.prototype.forEach.call(document.querySelectorAll("[data-tip-filter]"), function (other) {
        other.classList.toggle("is-active", other === chip);
      });
      apply();
    });
  });

  if (search) {
    search.addEventListener("input", apply);
  }

  apply();
})();
