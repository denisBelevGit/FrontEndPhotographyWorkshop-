window.addEventListener('load', solve);

function solve() {
  const registerBtn = document.getElementById('register-btn');

  const seatsInput = document.getElementById('attendee-count');
  const sessionInput = document.getElementById('session-slot');
  const nameInput = document.getElementById('participant-name');
  const emailInput = document.getElementById('participant-email');
  const phoneInput = document.getElementById('participant-phone');

  const previewContainer = document.getElementById('registration-preview');
  const confirmationContainer = document.getElementById('registration-confirmation');

  const previewSeats = document.getElementById('preview-attendee-count');
  const previewSession = document.getElementById('preview-session-slot');
  const previewName = document.getElementById('preview-participant-name');
  const previewEmail = document.getElementById('preview-participant-email');
  const previewPhone = document.getElementById('preview-participant-phone');

  const editBtn = document.getElementById('edit-registration-btn');
  const confirmBtn = document.getElementById('confirm-registration-btn');
  const addAnotherBtn = document.getElementById('add-another-btn');

  let savedData = null;

  registerBtn.addEventListener('click', () => {
    if (
      seatsInput.value === '' ||
      sessionInput.value === '' ||
      nameInput.value === '' ||
      emailInput.value === '' ||
      phoneInput.value === ''
    ) {
      return;
    }

    savedData = {
      seats: seatsInput.value,
      session: sessionInput.value,
      name: nameInput.value,
      email: emailInput.value,
      phone: phoneInput.value
    };

    previewSeats.textContent = savedData.seats;
    previewSession.textContent = savedData.session;
    previewName.textContent = savedData.name;
    previewEmail.textContent = savedData.email;
    previewPhone.textContent = savedData.phone;

    previewContainer.style.display = 'block';
    registerBtn.disabled = true;

    seatsInput.value = '';
    sessionInput.value = '';
    nameInput.value = '';
    emailInput.value = '';
    phoneInput.value = '';
  });

  editBtn.addEventListener('click', () => {
    seatsInput.value = savedData.seats;
    sessionInput.value = savedData.session;
    nameInput.value = savedData.name;
    emailInput.value = savedData.email;
    phoneInput.value = savedData.phone;

    previewContainer.style.display = 'none';
    registerBtn.disabled = false;
  });

  confirmBtn.addEventListener('click', () => {
    previewContainer.style.display = 'none';
    confirmationContainer.style.display = 'block';
  });

  addAnotherBtn.addEventListener('click', () => {
    confirmationContainer.style.display = 'none';
    registerBtn.disabled = false;
  });
}
