const translations = {
    pl: {
        description: "Eliminowanie opóźnienia mikrofonu w ChatGPT na Safari.",
        on: "● Rozszerzenie włączone",
        off: "● Rozszerzenie wyłączone",
        unknown: "● Status nieznany",
        settings: "Otwórz ustawienia Safari",
        refresh: "Odśwież status"
    },
    en: {
        description: "Mitigates microphone capture onset delay in ChatGPT on Safari.",
        on: "● Extension enabled",
        off: "● Extension disabled",
        unknown: "● Status unknown",
        settings: "Open Safari Settings",
        refresh: "Refresh status"
    }
};

let language = navigator.language.startsWith("pl") ? "pl" : "en";
let state = "unknown";

function render() {
    const t = translations[language];
    document.documentElement.lang = language;
    document.getElementById("description").textContent = t.description;
    document.getElementById("status").textContent = t[state];
    document.getElementById("status").dataset.state = state;
    document.getElementById("settings").textContent = t.settings;
    document.getElementById("refresh").textContent = t.refresh;
    document.getElementById("pl").classList.toggle("active", language === "pl");
    document.getElementById("en").classList.toggle("active", language === "en");
}

function setStatus(value) {
    state = ["on", "off"].includes(value) ? value : "unknown";
    render();
}

document.getElementById("pl").onclick = () => {
    language = "pl";
    render();
};

document.getElementById("en").onclick = () => {
    language = "en";
    render();
};

document.getElementById("settings").onclick = () =>
    webkit.messageHandlers.controller.postMessage("open-preferences");

document.getElementById("refresh").onclick = () =>
    webkit.messageHandlers.controller.postMessage("refresh");

render();
