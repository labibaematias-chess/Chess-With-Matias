let currentLanguage = "id";

function toggleLanguage() {
  currentLanguage = currentLanguage === "id" ? "en" : "id";
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-id][data-en]").forEach((element) => {
    const translatedText = element.getAttribute("data-" + currentLanguage);
    if (translatedText !== null) {
      element.textContent = translatedText;
    }
  });

  const languageField = document.getElementById("formLanguage");
  if (languageField) languageField.value = currentLanguage;

  const button = document.getElementById("languageButton");
  if (button) button.textContent = currentLanguage === "id" ? "ID | EN" : "EN | ID";
}

const languageButton = document.getElementById("languageButton");
if (languageButton) {
  languageButton.addEventListener("click", toggleLanguage);
}

const participantSelect = document.getElementById("participantType");
const guardianFields = document.getElementById("guardianFields");
const guardianName = document.querySelector('[name="guardianName"]');
const guardianPhone = document.querySelector('[name="guardianPhone"]');

function updateGuardianFields() {
  if (!participantSelect || !guardianFields) return;
  const isChild = participantSelect.value === "child";
  guardianFields.hidden = !isChild;
  if (guardianName) guardianName.required = isChild;
  if (guardianPhone) guardianPhone.required = isChild;
}

if (participantSelect) {
  participantSelect.addEventListener("change", updateGuardianFields);
  updateGuardianFields();
}

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const registrationForm = document.getElementById("registrationForm");
if (registrationForm) {
  registrationForm.addEventListener("submit", (event) => {
    const action = registrationForm.getAttribute("action");
    if (!action || action.includes("URL_ACTION_APPS_SCRIPT")) {
      event.preventDefault();
      alert("Alamat Web App Apps Script belum dipasang pada atribut action formulir.");
    }
  });
}
