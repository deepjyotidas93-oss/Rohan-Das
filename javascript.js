// JavaScript for Fitness Sports Centre Website

// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent the default form submission

    // Get input values
    const name = form.querySelector("input[placeholder='Enter your Name']").value.trim();
    const age = form.querySelector("input[placeholder='Enter your Age']").value.trim();
    const gender = form.querySelector("input[placeholder='Enter your Gender']").value.trim();
    const locality = form.querySelector("input[placeholder='Enter your Locality']").value.trim();

    // Validate inputs
    if (!name || !age || !gender || !locality) {
      alert("Please fill in all the fields before submitting.");
      return;
    }

    if (isNaN(age) || age <= 0) {
      alert("Please enter a valid age.");
      return;
    }

    // Confirmation message
    alert(
      `Thank you, ${name}! You have successfully registered for the Fitness Sports Centre.\n` +
      `Details:\nAge: ${age}\nGender: ${gender}\nLocality: ${locality}`
    );

    // Reset form after submission
    form.reset();
  });

  // Example button interactions
  const callBtn = document.querySelector(".btn:nth-of-type(1)");
  const emailBtn = document.querySelector(".btn:nth-of-type(2)");

  callBtn.addEventListener("click", function () {
    alert("Call us at: +91-9876543210");
  });

  emailBtn.addEventListener("click", function () {
    alert("Email us at: contact@fitnesssportscentre.com");
  });
});
