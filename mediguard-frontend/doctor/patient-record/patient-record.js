/* =================================
   1. SELECT ELEMENTS
================================= */

const navLinks = document.querySelectorAll(".nav-link");

const newPrescriptionBtn = document.querySelector(
    ".new-prescription-btn"
);

const medicineReviewBtn = document.querySelector(
    ".medicine-review-btn"
);

const activityOpenBtn = document.querySelector(
    ".activity-open-btn"
);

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
   4. MEDICATION REVIEW
================================= */

medicineReviewBtn.addEventListener("click", function() {

    const confirmReview = confirm(
        "Do you want to review Medicine D?"
    );

    if (confirmReview) {

        alert(
            "Medication review is a demo feature. " +
            "Please check the interaction with clinical review."
        );

    }

});


/* =================================
   5. RECENT ACTIVITY OPEN
================================= */

activityOpenBtn.addEventListener("click", function() {

    alert(
        "Opening follow request is a demo feature."
    );

});


/* =================================
   6. NOTIFICATIONS
================================= */

notification.addEventListener("click", function() {

    alert("You have 3 notifications.");

});


/* =================================
   7. SIGN OUT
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
   8. PAGE LOADED
================================= */

console.log(
    "MediGuard Patient Record loaded successfully!"
);