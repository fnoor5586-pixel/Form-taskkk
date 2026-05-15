const form = document.getElementById("registrationForm");
const studentData = document.getElementById("studentData");
const successMessage = document.getElementById("successMessage");

// Array to store students
let students = [];

// Input Fields
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const phone = document.getElementById("phone");
const course = document.getElementById("course");
const message = document.getElementById("message");

// Error Fields
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError =
document.getElementById("confirmPasswordError");

const phoneError = document.getElementById("phoneError");
const genderError = document.getElementById("genderError");
const courseError = document.getElementById("courseError");
const hobbyError = document.getElementById("hobbyError");
const messageError = document.getElementById("messageError");

// ===========================
// REAL TIME VALIDATION
// ===========================

fullName.addEventListener("keyup", validateName);
email.addEventListener("keyup", validateEmail);
password.addEventListener("keyup", validatePassword);
confirmPassword.addEventListener(
  "keyup",
  validateConfirmPassword
);

phone.addEventListener("keyup", validatePhone);
course.addEventListener("change", validateCourse);
message.addEventListener("keyup", validateMessage);

// ===========================
// VALIDATION FUNCTIONS
// ===========================

function validateName(){

  if(fullName.value.trim() === ""){
    nameError.innerText = "Full name is required";
    return false;
  }

  nameError.innerText = "";
  return true;
}

function validateEmail(){

  const emailPattern =
  /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(email.value.trim() === ""){
    emailError.innerText = "Email is required";
    return false;
  }

  if(!email.value.match(emailPattern)){
    emailError.innerText = "Enter valid email";
    return false;
  }

  // Duplicate Email Check
  const duplicate = students.find(student =>
    student.email === email.value.trim()
  );

  if(duplicate){
    emailError.innerText =
    "Email already registered";

    return false;
  }

  emailError.innerText = "";
  return true;
}

function validatePassword(){

  // Password:
  // minimum 6 chars
  // one uppercase
  // one number

  const passwordPattern =
  /^(?=.*[A-Z])(?=.*[0-9]).{6,}$/;

  if(password.value === ""){
    passwordError.innerText =
    "Password is required";

    return false;
  }

  if(!password.value.match(passwordPattern)){
    passwordError.innerText =
    "Password must contain uppercase letter and number";

    return false;
  }

  passwordError.innerText = "";
  return true;
}

function validateConfirmPassword(){

  if(confirmPassword.value === ""){
    confirmPasswordError.innerText =
    "Confirm your password";

    return false;
  }

  if(confirmPassword.value !== password.value){
    confirmPasswordError.innerText =
    "Passwords do not match";

    return false;
  }

  confirmPasswordError.innerText = "";
  return true;
}

function validatePhone(){

  const phonePattern = /^[0-9]{11}$/;

  if(phone.value.trim() === ""){
    phoneError.innerText =
    "Phone number is required";

    return false;
  }

  if(!phone.value.match(phonePattern)){
    phoneError.innerText =
    "Phone number must be 11 digits";

    return false;
  }

  phoneError.innerText = "";
  return true;
}

function validateGender(){

  const gender =
  document.querySelector(
    'input[name="gender"]:checked'
  );

  if(!gender){
    genderError.innerText =
    "Please select gender";

    return false;
  }

  genderError.innerText = "";
  return true;
}

function validateCourse(){

  if(course.value === ""){
    courseError.innerText =
    "Please select course";

    return false;
  }

  courseError.innerText = "";
  return true;
}

function validateHobbies(){

  const hobbies =
  document.querySelectorAll(".hobby:checked");

  if(hobbies.length === 0){
    hobbyError.innerText =
    "Select at least one hobby";

    return false;
  }

  hobbyError.innerText = "";
  return true;
}

function validateMessage(){

  if(message.value.trim() === ""){
    messageError.innerText =
    "Message is required";

    return false;
  }

  if(message.value.trim().length < 10){
    messageError.innerText =
    "Message must contain at least 10 characters";

    return false;
  }

  messageError.innerText = "";
  return true;
}

// ===========================
// FORM SUBMISSION
// ===========================

form.addEventListener("submit", function(e){

  e.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmPasswordValid =
  validateConfirmPassword();

  const isPhoneValid = validatePhone();
  const isGenderValid = validateGender();
  const isCourseValid = validateCourse();
  const isHobbiesValid = validateHobbies();
  const isMessageValid = validateMessage();

  // Prevent submission
  if(
    !isNameValid ||
    !isEmailValid ||
    !isPasswordValid ||
    !isConfirmPasswordValid ||
    !isPhoneValid ||
    !isGenderValid ||
    !isCourseValid ||
    !isHobbiesValid ||
    !isMessageValid
  ){
    return;
  }

  // Gender
  const gender =
  document.querySelector(
    'input[name="gender"]:checked'
  ).value;

  // Hobbies
  const hobbyCheckboxes =
  document.querySelectorAll(".hobby:checked");

  const hobbies = [];

  hobbyCheckboxes.forEach(hobby => {
    hobbies.push(hobby.value);
  });

  // Student Object
  const student = {
    fullName: fullName.value.trim(),
    email: email.value.trim(),
    phone: phone.value.trim(),
    gender: gender,
    course: course.value,
    hobbies: hobbies,
    message: message.value.trim()
  };

  // Store in Array
  students.push(student);

  // Display Students
  displayStudents();

  // Success Message
  successMessage.innerText =
  "Registration Successful!";

  // Reset Form
  form.reset();

  // Remove Success Message after 3 sec
  setTimeout(() => {
    successMessage.innerText = "";
  }, 3000);
});

// ===========================
// DISPLAY DATA USING DOM
// ===========================

function displayStudents(){

  studentData.innerHTML = "";

  students.forEach((student, index) => {

    const card = document.createElement("div");

    card.classList.add("student-card");

    card.innerHTML = `
      <h3>Student ${index + 1}</h3>

      <p>
        <strong>Name:</strong>
        ${student.fullName}
      </p>

      <p>
        <strong>Email:</strong>
        ${student.email}
      </p>

      <p>
        <strong>Phone:</strong>
        ${student.phone}
      </p>

      <p>
        <strong>Gender:</strong>
        ${student.gender}
      </p>

      <p>
        <strong>Course:</strong>
        ${student.course}
      </p>

      <p>
        <strong>Hobbies:</strong>
        ${student.hobbies.join(", ")}
      </p>

      <p>
        <strong>About:</strong>
        ${student.message}
      </p>
    `;

    studentData.appendChild(card);
  });
}