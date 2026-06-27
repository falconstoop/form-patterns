//
import { switchForm } from "../auth.js";
//

const step1FullName = (
  form,
  saveStepData,
  navigateStep,
  currentStep,
  totalSteps,
) => {
  const div = document.createElement("div");
  div.className = "step-content";

  div.innerHTML = `
      <label for="fullName">Full Name</label>
      <input type="text" id="fullName">

      <div class="step-btns">
        <button type="submit" class="btn-next btn">Next</button>
      </div>

      <p>
      Already have an Account? 
      <button type="button" class="login-link">Log in</button>
      </p>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = div.querySelector("#fullName").value;
    saveStepData("fullName", fullName);
    navigateStep(currentStep + 1);
  });

  div
    .querySelector(".login-link")
    .addEventListener("click", () => switchForm("login"));

  return div;
};

export default step1FullName;
