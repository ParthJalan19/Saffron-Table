/* Saffron Table - Reservation Form Logic & AJAX handler */

document.addEventListener('DOMContentLoaded', () => {
  initReservationForm();
});

function initReservationForm() {
  const form = document.getElementById('reservation-form');
  const dateInput = document.getElementById('res-date');
  const modal = document.getElementById('reservation-success-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  // 1. Block past dates in the calendar picker
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  // 2. Setup success modal close button
  if (modal && closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    // Close when clicking backdrop
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // 3. Form submission AJAX
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Form validation
      const name = document.getElementById('res-name').value.trim();
      const phone = document.getElementById('res-phone').value.trim();
      const email = document.getElementById('res-email').value.trim();
      const guests = document.getElementById('res-guests').value;
      const date = document.getElementById('res-date').value;
      const time = document.getElementById('res-time').value;
      const occasion = document.getElementById('res-occasion').value;
      const specialRequest = document.getElementById('res-requests').value.trim();

      if (!name || !phone || !email || !guests || !date || !time) {
        alert('Please fill out all required fields.');
        return;
      }

      // Basic email check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Basic phone check (allow numbers, dashes, spaces, and optionally +)
      const phoneRegex = /^[+]?[0-9\s-]{10,15}$/;
      if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
        alert('Please enter a valid phone number (minimum 10 digits).');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Processing...';
      submitBtn.disabled = true;

      try {
        const response = await fetch('/api/reservations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            phone,
            email,
            guests,
            date,
            time,
            occasion,
            specialRequest
          })
        });

        const data = await response.json();

        if (response.ok) {
          // Reset form fields
          form.reset();

          // Show booking details in success popup
          const detailsEl = document.getElementById('success-booking-details');
          if (detailsEl && data.data) {
            const booking = data.data;
            detailsEl.innerHTML = `
              <strong>Date:</strong> ${booking.date}<br>
              <strong>Time:</strong> ${booking.time}<br>
              <strong>Guests:</strong> ${booking.guests} Guests<br>
              <strong>Reservation ID:</strong> ${booking._id || 'ST-' + Math.floor(Math.random()*100000)}
            `;
          }

          // Trigger gold success modal
          if (modal) {
            modal.classList.add('active');
          } else {
            alert('Table reserved successfully!');
          }
        } else {
          alert(data.message || 'Failed to make reservation. Please check your inputs.');
        }
      } catch (err) {
        console.error('Reservation error:', err);
        alert('Could not establish connection to the server. Please try again.');
      } finally {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }
}
