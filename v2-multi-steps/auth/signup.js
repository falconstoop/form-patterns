//
const root = document.getElementById("root");
import step1FullName from "./steps/step1FullName.js";
import step2Email from "./steps/step2Email.js";
import step3Username from "./steps/step3Username.js";
import step4Password from "./steps/step4Password.js";
import step5Review from "./steps/step5Review.js";
import step6Success from "./steps/step6Success.js";

//

// Navigation State variable
let currentStep = 1;
// Data State variable
const signupData = {
  fullName: "",
  email: "",
  username: "",
  password: "",
  confirmPassword: "",
};

// ---progress bar---
const createProgressbar = () => {
  const div = document.createElement("div");
  div.className = "progress-container";

  div.innerHTML = `
        <div class="progress-bar--text">STEP ${currentStep} of 5</div>
        <div class="progress-bar">
          <div class="progress-bar--fill"></div>
        </div>
  `;

  const fill = div.querySelector(".progress-bar--fill");
  fill.style.width = `${(currentStep / 5) * 100}%`;

  return div;
};

const createSignup = () => {
  root.innerHTML = "";

  // Navigation callback
  const navigateStep = (step) => {
    currentStep = step;
    createSignup();
  };

  // Data callback
  const saveStepData = (key, value) => {
    signupData[key] = value;
  };

  const div = document.createElement("div");
  div.className = "form-container";

  const form = document.createElement("form");
  form.className = "form-content";

  if (currentStep === 1)
    form.append(step1FullName(form, saveStepData, navigateStep, 1, 5));
  else if (currentStep === 2)
    form.append(step2Email(form, saveStepData, navigateStep, 2, 5));
  else if (currentStep === 3)
    form.append(step3Username(form, saveStepData, navigateStep, 3, 5));
  else if (currentStep === 4)
    form.append(step4Password(form, saveStepData, navigateStep, 4, 5));
  else if (currentStep === 5)
    form.append(step5Review(form, signupData, navigateStep, 5, 5));

  if (currentStep === 6) {
    div.append(step6Success());

    // Reset step counter on Arrival to success step - sign up is complete, no return to previous steps
    currentStep = 1;
  } else {
    div.append(createProgressbar());
    div.append(form);
  }

  root.append(div);

  // Auto-focus first input after the step is in the DOM
  const firstInput = form.querySelector("input");
  if (firstInput) firstInput.focus();
};

export default createSignup;
