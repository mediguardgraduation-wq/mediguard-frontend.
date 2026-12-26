/* =================================
   1. SELECT ELEMENTS
================================= */

const navLinks = document.querySelectorAll(".nav-link");

const signOutBtn = document.querySelector(".sign-out");

const notification = document.querySelector(".notification");

const requestsList = document.getElementById("requestsList");

const waitingCount = document.getElementById("waitingCount");

const approvedCount = document.getElementById("approvedCount");

const declinedCount = document.getElementById("declinedCount");

const emptyMessage = document.getElementById("emptyMessage");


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
   3. APPROVE REQUEST
================================= */

const approveButtons = document.querySelectorAll(".approve-btn");

approveButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const requestRow = button.closest(".request-row");

        const patientName = requestRow.dataset.patient;

        const confirmApproval = confirm(
            "Do you want to approve " + patientName + "'s request?"
        );

        if (confirmApproval) {

            let approved = Number(approvedCount.textContent);

            let waiting = Number(waitingCount.textContent);

            approvedCount.textContent = approved + 1;

            waitingCount.textContent = waiting - 1;

            requestRow.remove();

            updateEmptyMessage();

            alert(
                patientName + "'s request has been approved successfully."
            );

        }

    });

});


/* =================================
   4. DECLINE REQUEST
================================= */

const declineButtons = document.querySelectorAll(".decline-btn");

declineButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const requestRow = button.closest(".request-row");

        const patientName = requestRow.dataset.patient;

        const confirmDecline = confirm(
            "Do you want to decline " + patientName + "'s request?"
        );

        if (confirmDecline) {

            let declined = Number(declinedCount.textContent);

            let waiting = Number(waitingCount.textContent);

            declinedCount.textContent = declined + 1;

            waitingCount.textContent = waiting - 1;

            requestRow.remove();

            updateEmptyMessage();

            alert(
                patientName + "'s request has been declined."
            );

        }

    });

});


/* =================================
   5. UPDATE EMPTY MESSAGE
================================= */

function updateEmptyMessage() {

    if (requestsList.children.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

}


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
    "MediGuard Follow Requests loaded successfully!"
);