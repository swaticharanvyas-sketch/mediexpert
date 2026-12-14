

// ==========================================
// MEDIEXPERT - MEDICAL EXPERT SYSTEM
// Class 11 ISC Computer Science Project
// ==========================================

// 1. SYMPTOM DATABASE

const symptomDatabase = {
    "Head": {
        icon: "🧠",
        symptoms: [
            "Headache",
            "Migraine-like headache",
            "Forehead pain",
            "Pain at back of head",
            "Pain on one side of head",
            "Head pressure",
            "Dizziness",
            "Scalp tenderness",
            "Light sensitivity",
            "Sound sensitivity"
        ]
    },

    "Eyes": {
        icon: "👁️",
        symptoms: [
            "Eye redness",
            "Eye itching",
            "Watery eyes",
            "Blurred vision",
            "Eye pain",
            "Dry eyes",
            "Swollen eyelids",
            "Eye discharge"
        ]
    },

    "Nose": {
        icon: "👃",
        symptoms: [
            "Runny nose",
            "Blocked nose",
            "Sneezing",
            "Sinus pressure",
            "Nose itching",
            "Reduced sense of smell",
            "Nosebleed"
        ]
    },

    "Ears": {
        icon: "👂",
        symptoms: [
            "Earache",
            "Ear itching",
            "Ringing in ears",
            "Hearing difficulty",
            "Ear fullness",
            "Ear discharge"
        ]
    },

    "Mouth & Throat": {
        icon: "🗣️",
        symptoms: [
            "Sore throat",
            "Pain while swallowing",
            "Dry throat",
            "Mouth ulcers",
            "Toothache",
            "Gum swelling",
            "Hoarse voice",
            "Dry mouth"
        ]
    },

    "Chest & Lungs": {
        icon: "🫁",
        symptoms: [
            "Dry cough",
            "Wet cough",
            "Persistent cough",
            "Wheezing",
            "Chest tightness",
            "Chest discomfort",
            "Breathlessness",
            "Excess mucus"
        ]
    },

    "Stomach": {
        icon: "🩺",
        symptoms: [
            "Stomach pain",
            "Upper abdominal pain",
            "Lower abdominal pain",
            "Stomach cramps",
            "Acidity",
            "Heartburn",
            "Bloating",
            "Gas",
            "Nausea",
            "Vomiting",
            "Diarrhoea",
            "Constipation",
            "Indigestion"
        ]
    },

    "Back": {
        icon: "🦴",
        symptoms: [
            "Upper back pain",
            "Lower back pain",
            "Middle back pain",
            "Neck stiffness",
            "Muscle spasms",
            "Back muscle soreness",
            "Pain spreading to legs"
        ]
    },

    "Arms & Legs": {
        icon: "🦵",
        symptoms: [
            "Joint pain",
            "Knee pain",
            "Shoulder pain",
            "Wrist pain",
            "Ankle pain",
            "Muscle cramps",
            "Muscle weakness",
            "Joint stiffness",
            "Numbness",
            "Tingling",
            "Swelling"
        ]
    },

    "Skin": {
        icon: "🩹",
        symptoms: [
            "Itching",
            "Skin redness",
            "Skin rashes",
            "Dry skin",
            "Hives",
            "Skin irritation",
            "Blisters",
            "Peeling skin"
        ]
    },

    "General": {
        icon: "🌡️",
        symptoms: [
            "Fever",
            "Chills",
            "Fatigue",
            "Weakness",
            "Body aches",
            "Excessive sweating",
            "Loss of appetite",
            "Dehydration",
            "Swollen glands"
        ]
    },

    "Urinary": {
        icon: "💧",
        symptoms: [
            "Frequent urination",
            "Painful urination",
            "Urinary urgency",
            "Cloudy urine",
            "Lower abdominal discomfort"
        ]
    }
};


// 2. KNOWLEDGE BASE
// These are educational associations, not diagnostic rules.

const knowledgeBase = [
    {
        name: "Common Cold",
        symptoms: [
            "Runny nose",
            "Blocked nose",
            "Sneezing",
            "Sore throat",
            "Dry cough",
            "Wet cough"
        ],
        information:
            "A common viral upper respiratory illness.",
        guidance:
            "Rest, drink sufficient fluids and monitor symptoms."
    },

    {
        name: "Allergic Rhinitis",
        symptoms: [
            "Sneezing",
            "Runny nose",
            "Nose itching",
            "Watery eyes",
            "Eye itching",
            "Blocked nose"
        ],
        information:
            "An allergic reaction affecting the nose.",
        guidance:
            "Consider possible triggers and seek professional advice if symptoms persist."
    },

    {
        name: "Influenza-like Illness",
        symptoms: [
            "Fever",
            "Chills",
            "Body aches",
            "Fatigue",
            "Dry cough",
            "Headache"
        ],
        information:
            "A combination of symptoms that can occur with influenza and other infections.",
        guidance:
            "Rest, maintain hydration and contact a healthcare professional for assessment."
    },

    {
        name: "Sinusitis",
        symptoms: [
            "Sinus pressure",
            "Forehead pain",
            "Blocked nose",
            "Headache",
            "Reduced sense of smell"
        ],
        information:
            "Inflammation of the sinuses.",
        guidance:
            "Seek medical advice if symptoms persist, worsen or are severe."
    },

    {
        name: "Migraine-like Symptoms",
        symptoms: [
            "Migraine-like headache",
            "Pain on one side of head",
            "Light sensitivity",
            "Sound sensitivity",
            "Nausea"
        ],
        information:
            "This symptom combination can occur with migraine.",
        guidance:
            "A healthcare professional can assess recurring or severe headaches."
    },

    {
        name: "Tension-type Headache",
        symptoms: [
            "Headache",
            "Head pressure",
            "Scalp tenderness",
            "Neck stiffness"
        ],
        information:
            "A headache pattern often associated with a pressing or tightening sensation.",
        guidance:
            "Monitor the headache and seek medical advice if it persists or changes."
    },

    {
        name: "Acid Reflux",
        symptoms: [
            "Acidity",
            "Heartburn",
            "Indigestion",
            "Upper abdominal pain"
        ],
        information:
            "A digestive condition involving stomach contents flowing back towards the food pipe.",
        guidance:
            "Discuss recurring symptoms with a healthcare professional."
    },

    {
        name: "Gastroenteritis-like Illness",
        symptoms: [
            "Diarrhoea",
            "Nausea",
            "Vomiting",
            "Stomach cramps",
            "Fever"
        ],
        information:
            "This combination can occur with inflammation of the digestive tract.",
        guidance:
            "Maintain hydration and seek medical advice, particularly if symptoms are severe."
    },

    {
        name: "Constipation",
        symptoms: [
            "Constipation",
            "Bloating",
            "Stomach pain",
            "Gas"
        ],
        information:
            "A digestive pattern involving difficulty passing stools.",
        guidance:
            "Seek professional advice if symptoms persist or are accompanied by significant pain."
    },

    {
        name: "Contact Dermatitis",
        symptoms: [
            "Itching",
            "Skin redness",
            "Skin irritation",
            "Skin rashes"
        ],
        information:
            "Skin inflammation that can occur after contact with an irritating or allergic substance.",
        guidance:
            "Avoid suspected irritants and seek advice if the skin reaction persists or worsens."
    },

    {
        name: "Eczema-like Symptoms",
        symptoms: [
            "Dry skin",
            "Itching",
            "Skin redness",
            "Skin irritation"
        ],
        information:
            "A skin symptom pattern that may occur with eczema.",
        guidance:
            "Seek healthcare advice for persistent or worsening skin problems."
    },

    {
        name: "Urinary Tract Infection-like Symptoms",
        symptoms: [
            "Painful urination",
            "Frequent urination",
            "Urinary urgency",
            "Cloudy urine"
        ],
        information:
            "These symptoms can occur with a urinary tract infection.",
        guidance:
            "Arrange a medical assessment. Fever or back pain alongside urinary symptoms needs prompt attention."
    },

    {
        name: "Conjunctivitis-like Symptoms",
        symptoms: [
            "Eye redness",
            "Watery eyes",
            "Eye itching",
            "Eye discharge"
        ],
        information:
            "Eye inflammation that can have infectious or non-infectious causes.",
        guidance:
            "Avoid rubbing the eyes and seek advice, especially with eye pain or vision changes."
    },

    {
        name: "Muscle Strain",
        symptoms: [
            "Muscle soreness",
            "Muscle spasms",
            "Back muscle soreness",
            "Pain spreading to legs"
        ],
        information:
            "Muscle discomfort can occur following physical strain.",
        guidance:
            "Avoid activities that worsen the discomfort and seek professional assessment if necessary."
    },

    {
        name: "Iron-Deficiency Anaemia-like Symptoms",
        symptoms: [
            "Fatigue",
            "Weakness",
            "Dizziness"
        ],
        information:
            "These symptoms can occur with iron-deficiency anaemia but have many other possible causes.",
        guidance:
            "A healthcare professional can determine whether blood tests are needed."
    }
];


// 3. INFERENCE ENGINE

function runInference(selectedSymptoms) {

    const results = [];

    knowledgeBase.forEach(condition => {

        const matches = condition.symptoms.filter(
            symptom => selectedSymptoms.includes(symptom)
        );

        if (matches.length >= 2) {

            const score = Math.round(
                (matches.length / condition.symptoms.length) * 100
            );

            results.push({
                name: condition.name,
                score: score,
                matched: matches,
                information: condition.information,
                guidance: condition.guidance
            });
        }
    });

    return results.sort((a, b) => b.score - a.score);
}


// 4. EMERGENCY WARNING CHECKS

const emergencySymptoms = [
    "Chest discomfort",
    "Breathlessness",
    "Blurred vision",
    "Fainting",
    "Severe headache",
    "Sudden severe headache",
    "Sudden weakness on one side",
    "Confusion",
    "Severe allergic swelling"
];


// 5. WEBSITE INITIALISATION

const categoryList = document.getElementById("categoryList");
const symptomList = document.getElementById("symptomList");
const categoryTitle = document.getElementById("categoryTitle");
const selectedCount = document.getElementById("selectedCount");

let currentCategory = "";
const selectedSymptoms = new Set();


// 6. DISPLAY CATEGORIES

function displayCategories() {

    Object.entries(symptomDatabase).forEach(
        ([category, data]) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "category-card";

            button.innerHTML =
                `<span class="category-icon">${data.icon}</span>
                 ${category}`;

            button.addEventListener("click", () => {

                currentCategory = category;

                document.querySelectorAll(".category-card")
                    .forEach(card => card.classList.remove("active"));

                button.classList.add("active");

                displaySymptoms(category);
            });

            categoryList.appendChild(button);
        }
    );
}


// 7. DISPLAY SYMPTOMS

function displaySymptoms(category) {

    categoryTitle.textContent = category + " Symptoms";
    symptomList.innerHTML = "";

    symptomDatabase[category].symptoms.forEach(symptom => {

        const label = document.createElement("label");
        label.className = "symptom-option";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = selectedSymptoms.has(symptom);

        const text = document.createElement("span");
        text.textContent = symptom;

        checkbox.addEventListener("change", () => {

            if (checkbox.checked) {
                selectedSymptoms.add(symptom);
            } else {
                selectedSymptoms.delete(symptom);
            }

            updateSelectedCount();
        });

        label.appendChild(checkbox);
        label.appendChild(text);

        symptomList.appendChild(label);
    });
}


// 8. UPDATE SELECTED COUNT

function updateSelectedCount() {

    selectedCount.textContent =
        selectedSymptoms.size + " selected";
}


// 9. DISPLAY RESULTS

function analyseSymptoms() {

    const age = document.getElementById("age").value;
    const duration = document.getElementById("duration").value;
    const severity = document.getElementById("severity").value;
    const progress = document.getElementById("progress").value;

    const message = document.getElementById("formMessage");

    message.textContent = "";

    if (!age || !duration || !severity || !progress) {
        message.textContent =
            "Please complete all required assessment fields.";
        return;
    }

    if (selectedSymptoms.size === 0) {
        message.textContent =
            "Please select at least one symptom.";
        return;
    }

    const symptoms = [...selectedSymptoms];

    const results = runInference(symptoms);

    const urgent = symptoms.some(symptom =>
        emergencySymptoms.includes(symptom)
    ) || (
        severity === "Severe" &&
        symptoms.length > 0
    ) || (
        progress === "Getting worse" &&
        symptoms.length > 0 &&
        duration === "4"
    );

    displayResults(results, symptoms, urgent, age, duration);

}


// 10. BUILD RESULTS SCREEN

function displayResults(results, symptoms, urgent, age, duration) {

    const resultsSection = document.getElementById("results");
    const resultContent = document.getElementById("resultContent");

    resultContent.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Your Assessment Summary";
    resultContent.appendChild(heading);

    const info = document.createElement("p");
    info.className = "result-note";
    info.textContent =
        "Age group: " + age +
        " | Duration: " + duration + " | Selected symptoms: " +
        symptoms.length;

    resultContent.appendChild(info);

    if (urgent) {

        const warning = document.createElement("div");
        warning.className = "warning-box";

        warning.textContent =
            "SAFETY ALERT: Your answers include a symptom or combination " +
            "that needs medical attention. This simple educational system " +
            "cannot determine its cause. Seek urgent medical assessment. " +
            "For severe breathing difficulty, chest pain, fainting, sudden " +
            "neurological symptoms or other emergencies, contact local " +
            "emergency services immediately.";

        resultContent.appendChild(warning);
    }

    const selectedHeading = document.createElement("h3");
    selectedHeading.textContent = "Selected Symptoms";
    resultContent.appendChild(selectedHeading);

    const selectedText = document.createElement("p");
    selectedText.className = "result-note";
    selectedText.textContent = symptoms.join(", ");
    resultContent.appendChild(selectedText);

    const ruleHeading = document.createElement("h3");
    ruleHeading.textContent = "Knowledge Base Analysis";
    ruleHeading.style.marginTop = "25px";

    resultContent.appendChild(ruleHeading);

    if (results.length === 0) {

        const noMatch = document.createElement("p");

        noMatch.className = "result-note";
        noMatch.textContent =
            "No condition profile met the minimum rule-matching " +
            "requirement. This does not mean that no health condition exists. " +
            "Please consult a healthcare professional if concerned.";

        resultContent.appendChild(noMatch);

    } else {

        results.forEach(result => {

            const card = document.createElement("div");
            card.className = "result-item";

            const name = document.createElement("h3");
            name.textContent = result.name;

            const score = document.createElement("span");
            score.className = "result-score";
            score.textContent =
                result.score + "% rule coverage (not a probability)";

            const explanation = document.createElement("p");
            explanation.textContent = result.information;

            const matches = document.createElement("p");
            matches.textContent =
                "Matched symptoms: " + result.matched.join(", ");

            const guidance = document.createElement("p");
            guidance.textContent =
                "General guidance: " + result.guidance;

            guidance.style.marginTop = "10px";

            card.append(
                name,
                score,
                explanation,
                matches,
                guidance
            );

            resultContent.appendChild(card);
        });
    }

    const disclaimer = document.createElement("div");
    disclaimer.className = "warning-box";
    disclaimer.textContent =
        "IMPORTANT: These results are educational matches only. " +
        "They are not confirmed diagnoses, medical probabilities or " +
        "prescriptions. Consult a qualified healthcare professional.";

    resultContent.appendChild(disclaimer);

    const restart = document.createElement("button");
    restart.className = "primary-btn full-btn";
    restart.textContent = "Start New Assessment";

    restart.addEventListener("click", resetAssessment);

    resultContent.appendChild(restart);

    resultsSection.hidden = false;
    resultsSection.scrollIntoView({ behavior: "smooth" });
}


// 11. RESET FUNCTION

function resetAssessment() {

    selectedSymptoms.clear();
    currentCategory = "";

    document.getElementById("age").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("severity").value = "";
    document.getElementById("progress").value = "";
    document.getElementById("notes").value = "";

    document.querySelectorAll(".category-card")
        .forEach(card => card.classList.remove("active"));

    symptomList.innerHTML =
        '<p class="empty-message">Choose a body category above to see symptoms.</p>';

    categoryTitle.textContent = "Select a category";

    updateSelectedCount();

    document.getElementById("formMessage").textContent = "";

    document.getElementById("results").hidden = true;

    document.getElementById("checker")
        .scrollIntoView({ behavior: "smooth" });
}


// 12. EVENT LISTENERS

document.getElementById("analyseBtn")
    .addEventListener("click", analyseSymptoms);

document.getElementById("resetBtn")
    .addEventListener("click", resetAssessment);


// START THE WEBSITE

displayCategories();
