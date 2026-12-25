/* =================================

   1. SELECT ELEMENTS

================================= */

const navLinks = document.querySelectorAll(".nav-link");

const followRequestBtn = document.querySelector(".follow-request-btn");

const recordButtons = document.querySelectorAll(".record-btn");

const reviewButtons = document.querySelectorAll(".review-btn");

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

   3. SEND FOLLOW REQUEST

================================= */

followRequestBtn.addEventListener("click", function() {

    alert(

        "Send follow request is a demo feature."

    );

});

/* =================================

   4. OPEN PATIENT RECORD

================================= */

recordButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const patientRow = button.closest(".patient-row");

        const patientName = patientRow.querySelector(

            ".patient-info h4"

        ).textContent;

        alert(

            "Opening patient record: " + patientName

        );

    });

});

/* =================================

   5. VIEW PATIENT REQUEST

================================= */

reviewButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const patientRow = button.closest(".patient-row");

        const patientName = patientRow.querySelector(

            ".patient-info h4"

        ).textContent;

        const confirmRequest = confirm(

            "Do you want to review " + patientName + "'s request?"

        );

        if (confirmRequest) {

            alert(

                "Request review is a demo feature."

            );

        }

    });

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

    "MediGuard My Patients page loaded successfully!"

);