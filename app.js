const checklist = [
  {
    question: "Hast du deine Tablette(n) genommen?",
    reminder: "Nimm deine Tablette(n) jetzt!"
  },
  {
    question: "Hast du deine Zähne geputzt?",
    reminder: "Putze jetzt deine Zähne!"
  },
  {
    question: "Hast du das Waschbecken nach dem Zähneputzen sauber gemacht und die Toilette sauber hinterlassen?",
    reminder: "Mach jetzt das Waschbecken sauber und hinterlasse auch die Toilette sauber!"
  },
  {
    question: "Ist der Schulranzen vollständig und musst du eventuell die Sportsachen mitnehmen?",
    reminder: "Prüfe jetzt deinen Schulranzen und packe gegebenenfalls die Sportsachen ein!"
  },
  {
    question: "Hast du deinen Geldbeutel und die Fahrkarte dabei?",
    reminder: "Hol jetzt deinen Geldbeutel und deine Fahrkarte!"
  },
  {
    question: "Hast du deinen Haustürschlüssel?",
    reminder: "Hol jetzt deinen Haustürschlüssel!"
  },
  {
    question: "Hast du die Haustür abgeschlossen und die Alarmanlage aktiviert?",
    reminder: "Schließe jetzt die Haustür ab und aktiviere die Alarmanlage!"
  }
];

const screen = document.querySelector("#screen");
const screenTitle = document.querySelector("#screen-title");
const actions = document.querySelector("#actions");

let currentStep = 0;

function createButton(label, action, style) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `app-button app-button--${style}`;
  button.dataset.action = action;
  button.textContent = label;
  return button;
}

function setScreen(type, title, buttons) {
  screen.className = `screen screen--${type}`;
  screenTitle.textContent = title;
  actions.replaceChildren(...buttons);
  document.title = title;

  requestAnimationFrame(() => screenTitle.focus({ preventScroll: true }));
}

function showStart() {
  currentStep = 0;
  setScreen(
    "start",
    "Checkliste am Morgen",
    [createButton("Los geht’s", "start", "start")]
  );
}

function showQuestion() {
  const item = checklist[currentStep];

  setScreen(
    "question",
    item.question,
    [
      createButton("Ja", "yes", "yes"),
      createButton("Nein", "no", "no")
    ]
  );
}

function showReminder() {
  const item = checklist[currentStep];

  setScreen(
    "reminder",
    item.reminder,
    [createButton("Erledigt", "done", "done")]
  );
}

function showNextStep() {
  currentStep += 1;

  if (currentStep < checklist.length) {
    showQuestion();
  } else {
    showFinish();
  }
}

function showFinish() {
  setScreen(
    "finish",
    "Viel Spaß in der Schule.",
    [createButton("Ende", "end", "end")]
  );
}

function endChecklist() {
  window.close();

  // Vom Home-Bildschirm gestartete Web-Apps dürfen sich nicht zuverlässig
  // selbst schließen. Falls iPadOS das Schließen ablehnt, beginnt die App neu.
  window.setTimeout(showStart, 150);
}

actions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  switch (button.dataset.action) {
    case "start":
      currentStep = 0;
      showQuestion();
      break;
    case "yes":
    case "done":
      showNextStep();
      break;
    case "no":
      showReminder();
      break;
    case "end":
      endChecklist();
      break;
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Offline-Modus konnte nicht aktiviert werden:", error);
    });
  });
}
