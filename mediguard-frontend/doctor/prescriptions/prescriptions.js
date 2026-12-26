/* =================================
   1. SELECT ELEMENTS
================================= */

const navLinks = document.querySelectorAll(".nav-link");

const newPrescriptionBtn = document.querySelector(
    ".new-prescription-btn"
);

const reviewButtons = document.querySelectorAll(".review-btn");

const draftButtons = document.querySelectorAll(".draft-btn");

const openButtons = document.querySelectorAll(".open-btn");

const signOutBtn = document.querySelector(".sign-out");

const notification = document.querySelector(".notification");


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
   3. NEW PRESCRIPTION
================================= */

newPrescriptionBtn.addEventListener("click", function() {

    alert(
        "New prescription is a demo feature."
    );

});


/* =================================
   4. REVIEW PRESCRIPTION
================================= */

reviewButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const prescriptionRow = button.closest(
            ".prescription-row"
        );

        const patientName = prescriptionRow.querySelector(
            ".prescription-info h4"
        ).textContent;

        const confirmReview = confirm(
            "Do you want to review the prescription for " +
            patientName + "?"
        );

        if (confirmReview) {

            alert(
                "Prescription review is a demo feature. " +
                "Please check the interaction before approval."
            );

        }

    });

});


/* =================================
   5. OPEN DRAFT
================================= */

draftButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const prescriptionRow = button.closest(
            ".prescription-row"
        );

        const patientName = prescriptionRow.querySelector(
            ".prescription-info h4"
        ).textContent;

        alert(
            "Opening draft prescription for " + patientName +
            ". This is a demo feature."
        );

    });

});


/* =================================
   6. OPEN ACTIVE PRESCRIPTION
================================= */

openButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const prescriptionRow = button.closest(
            ".prescription-row"
        );

        const patientName = prescriptionRow.querySelector(
            ".prescription-info h4"
        ).textContent;

        alert(
            "Opening active prescription for " +
            patientName + ". This is a demo feature."
        );

    });

});


/* =================================
   7. NOTIFICATIONS
================================= */

notification.addEventListener("click", function() {

    alert("You have 3 notifications.");

});


/* =================================
   8. SIGN OUT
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
   9. PAGE LOADED
================================= */

console.log(
    "MediGuard Prescriptions page loaded successfully!"
);