const photoInput = document.getElementById("photo");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const educationInput = document.getElementById("education");
const skillsInput = document.getElementById("skills");
const projectsInput = document.getElementById("projects");
const certificationsInput =
document.getElementById("certifications");
const summaryInput = document.getElementById("summary");

const previewPhoto =
document.getElementById("previewPhoto");
const previewName =
document.getElementById("previewName");
const previewEmail =
document.getElementById("previewEmail");
const previewPhone =
document.getElementById("previewPhone");
const previewEducation =
document.getElementById("previewEducation");
const previewSkills =
document.getElementById("previewSkills");
const previewProjects =
document.getElementById("previewProjects");
const previewCertifications =
document.getElementById("previewCertifications");
const previewSummary =
document.getElementById("previewSummary");


// Photo Upload
photoInput.addEventListener("change",
function () {

    const file = this.files[0];

    if(file){
        const reader =
        new FileReader();

        reader.onload =
        function(e){
            previewPhoto.src =
            e.target.result;
        };

        reader.readAsDataURL(file);
    }
});


// Live Preview
nameInput.addEventListener("input",
() => {
    previewName.textContent =
    nameInput.value ||
    "Your Name";
});

emailInput.addEventListener("input",
() => {
    previewEmail.textContent =
    emailInput.value ||
    "Email Address";
});

phoneInput.addEventListener("input",
() => {
    previewPhone.textContent =
    phoneInput.value ||
    "Phone Number";
});

educationInput.addEventListener(
"input",
() => {
    previewEducation.textContent =
    educationInput.value;
});

projectsInput.addEventListener(
"input",
() => {
    previewProjects.textContent =
    projectsInput.value;
});

certificationsInput
.addEventListener("input",
() => {
    previewCertifications
    .textContent =
    certificationsInput.value;
});

summaryInput.addEventListener(
"input",
() => {
    previewSummary.textContent =
    summaryInput.value;
});


// Skills Tags
skillsInput.addEventListener(
"input",
() => {

    const skills =
    skillsInput.value.split(",");

    previewSkills.innerHTML = "";

    skills.forEach(skill => {

        const skillTag =
        document.createElement(
            "span"
        );

        skillTag.classList.add(
            "skill-tag"
        );

        skillTag.textContent =
        skill.trim();

        previewSkills
        .appendChild(
            skillTag
        );
    });
});


// AI Summary
function generateSummary(){

    const skills =
    skillsInput.value;

    const generatedText =
    `Motivated and passionate individual with skills in ${skills}. Strong interest in technology, problem-solving, and continuous learning. Looking forward to contributing effectively in a professional environment.`;

    summaryInput.value =
    generatedText;

    previewSummary.textContent =
    generatedText;
}


// Template Switch
function changeTemplate(type){

    const resumeBox =
    document.getElementById(
        "resumeBox"
    );

    resumeBox.classList.remove(
        "blue-theme",
        "dark-theme"
    );

    if(type === "blue"){
        resumeBox.classList.add(
            "blue-theme"
        );
    }

    if(type === "dark"){
        resumeBox.classList.add(
            "dark-theme"
        );
    }
}


// Download PDF
document.getElementById(
"downloadBtn")
.addEventListener(
"click",
function () {

    const resume =
    document.getElementById(
        "resumeBox"
    );

    html2pdf()
    .from(resume)
    .save("Resume.pdf");
});