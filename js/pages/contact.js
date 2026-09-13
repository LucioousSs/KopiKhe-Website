// ===========================
// CONTACT PAGE JS
// ===========================

const contactForm = document.getElementById("contactForm");

// Sanitize input — escape HTML entities
function sanitize(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Strip HTML tags
function stripTags(str) {
  return str.replace(/<[^>]*>/g, "");
}

// Validate email format
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Sanitize all form inputs
function sanitizeInput(value) {
  let clean = value.trim();
  clean = stripTags(clean);
  clean = sanitize(clean);
  return clean;
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = sanitizeInput(document.getElementById("name").value);
    const email = sanitizeInput(document.getElementById("email").value);
    const subject = sanitizeInput(document.getElementById("subject").value);
    const message = sanitizeInput(document.getElementById("message").value);

    // Validation
    if (!name || name.length < 2) {
      window.showToast("Nama harus minimal 2 karakter");
      return;
    }

    if (!isValidEmail(email)) {
      window.showToast("Format email tidak valid");
      return;
    }

    if (!subject || subject.length < 3) {
      window.showToast("Subjek harus minimal 3 karakter");
      return;
    }

    if (!message || message.length < 10) {
      window.showToast("Pesan harus minimal 10 karakter");
      return;
    }

    if (message.length > 1000) {
      window.showToast("Pesan maksimal 1000 karakter");
      return;
    }

    // Format WhatsApp message
    let waMessage = `Halo KopiKhe! Saya ingin menghubungi Anda:\n\n`;
    waMessage += `Nama: ${name}\n`;
    waMessage += `Email: ${email}\n`;
    waMessage += `Subjek: ${subject}\n\n`;
    waMessage += `Pesan:\n${message}`;

    const encoded = encodeURIComponent(waMessage);
    window.open(`https://wa.me/6289767676969?text=${encoded}`, "_blank", "noopener,noreferrer");

    // Reset form
    contactForm.reset();
    window.showToast("Pesan berhasil dikirim ke WhatsApp!");
  });
}
