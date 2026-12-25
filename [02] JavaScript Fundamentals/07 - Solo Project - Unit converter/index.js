const valueInput = document.getElementById("value-input");
const convertButton = document.getElementById("convert-btn");
const lengthResult = document.getElementById("length-result");
const volumeResult = document.getElementById("volume-result");
const massResult = document.getElementById("mass-result");

function formatNumber(number) {
  return Number(number.toFixed(3)).toLocaleString("en-US", {
    maximumFractionDigits: 3,
  });
}

function convert() {
  const value = Number(valueInput.value);

  if (valueInput.value.trim() === "" || !Number.isFinite(value)) {
    lengthResult.textContent = "Enter a valid number.";
    volumeResult.textContent = "Enter a valid number.";
    massResult.textContent = "Enter a valid number.";
    return;
  }

  const metersToFeet = value * 3.28084;
  const feetToMeters = value / 3.28084;
  const litersToGallons = value / 3.785411784;
  const gallonsToLiters = value * 3.785411784;
  const kilosToPounds = value * 2.20462;
  const poundsToKilos = value / 2.20462;

  lengthResult.textContent =
    `${formatNumber(value)} meters = ${formatNumber(metersToFeet)} feet | ` +
    `${formatNumber(value)} feet = ${formatNumber(feetToMeters)} meters`;

  volumeResult.textContent =
    `${formatNumber(value)} liters = ${formatNumber(litersToGallons)} gallons | ` +
    `${formatNumber(value)} gallons = ${formatNumber(gallonsToLiters)} liters`;

  massResult.textContent =
    `${formatNumber(value)} kilos = ${formatNumber(kilosToPounds)} pounds | ` +
    `${formatNumber(value)} pounds = ${formatNumber(poundsToKilos)} kilos`;
}

convertButton.addEventListener("click", convert);
valueInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") convert();
});
valueInput.addEventListener("input", convert);

convert();