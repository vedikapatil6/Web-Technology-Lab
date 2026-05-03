// Age Calculator - logic in plain JavaScript
(function initAgeCalculator() {
  var input = document.getElementById("birthDate");
  var button = document.getElementById("calculateBtn");
  var output = document.getElementById("ageOutput");

  button.addEventListener("click", function calculateAge() {
    var birthDateValue = input.value;
    if (!birthDateValue) {
      output.textContent = "Please select a valid birth date.";
      return;
    }

    var birthDate = new Date(birthDateValue);
    var today = new Date();

    if (birthDate > today) {
      output.textContent = "Birth date cannot be in the future.";
      return;
    }

    var years = today.getFullYear() - birthDate.getFullYear();
    var months = today.getMonth() - birthDate.getMonth();
    var days = today.getDate() - birthDate.getDate();

    // If days are negative, borrow days from previous month.
    if (days < 0) {
      months -= 1;
      var previousMonthLastDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();
      days += previousMonthLastDay;
    }

    // If months are negative, borrow months from previous year.
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    output.textContent =
      "Age: " + years + " years, " + months + " months, " + days + " days";
  });
})();
