const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

const lengthInput = document.getElementById("length");
const lengthOutput = document.getElementById("length-output");
const generateButton = document.getElementById("generate-btn");
const passwordOne = document.getElementById("password-one");
const passwordTwo = document.getElementById("password-two");
const copyStatus = document.getElementById("copy-status");

function secureRandomIndex(max) {
  const randomValues = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;

  do {
    crypto.getRandomValues(randomValues);
  } while (randomValues[0] >= limit);

  return randomValues[0] % max;
}

function generatePassword(length) {
  let password = "";
  for (let index = 0; index < length; index++) {
    password += characters[secureRandomIndex(characters.length)];
  }
  return password;
}

function generatePasswords() {
  const length = Number(lengthInput.value);
  passwordOne.textContent = generatePassword(length);
  passwordTwo.textContent = generatePassword(length);
  copyStatus.textContent = "";
}

lengthInput.addEventListener("input", () => {
  lengthOutput.textContent = lengthInput.value;
});

generateButton.addEventListener("click", generatePasswords);

document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const output = document.getElementById(button.dataset.password);
    if (!output.textContent) return;

    try {
      await navigator.clipboard.writeText(output.textContent);
      copyStatus.textContent = "Password copied to clipboard.";
    } catch {
      copyStatus.textContent = "Could not copy automatically.";
    }
  });
});

generatePasswords();