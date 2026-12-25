// show / hide password
document
  .querySelectorAll(".eye")
  .forEach((btn) => {
    btn.addEventListener("click", () => {
      const input =
        btn.previousElementSibling;
      const hidden =
        input.type === "password";
      input.type =
        hidden ? "text" : "password";
      btn.firstElementChild.className =
        hidden
          ? "bi bi-eye-slash"
          : "bi bi-eye";
    });
  });

// validation + go to next page
document
  .querySelectorAll("form")
  .forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const pass =
        form.querySelector("#password");
      const again =
        form.querySelector("#confirm");
      if (pass && again) {
        again.setCustomValidity(
          pass.value === again.value
            ? ""
            : "Passwords do not match"
        );
      }
      if (!form.reportValidity()) return;
      location.href = form.dataset.next;
    });
    form.addEventListener("input", () => {
      form
        .querySelector("#confirm")
        ?.setCustomValidity("");
    });
  });
