 const toggleBtn = document.querySelector('[data-collapse-toggle="navbar-sticky"]');
  const menu = document.querySelector('nav div.hidden.md\\:flex');

  toggleBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  document.addEventListener("DOMContentLoaded", function () {
  const bookBtn = document.querySelector(".bg-blue-500"); // Your Book Now button
  const dateInput = document.querySelector('input[type="date"]'); // Appointment date input

  bookBtn.addEventListener("click", function (e) {
    e.preventDefault(); // Prevent form submission if inside form

    const appointmentDate = dateInput.value;

    if (!appointmentDate) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please select an appointment date!",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Appointment Booked!",
      html: `Your appointment date is: <strong>${appointmentDate}</strong>`,
      confirmButtonText: "OK",
    });
});
});