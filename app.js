window.addEventListener('load', solve);

function solve() {
    const registerBtn = document.getElementById('register-btn');

    const seatsInput = document.getElementById('seats');
    const timeSlotInput = document.getElementById('time-slot');
    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone-number');

    const previewContainer = document.getElementById('preview-container');
    const confirmationContainer = document.getElementById('registration-confirmation');

    const previewSeats = document.getElementById('preview-seats');
    const previewTimeSlot = document.getElementById('preview-time-slot');
    const previewName = document.getElementById('preview-name');
    const previewEmail = document.getElementById('preview-email');
    const previewPhone = document.getElementById('preview-phone');

    const editBtn = document.getElementById('edit-btn');
    const confirmBtn = document.getElementById('confirm-btn');
    const registerAnotherBtn = document.getElementById('register-another-btn');

    let savedData = null;

    registerBtn.addEventListener('click', () => {
        if (
            seatsInput.value === '' ||
            timeSlotInput.value === '' ||
            fullNameInput.value === '' ||
            emailInput.value === '' ||
            phoneInput.value === ''
        ) {
            return;
        }

        savedData = {
            seats: seatsInput.value,
            timeSlot: timeSlotInput.value,
            name: fullNameInput.value,
            email: emailInput.value,
            phone: phoneInput.value
        };

        previewSeats.textContent = savedData.seats;
        previewTimeSlot.textContent = savedData.timeSlot;
        previewName.textContent = savedData.name;
        previewEmail.textContent = savedData.email;
        previewPhone.textContent = savedData.phone;

        previewContainer.style.display = 'block';
        registerBtn.disabled = true;

        seatsInput.value = '';
        timeSlotInput.value = '';
        fullNameInput.value = '';
        emailInput.value = '';
        phoneInput.value = '';
    });

    editBtn.addEventListener('click', () => {
        seatsInput.value = savedData.seats;
        timeSlotInput.value = savedData.timeSlot;
        fullNameInput.value = savedData.name;
        emailInput.value = savedData.email;
        phoneInput.value = savedData.phone;

        previewContainer.style.display = 'none';
        registerBtn.disabled = false;
    });

    confirmBtn.addEventListener('click', () => {
        previewContainer.style.display = 'none';
        confirmationContainer.style.display = 'block';
    });

    registerAnotherBtn.addEventListener('click', () => {
        confirmationContainer.style.display = 'none';
        registerBtn.disabled = false;
    });
}
