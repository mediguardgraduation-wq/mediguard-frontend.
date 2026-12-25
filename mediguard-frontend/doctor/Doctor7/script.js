/* =================================
   1. SELECT ELEMENTS
================================= */

const navLinks = document.querySelectorAll(".nav-link");

const interactionForm = document.getElementById("interactionForm");

const firstMedication = document.getElementById("firstMedication");

const secondMedication = document.getElementById("secondMedication");

const resultMessage = document.getElementById("resultMessage");

const signOutBtn = document.querySelector(".sign-out");

const notification = document.querySelector(".notification");

const viewRuleBtn = document.querySelector(".view-rule-btn");

const reviewDoseBtn = document.querySelector(".review-dose-btn");

const ruleSetBtn = document.getElementById("ruleSetBtn");

const clinicalBtn = document.getElementById("clinicalBtn");


/* =================================
   2. SIDEBAR NAVIGATION
================================= */

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        const pageName = link.textContent.trim();

        console.log("Selected page:", pageName);

    });

});


/* =================================
   3. CHECK INTERACTION
================================= */

interactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const medicineOne = firstMedication.value;

    const medicineTwo = secondMedication.value;


    // Prevent selecting the same medication

    if (medicineOne === medicineTwo) {

        alert("Please choose two different medications.");

        return;

    }


    // Demo result only

    resultMessage.className = "result-message show warning";

    resultMessage.textContent =
        "Comparison submitted successfully. This is a demonstration only. " +
        "No real interaction database was checked. " +
        "A qualified clinician must review the medications.";

    console.log("Selected medications:", medicineOne, medicineTwo);

});


/* =================================
   4. VIEW RULE SET
================================= */

viewRuleBtn.addEventListener("click", function() {

    alert(
        "Rule Set: This demonstration uses a limited set of documented rules."
    );

});


/* =================================
   5. REVIEW DOSE
================================= */

reviewDoseBtn.addEventListener("click", function() {

    alert(
        "Dose review requires a qualified clinician. " +
        "This is a demonstration feature."
    );

});


/* =================================
   6. RULE SET DETAILS
================================= */

ruleSetBtn.addEventListener("click", function() {

    alert(
        "Documented rules only. " +
        "The interaction checker uses a limited rule set."
    );

});


/* =================================
   7. CLINICAL REVIEW
================================= */

clinicalBtn.addEventListener("click", function() {

    alert(
        "Every flagged medication pair needs clinical review."
    );

});


/* =================================
   8. NOTIFICATIONS
================================= */

notification.addEventListener("click", function() {

    alert("You have 3 notifications.");

});


/* =================================
   9. SIGN OUT
================================= */

signOutBtn.addEventListener("click", function() {

    const confirmSignOut = confirm(
        "Are you sure you want to sign out?"
    );

    if (confirmSignOut) {

        alert("Sign out is a demo feature.");

    }

});


/* =================================
   10. PAGE LOADED
================================= */

console.log(
    "MediGuard Interaction Checker loaded successfully!"
);