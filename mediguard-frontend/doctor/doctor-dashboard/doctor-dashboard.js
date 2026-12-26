// =====================================
// 1. SELECT ELEMENTS
// =====================================

const navLinks = document.querySelectorAll(".nav-link");

const openPatientsBtn = document.querySelector(".open-patients-btn");

const patientsSection = document.querySelector(".patients-section");

const interactionBtn = document.querySelector(".interaction-btn");

const signOutBtn = document.querySelector(".sign-out");

const notification = document.querySelector(".notification");


// =====================================
// 2. SIDEBAR NAVIGATION
// =====================================

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

       

        // Remove active class from all links
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // Add active class to clicked link
        link.classList.add("active");

        // Get clicked page name
        const pageName = link.textContent.trim();

        console.log("Selected page:", pageName);

    });

});


// =====================================
// 3. OPEN MY PATIENTS BUTTON
// =====================================

openPatientsBtn.addEventListener("click", function() {

    patientsSection.scrollIntoView({
        behavior: "smooth"
    });

});


// =====================================
// 4. PATIENT RECORD BUTTONS
// =====================================

const recordButtons = document.querySelectorAll(".record-btn");

recordButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const patientRow = button.closest(".patient-row");

        const patientName = patientRow.querySelector(
            ".patient-info h4"
        ).textContent;

        alert("Opening patient record: " + patientName);

    });

});


// =====================================
// 5. REVIEW REQUEST BUTTON
// =====================================

const reviewBtn = document.querySelector(".review-btn");

reviewBtn.addEventListener("click", function() {

    const confirmRequest = confirm(
        "Do you want to review Salma Youssef's request?"
    );

    if (confirmRequest) {

        alert("Request review is a demo feature.");

    }

});


// =====================================
// 6. INTERACTION CHECKER
// =====================================

interactionBtn.addEventListener("click", function() {

    alert(
        "The interaction checker is a demonstration only. " +
        "Any medication interaction result requires clinical review."
    );

});


// =====================================
// 7. NOTIFICATIONS
// =====================================

notification.addEventListener("click", function() {

    alert("You have 3 notifications.");

});


// =====================================
// 8. SIGN OUT BUTTON
// =====================================

signOutBtn.addEventListener("click", function() {

    const confirmSignOut = confirm(
        "Are you sure you want to sign out?"
    );

    if (confirmSignOut) {

        alert("Sign out is a demo feature.");

    }

});


// =====================================
// 9. PAGE LOADED
// =====================================

console.log("MediGuard Doctor Dashboard loaded successfully!");