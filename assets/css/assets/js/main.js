
let currentLanguage = "id";

function toggleLanguage() {
  currentLanguage = currentLanguage === "id" ? "en" : "id";

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-id][data-en]").forEach(element => {
    element.textContent = element.getAttribute(
      "data-" + currentLanguage
    );
  });

  document.getElementById("formLanguage").value =
    currentLanguage;
}

// Tampilkan kolom orang tua/wali untuk peserta anak.
const participantSelect =
  document.getElementById("participantType");

const guardianFields =
  document.getElementById("guardianFields");

const guardianName =
  document.querySelector('[name="guardianName"]');

const guardianPhone =
  document.querySelector('[name="guardianPhone"]');

function updateGuardianFields() {
  const isChild = participantSelect.value === "child";

  guardianFields.hidden = !isChild;

  guardianName.required = isChild;
  guardianPhone.required = isChild;
}

participantSelect.addEventListener(
  "change",
  updateGuardianFields
);

updateGuardianFields();
