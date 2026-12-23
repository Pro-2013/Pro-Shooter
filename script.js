document.querySelectorAll("#year").forEach(element => {
    element.textContent = new Date().getFullYear();
});

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const status = document.getElementById("formStatus");
        const button = form.querySelector('button[type="submit"]');

        button.disabled = true;
        button.textContent = "Sending...";
        status.classList.remove("error");
        status.textContent = "Sending your enquiry...";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                status.textContent =
                    "Thank you! Your enquiry has been sent.";

                form.reset();
            } else {
                status.classList.add("error");
                status.textContent =
                    "Unable to send. Please try again.";
            }
        } catch (error) {
            status.classList.add("error");
            status.textContent =
                "Connection failed. Please try again.";
        } finally {
            button.disabled = false;
            button.textContent = "Send Enquiry ↗";
        }
    });
}