// =============================================
// MEDIEXPERT - MEDICAL EXPERT SYSTEM
// Class 11 ISC Computer Science Project
// =============================================


// 1. MEDICAL SYMPTOM DATABASE

const medicalDatabase = {

    general: {
        name: "General",
        icon: "🌡️",

        symptoms: [
            "Fever",
            "Fatigue",
            "Weakness",
            "Chills",
            "Sweating",
            "Body aches",
            "Loss of appetite",
            "Dizziness",
            "Dehydration",
            "Swollen glands"
        ],

        supportive: [
            "Get sufficient rest.",
            "Drink adequate fluids.",
            "Consider oral rehydration solution when losing fluids.",
            "Eat regular, light meals if tolerated.",
            "Monitor temperature and changes in symptoms."
        ],

        targeted:
            "The cause of fever, fatigue or weakness needs assessment. A clinician may recommend examination or tests and decide whether specific treatment is necessary. Antibiotics are only appropriate for certain bacterial infections.",

        redFlags: [
            "Very high or persistent fever",
            "Stiff neck with fever",
            "Breathing difficulty",
            "Chest pain",
            "Confusion or fainting",
            "Severe dehydration"
        ]
    },


    respiratory: {
        name: "Respiratory",
        icon: "🫁",

        symptoms: [
            "Dry cough",
            "Wet cough",
            "Sore throat",
            "Runny nose",
            "Blocked nose",
            "Sneezing",
            "Wheezing",
            "Breathlessness",
            "Hoarseness",
            "Chest discomfort"
        ],

        supportive: [
            "Rest and avoid overexertion.",
            "Drink adequate fluids.",
            "Try saline nasal spray for nasal congestion.",
            "Avoid smoke, dust and other irritants.",
            "Warm drinks may soothe throat irritation."
        ],

        targeted:
            "A clinician must determine whether symptoms are due to a viral infection, allergy, asthma or another cause. Inhalers are appropriate only when prescribed for the individual condition. Antibiotics do not treat viral infections.",

        redFlags: [
            "Severe breathing difficulty",
            "Blue or grey lips",
            "Chest pain",
            "Fainting or confusion",
            "High fever with severe illness",
            "Coughing up blood"
        ]
    },


    digestive: {
        name: "Digestive",
        icon: "🩺",

        symptoms: [
            "Nausea",
            "Vomiting",
            "Diarrhoea",
            "Constipation",
            "Acidity",
            "Bloating",
            "Stomach pain",
            "Abdominal cramps",
            "Indigestion",
            "Loss of appetite"
        ],

        supportive: [
            "Drink small amounts of fluid frequently.",
            "Use oral rehydration solution when losing fluids.",
            "Eat simple foods as tolerated.",
            "Avoid foods that clearly worsen symptoms.",
            "Rest and monitor bowel movements."
        ],

        targeted:
            "Treatment depends on the cause. A clinician may assess for infection, reflux or another digestive condition. Medicines such as acid-reducing or anti-nausea treatments should be selected by an appropriate healthcare professional.",

        redFlags: [
            "Severe or worsening abdominal pain",
            "Blood in vomit or stool",
            "Repeated vomiting with inability to drink",
            "Severe dehydration",
            "Fainting",
            "High fever with severe abdominal symptoms"
        ]
    },


    neurological: {
        name: "Neurological",
        icon: "🧠",

        symptoms: [
            "Headache",
            "Migraine-like headache",
            "Tingling",
            "Numbness",
            "Tremors",
            "Balance problems",
            "Light sensitivity",
            "Difficulty concentrating"
        ],

        supportive: [
            "Rest in a quiet environment.",
            "Maintain regular hydration.",
            "Take breaks from bright screens if they worsen discomfort.",
            "Maintain a regular sleep routine.",
            "Record recurring headache patterns."
        ],

        targeted:
            "Headaches, numbness and balance problems can have different causes. A clinician should assess persistent or recurring symptoms and decide whether examination, testing or specific treatment is needed. Do not self-start prescription medicines.",

        redFlags: [
            "Sudden extremely severe headache",
            "Stiff neck with fever",
            "Sudden weakness or numbness on one side",
            "Difficulty speaking",
            "New loss of balance",
            "Seizure or fainting",
            "Sudden confusion"
        ]
    },


    skin: {
        name: "Skin",
        icon: "🩹",

        symptoms: [
            "Rashes",
            "Itching",
            "Redness",
            "Dry skin",
            "Hives",
            "Swelling",
            "Blisters",
            "Unusual skin changes"
        ],

        supportive: [
            "Avoid suspected irritants.",
            "Wash the affected area gently.",
            "Use a fragrance-free moisturiser for dry skin.",
            "Avoid scratching the affected area.",
            "A cool compress may soothe mild irritation."
        ],

        targeted:
            "Skin conditions can be caused by allergy, infection, inflammation or other conditions. A healthcare professional should assess persistent, spreading or unusual skin changes and choose suitable treatment.",

        redFlags: [
            "Severe or rapidly spreading rash",
            "Swelling of the lips, tongue or throat",
            "Difficulty breathing",
            "Skin changes with high fever",
            "Severe skin pain",
            "Fainting"
        ]
    },


    cardiovascular: {
        name: "Cardiovascular",
        icon: "❤️",

        symptoms: [
            "Palpitations",
            "Chest discomfort",
            "Ankle swelling",
            "Unusual fatigue",
            "Dizziness",
            "Fainting"
        ],

        supportive: [
            "Stop strenuous activity if symptoms occur.",
            "Sit or rest safely if feeling dizzy.",
            "Avoid self-medicating.",
            "Arrange medical assessment for new or recurring symptoms.",
            "Follow existing medical advice if you have a diagnosed condition."
        ],

        targeted:
            "Palpitations, chest discomfort and swelling require clinical assessment. A clinician may recommend an ECG or other investigations and decide on treatment. Do not attempt to treat unexplained chest symptoms at home.",

        redFlags: [
            "Chest pain or pressure",
            "Chest discomfort with sweating or nausea",
            "Severe breathlessness",
            "Fainting",
            "Sudden severe headache",
            "Signs of anaphylaxis"
        ]
    },


    urinary: {
        name: "Urinary",
        icon: "💧",

        symptoms: [
            "Frequent urination",
            "Painful urination",
            "Urinary urgency",
            "Cloudy urine",
            "Lower abdominal discomfort",
            "Changes in urine frequency"
        ],

        supportive: [
            "Drink adequate fluids unless a clinician has restricted them.",
            "Avoid delaying urination.",
            "Maintain normal personal hygiene.",
            "Monitor urinary symptoms.",
            "Arrange medical assessment for painful or persistent urination."
        ],

        targeted:
            "A clinician may recommend a urine test to identify the cause. If an infection is confirmed, the clinician will decide whether antibiotics are necessary. Do not use leftover antibiotics.",

        redFlags: [
            "High fever with urinary symptoms",
            "Severe lower abdominal or back pain",
            "Blood in urine",
            "Vomiting with urinary symptoms",
            "Fainting or severe weakness"
        ]
    },


    eyeEar: {
        name: "Eye & Ear",
        icon: "👁️",

        symptoms: [
            "Eye redness",
            "Watery eyes",
            "Blurred vision",
            "Eye irritation",
            "Earache",
            "Ringing in ears",
            "Hearing difficulty"
        ],

        supportive: [
            "Avoid rubbing the eyes.",
            "Wash hands regularly.",
            "Do not share towels or eye cosmetics.",
            "Avoid inserting objects into the ears.",
            "Protect ears from excessive loud noise."
        ],

        targeted:
            "Eye and ear symptoms have several possible causes. A clinician or eye/ear specialist should assess persistent pain, discharge, hearing changes or vision changes. Use eye or ear drops only when appropriately advised.",

        redFlags: [
            "Sudden loss of vision",
            "Severe eye pain",
            "Sudden hearing loss",
            "Eye injury or chemical exposure",
            "Severe dizziness with neurological symptoms",
            "Fainting or severe illness"
        ]
    }

};


// 2. GET PAGE ELEMENTS

const categoryList = document.getElementById("categoryList");
const symptomList = document.getElementById("symptomList");
const categoryTitle = document.getElementById("categoryTitle");
const selectedCount = document.getElementById("selectedCount");

const selectedSymptoms = new Set();

let currentCategory = null;


// 3. DISPLAY MEDICAL CATEGORIES

function displayCategories() {

    Object.entries(medicalDatabase).forEach(
        ([key, category]) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "category-card";

            const icon = document.createElement("span");
            icon.className = "category-icon";
            icon.textContent = category.icon;

            const name = document.createElement("span");
            name.textContent = category.name;

            button.appendChild(icon);
            button.appendChild(name);

            button.addEventListener("click", () => {

                currentCategory = key;

                document.querySelectorAll(".category-card")
                    .forEach(card => card.classList.remove("active"));

                button.classList.add("active");

                displaySymptoms(key);

            });

            categoryList.appendChild(button);

        }
    );

}


// 4. DISPLAY SYMPTOMS

function displaySymptoms(categoryKey) {

    const category = medicalDatabase[categoryKey];

    categoryTitle.textContent = category.name + " Symptoms";

    symptomList.innerHTML = "";

    category.symptoms.forEach(symptom => {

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


// 5. UPDATE SELECTED SYMPTOM COUNT

function updateSelectedCount() {

    selectedCount.textContent =
        selectedSymptoms.size + " selected";

}


// 6. FIND MATCHING MEDICAL CATEGORIES

function findMatchingCategories(symptoms) {

    const matches = [];

    Object.entries(medicalDatabase).forEach(
        ([key, category]) => {

            const matchedSymptoms = category.symptoms.filter(
                symptom => symptoms.includes(symptom)
            );

            if (matchedSymptoms.length > 0) {

                matches.push({
                    key: key,
                    name: category.name,
                    icon: category.icon,
                    matchedSymptoms: matchedSymptoms,
                    supportive: category.supportive,
                    targeted: category.targeted,
                    redFlags: category.redFlags
                });

            }

        }
    );

    return matches;

}


// 7. CREATE A CARE PANEL

function createCarePanel(title, items, className) {

    const panel = document.createElement("div");

    panel.className = "care-panel " + className;

    const heading = document.createElement("h4");
    heading.textContent = title;

    panel.appendChild(heading);

    if (Array.isArray(items)) {

        const list = document.createElement("ul");

        items.forEach(item => {

            const li = document.createElement("li");
            li.textContent = item;

            list.appendChild(li);

        });

        panel.appendChild(list);

    } else {

        const paragraph = document.createElement("p");
        paragraph.textContent = items;

        panel.appendChild(paragraph);

    }

    return panel;

}


// 8. SYMPTOM PROGRESS MESSAGE

function createProgressMessage(trend) {

    const panel = document.createElement("div");

    panel.className = "trend-message";

    const heading = document.createElement("h3");
    const description = document.createElement("p");

    if (trend === "worse") {

        panel.classList.add("trend-worse");

        heading.textContent = "⚠ Getting Worse";

        description.textContent =
            "Your symptoms are worsening. Arrange a prompt medical " +
            "assessment. Do not rely on home care alone. Seek emergency " +
            "help if you experience any serious warning signs.";

    } else if (trend === "same") {

        panel.classList.add("trend-same");

        heading.textContent = "● Staying the Same";

        description.textContent =
            "Your symptoms have not changed. Continue monitoring them. " +
            "Arrange medical advice if they persist, concern you or interfere " +
            "with normal activities.";

    } else {

        panel.classList.add("trend-better");

        heading.textContent = "✓ Getting Better";

        description.textContent =
            "Your symptoms are improving. Continue appropriate supportive " +
            "care and monitor your health. Seek medical advice if symptoms " +
            "return or worsen.";

    }

    panel.appendChild(heading);
    panel.appendChild(description);

    return panel;

}


// 9. CHECK RED FLAGS

function checkRedFlags(matches) {

    const flags = new Set();

    matches.forEach(match => {

        match.redFlags.forEach(flag => {
            flags.add(flag);
        });

    });

    return [...flags];

}


// 10. ANALYSE SYMPTOMS

function analyseSymptoms() {

    const age = document.getElementById("age").value;

    const duration = document.getElementById("duration").value;

    const severity = document.getElementById("severity").value;

    const trend = document.getElementById("symptomTrend").value;

    const message = document.getElementById("formMessage");

    message.textContent = "";

    if (!age || !duration || !severity || !trend) {

        message.textContent =
            "Please complete all basic information fields.";

        return;

    }

    if (selectedSymptoms.size === 0) {

        message.textContent =
            "Please select at least one symptom.";

        return;

    }

    const symptoms = [...selectedSymptoms];

    const matches = findMatchingCategories(symptoms);

    const flags = checkRedFlags(matches);

    displayResults(
        matches,
        symptoms,
        flags,
        age,
        duration,
        severity,
        trend
    );

}


// 11. DISPLAY RESULTS

function displayResults(
    matches,
    symptoms,
    flags,
    age,
    duration,
    severity,
    trend
) {

    const resultsSection = document.getElementById("results");

    const resultContent = document.getElementById("resultContent");

    resultContent.innerHTML = "";

    // Basic information

    const infoHeading = document.createElement("h3");
    infoHeading.textContent = "Assessment Summary";

    resultContent.appendChild(infoHeading);

    const info = document.createElement("p");
    info.className = "result-note";

    info.textContent =
        "Age: " + age +
        " | Duration: " + duration +
        " | Severity: " + severity;

    resultContent.appendChild(info);


    // Selected symptoms

    const symptomHeading = document.createElement("h3");
    symptomHeading.textContent = "Selected Symptoms";
    symptomHeading.style.marginTop = "20px";

    resultContent.appendChild(symptomHeading);

    const symptomText = document.createElement("p");
    symptomText.className = "result-note";
    symptomText.textContent = symptoms.join(", ");

    resultContent.appendChild(symptomText);


    // Progress

    const progressHeading = document.createElement("h3");
    progressHeading.textContent = "Symptom Progress";
    progressHeading.style.marginTop = "20px";

    resultContent.appendChild(progressHeading);

    resultContent.appendChild(createProgressMessage(trend));


    // Worsening warning

    if (trend === "worse") {

        const warning = document.createElement("div");
        warning.className = "warning-box";

        warning.textContent =
            "Your symptoms are getting worse. Please arrange a prompt " +
            "medical assessment. If you have severe or sudden symptoms, " +
            "seek emergency care.";

        resultContent.appendChild(warning);

    }


    // Severe symptom warning

    if (severity === "Severe") {

        const warning = document.createElement("div");
        warning.className = "warning-box";

        warning.textContent =
            "You selected severe symptoms. Please seek prompt medical " +
            "assessment. Use emergency services if symptoms are serious " +
            "or rapidly worsening.";

        resultContent.appendChild(warning);

    }


    // Red flags

    const redHeading = document.createElement("h3");
    redHeading.textContent = "Urgent Red Flags";
    redHeading.style.marginTop = "20px";

    resultContent.appendChild(redHeading);

    resultContent.appendChild(
        createCarePanel(
            "Seek immediate care if any of these occur:",
            flags,
            "red-panel"
        )
    );


    // Category treatment results

    const treatmentHeading = document.createElement("h3");
    treatmentHeading.textContent = "Medical Management & Treatment";
    treatmentHeading.style.marginTop = "25px";

    resultContent.appendChild(treatmentHeading);

    if (matches.length === 0) {

        const noMatch = document.createElement("p");

        noMatch.textContent =
            "No matching medical category was found. Please consult " +
            "a qualified healthcare professional for advice.";

        resultContent.appendChild(noMatch);

    }


    matches.forEach(match => {

        const card = document.createElement("div");
        card.className = "result-item";

        const title = document.createElement("h3");

        title.textContent =
            match.icon + " " + match.name;

        card.appendChild(title);


        // Matched symptoms

        const matched = document.createElement("p");

        matched.textContent =
            "Your matching symptoms: " +
            match.matchedSymptoms.join(", ");

        card.appendChild(matched);


        // Mild supportive care

        card.appendChild(
            createCarePanel(
                "Mild / Supportive Care",
                match.supportive,
                "support-panel"
            )
        );


        // Clinical treatment

        card.appendChild(
            createCarePanel(
                "Clinical / Targeted Treatment",
                match.targeted,
                "clinical-panel"
            )
        );


        // Red flags for category

        card.appendChild(
            createCarePanel(
                "Urgent Red Flags",
                match.redFlags,
                "red-panel"
            )
        );


        resultContent.appendChild(card);

    });


    // Final medical disclaimer

    const disclaimer = document.createElement("div");

    disclaimer.className = "warning-box";

    disclaimer.textContent =
        "IMPORTANT: This project provides general educational information. " +
        "The category match does not diagnose a disease. Supportive care " +
        "does not replace medical treatment. Only a qualified healthcare " +
        "professional can decide which targeted treatment or medicine is appropriate.";

    resultContent.appendChild(disclaimer);


    // Restart button

    const restart = document.createElement("button");

    restart.className = "primary-btn full-btn";

    restart.textContent = "Start New Assessment";

    restart.addEventListener("click", resetAssessment);

    resultContent.appendChild(restart);


    // Show results

    resultsSection.hidden = false;

    resultsSection.scrollIntoView({
        behavior: "smooth"
    });

}


// 12. RESET ASSESSMENT

function resetAssessment() {

    selectedSymptoms.clear();

    currentCategory = null;

    document.getElementById("age").value = "";

    document.getElementById("duration").value = "";

    document.getElementById("severity").value = "";

    document.getElementById("symptomTrend").value = "";

    document.querySelectorAll(".category-card")
        .forEach(card => card.classList.remove("active"));

    categoryTitle.textContent = "Select a Category";

    symptomList.innerHTML =
        '<p class="empty-message">' +
        'Select a category to view its symptoms.' +
        '</p>';

    updateSelectedCount();

    document.getElementById("formMessage").textContent = "";

    document.getElementById("results").hidden = true;

    document.getElementById("checker")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// 13. EVENT LISTENERS

document.getElementById("analyseBtn")
    .addEventListener("click", analyseSymptoms);

document.getElementById("resetBtn")
    .addEventListener("click", resetAssessment);


// 14. START WEBSITE

displayCategories();