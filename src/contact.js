export default function loadContact() {
  const content = document.getElementById("content");

  const container = document.createElement("div");
  container.classList.add("contact-container");

  // Title
  const heading = document.createElement("h2");
  heading.textContent = "Contact Us";
  container.appendChild(heading);

  // Subtitle
  const subtitle = document.createElement("p");
  subtitle.textContent =
    "We’d love to hear from you! Fill the form or reach us directly.";
  subtitle.classList.add("contact-subtitle");
  container.appendChild(subtitle);

  const contactWrapper = document.createElement("div");
  contactWrapper.classList.add("contact-wrapper");

  // Left: Contact Form
  const form = document.createElement("form");
  form.classList.add("contact-form");

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Your Name";
  nameInput.required = true;

  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.placeholder = "Your Email";
  emailInput.required = true;

  const messageBox = document.createElement("textarea");
  messageBox.placeholder = "Your Message";
  messageBox.required = true;

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Send Message";

  form.appendChild(nameInput);
  form.appendChild(emailInput);
  form.appendChild(messageBox);
  form.appendChild(submitBtn);

  // Prevent real submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Message sent! (Demo only)");
    form.reset();
  });

  // Right: Contact Info
  const info = document.createElement("div");
  info.classList.add("contact-info");

  info.innerHTML = `
    <h3>Our Location</h3>
    <p>🍴 Vallithode Street, kannur, Kerala, India</p>
    <p>📞 +91 98765 43210</p>
    <p>✉️ vallithode@restaurant.com</p>

    <h3>Follow Us</h3>
    <div class="socials">
      <a href="#">🌐 Facebook</a>
      <a href="#">📸 Instagram</a>
      <a href="#">🐦 Twitter</a>
    </div>

<iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3935.289304953966!2d75.7681608!3d11.9419604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba438c83314b5cd%3A0x6e6c1b5c78c57a5e!2sVallithode%2C%20Kerala%20670571!5e0!3m2!1sen!2sin!4v1693501111111!5m2!1sen!2sin"
      width="100%" height="350" style="border:0;" 
      allowfullscreen="" loading="lazy" 
      referrerpolicy="no-referrer-when-downgrade">
    </iframe>
  `;

  contactWrapper.appendChild(form);
  contactWrapper.appendChild(info);

  container.appendChild(contactWrapper);
  content.appendChild(container);
}
