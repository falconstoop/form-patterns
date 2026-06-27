//
//

const step4Password = (
  form,
  saveStepData,
  navigateStep,
  currentStep,
  totalSteps,
) => {
  const div = document.createElement("div");
  div.className = "step-content";

  div.innerHTML = `
      <label for="password">Password</label>
      <input type="password" id="password">
      <label for="confirmPassword">Confirm Password</label>
      <input type="password" id="confirm-password">

      <div class="step-btns">
        <button type="button" class="btn-back btn">Back</button>
        <button type="submit" class="btn-next btn">Next</button>
      </div>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const password = div.querySelector("#password").value;
    const confirmPassword = div.querySelector("#confirm-password").value;

    saveStepData("password", password);
    saveStepData("confirmPassword", confirmPassword);
    navigateStep(currentStep + 1);
  });

  div
    .querySelector(".btn-back")
    .addEventListener("click", () => navigateStep(currentStep - 1));

  return div;
};

export default step4Password;
