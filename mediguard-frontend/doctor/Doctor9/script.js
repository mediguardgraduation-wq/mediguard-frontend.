/* =================================
   1. SELECT ELEMENTS
================================= */

const navLinks = document.querySelectorAll(".nav-link");

const signOutBtn = document.querySelector(".sign-out");

const notification = document.querySelector(".notification");

const backBtn = document.querySelector(".back-btn");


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
   3. NOTIFICATIONS
================================= */

notification.addEventListener("click", function() {

    alert("You have 3 notifications.");

});


/* =================================
   4. BACK TO CHECKER
================================= */

backBtn.addEventListener("click", function() {

    alert("Returning to Interaction Checker.");

});


/* =================================
   5. SIGN OUT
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
   6. PAGE LOADED
================================= */

console.log(
    "MediGuard No Matching Rule page loaded successfully!"
);