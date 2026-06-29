/* MacroMate calculator
   BMR via Mifflin-St Jeor, TDEE via activity multipliers,
   goal-adjusted calories, and macro splits. Pure client-side. */

(function () {
  "use strict";

  // ---- Mobile nav toggle (shared) ----
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
      var expanded = links.classList.contains("open");
      toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  var form = document.getElementById("calc-form");
  if (!form) return; // not on the calculator page

  var state = { sex: "male", units: "metric" };

  // Segmented controls (sex + units)
  document.querySelectorAll("[data-seg]").forEach(function (group) {
    group.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        group.querySelectorAll("button").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        var key = group.getAttribute("data-seg");
        state[key] = b.getAttribute("data-value");
        if (key === "units") swapUnitLabels(state.units);
      });
    });
  });

  function swapUnitLabels(units) {
    var metric = units === "metric";
    document.getElementById("u-weight").textContent = metric ? "kg" : "lb";
    document.getElementById("u-height").textContent = metric ? "cm" : "in";
    document.getElementById("height-metric").style.display = metric ? "block" : "none";
    document.getElementById("height-imperial").style.display = metric ? "none" : "grid";
  }

  // Activity multipliers (standard TDEE factors)
  var ACTIVITY = {
    "1.2":   "Sedentary",
    "1.375": "Lightly active",
    "1.55":  "Moderately active",
    "1.725": "Very active",
    "1.9":   "Athlete / physical job"
  };

  // Goal calorie adjustments (kcal/day relative to TDEE)
  var GOALS = {
    lose1:   { adj: -500, label: "Lose weight (~0.5 kg / 1 lb per week)" },
    lose05:  { adj: -250, label: "Mild weight loss" },
    maintain:{ adj: 0,    label: "Maintain weight" },
    gain05:  { adj: 250,  label: "Mild weight gain" },
    gain1:   { adj: 500,  label: "Gain weight / build muscle" }
  };

  // Macro splits by goal (protein / carbs / fat as % of calories)
  var SPLITS = {
    lose1:   { p: 40, c: 30, f: 30 },
    lose05:  { p: 35, c: 35, f: 30 },
    maintain:{ p: 30, c: 40, f: 30 },
    gain05:  { p: 30, c: 45, f: 25 },
    gain1:   { p: 30, c: 50, f: 20 }
  };

  function num(id) { var v = parseFloat(document.getElementById(id).value); return isNaN(v) ? 0 : v; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var age = num("age");
    var weight = num("weight");
    var heightCm;

    if (state.units === "metric") {
      heightCm = num("height");
    } else {
      // imperial: feet + inches -> cm ; weight lb -> kg
      var ft = num("height-ft");
      var inch = num("height-in");
      heightCm = (ft * 12 + inch) * 2.54;
      weight = weight * 0.453592;
    }

    if (age < 14 || age > 100 || weight <= 0 || heightCm <= 0) {
      alert("Please enter realistic values for age, weight and height.");
      return;
    }

    // Mifflin-St Jeor BMR
    var bmr = 10 * weight + 6.25 * heightCm - 5 * age + (state.sex === "male" ? 5 : -161);

    var activity = parseFloat(document.getElementById("activity").value);
    var tdee = bmr * activity;

    var goalKey = document.getElementById("goal").value;
    var goal = GOALS[goalKey];
    var calories = Math.max(1000, Math.round(tdee + goal.adj)); // safety floor

    var split = SPLITS[goalKey];
    var pCal = calories * split.p / 100;
    var cCal = calories * split.c / 100;
    var fCal = calories * split.f / 100;
    var pG = Math.round(pCal / 4);
    var cG = Math.round(cCal / 4);
    var fG = Math.round(fCal / 9);

    render({
      calories: calories,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      activityLabel: ACTIVITY[activity.toString()],
      goalLabel: goal.label,
      split: split,
      grams: { p: pG, c: cG, f: fG },
      proteinPerKg: (pG / weight).toFixed(1)
    });
  });

  function render(r) {
    document.getElementById("res-calories").textContent = r.calories.toLocaleString();
    document.getElementById("res-bmr").textContent = r.bmr.toLocaleString();
    document.getElementById("res-tdee").textContent = r.tdee.toLocaleString();
    document.getElementById("res-protein-kg").textContent = r.proteinPerKg + " g/kg";
    document.getElementById("res-goal").textContent = r.goalLabel;

    setMacro("protein", r.grams.p, r.split.p);
    setMacro("carbs", r.grams.c, r.split.c);
    setMacro("fat", r.grams.f, r.split.f);

    var placeholder = document.getElementById("res-placeholder");
    var panel = document.getElementById("res-panel");
    if (placeholder) placeholder.style.display = "none";
    panel.classList.add("show");
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function setMacro(name, grams, pct) {
    document.getElementById("g-" + name).textContent = grams + " g";
    document.getElementById("p-" + name).textContent = pct + "%";
    document.getElementById("bar-" + name).style.width = pct + "%";
  }
})();
