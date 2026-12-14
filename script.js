
const dateInput = document.getElementById("date");
const bookingForm = document.getElementById("bookingForm");
const timeButtons = document.querySelectorAll(".time-btn");

let selectedTime = "";

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;
dateInput.value = localDate;

// Select appointment time
timeButtons.forEach(button => {
    button.addEventListener("click", () => {
        timeButtons.forEach(btn => btn.classList.remove("selected"));

        button.classList.add("selected");
        selectedTime = button.textContent;

        document.getElementById("slotError").textContent = "";
    });
});

// Select doctor from doctor card
function selectDoctor(doctorName) {
    document.getElementById("doctor").value = doctorName;
    document.getElementById("appointment").scrollIntoView({
        behavior: "smooth"
    });
}

// Booking form
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!selectedTime) {
        document.getElementById("slotError").textContent =
            "Please select an appointment time.";
        return;
    }

    const selectedDate = dateInput.value;

    if (selectedDate < localDate) {
        alert("Please select a valid appointment date.");
        return;
    }

    const name = document.getElementById("name").value;
    const doctor = document.getElementById("doctor").value;
    const department = document.getElementById("department").value;

    document.getElementById("confirmationText").innerHTML =
        `Thank you, <strong>${name}</strong>!<br><br>
        Your appointment request with <strong>${doctor}</strong>
        has been recorded.<br><br>
        <strong>Department:</strong> ${department}<br>
        <strong>Date:</strong> ${selectedDate}<br>
        <strong>Time:</strong> ${selectedTime}<br><br>
        This is a demo booking. No actual hospital appointment has been made.`;

    document.getElementById("successModal").classList.add("show");

    bookingForm.reset();

    selectedTime = "";
    timeButtons.forEach(btn => btn.classList.remove("selected"));

    dateInput.value = localDate;
});

function closeModal() {
    document.getElementById("successModal").classList.remove("show");
}
