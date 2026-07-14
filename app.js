const selectionScreen = document.querySelector("#selection-screen");
const outputScreen = document.querySelector("#output-screen");
const outputText = document.querySelector("#output-text");
const choiceButtons = document.querySelectorAll(".choice-button");

let lastChoiceButton = null;

function showOutput(button) {
  const text = button.dataset.text;
  const theme = button.dataset.theme;

  lastChoiceButton = button;
  outputText.textContent = text;
  outputScreen.classList.remove("output-screen--blue", "output-screen--green");
  outputScreen.classList.add(`output-screen--${theme}`);
  selectionScreen.hidden = true;
  outputScreen.hidden = false;
  document.title = text;

  requestAnimationFrame(() => outputScreen.focus({ preventScroll: true }));
}

function showSelection() {
  outputScreen.hidden = true;
  selectionScreen.hidden = false;
  document.title = "TestButtons";

  requestAnimationFrame(() => lastChoiceButton?.focus({ preventScroll: true }));
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => showOutput(button));
});

outputScreen.addEventListener("click", showSelection);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !outputScreen.hidden) {
    showSelection();
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Offline-Modus konnte nicht aktiviert werden:", error);
    });
  });
}
