document.addEventListener("DOMContentLoaded", () => {
  const inputs = document.querySelectorAll("input[type='number']");
  const averageDisplay = document.getElementById("average");

  function calculateAverage() {
    let total = 0;
    let count = 0;

    inputs.forEach(input => {
      const value = parseFloat(input.value);
      if (!isNaN(value)) {
        total += value;
        count++;
      }
    });

    const average = count > 0 ? (total / count).toFixed(2) : 0;
    averageDisplay.textContent = average;
  }

  inputs.forEach(input => {
    input.addEventListener("input", calculateAverage);
  });
});
