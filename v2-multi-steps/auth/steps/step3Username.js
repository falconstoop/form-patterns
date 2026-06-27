//
//

const step3Username = (
  form,
  saveStepData,
  navigateStep,
  currentStep,
  totalSteps,
) => {
  const div = document.createElement("div");
  div.className = "step-content";

  div.innerHTML = `
      <label for="username">User Name</label>
      <input type="text" id="username">

      <div class="step-btns">
        <button type="button" class="btn-back btn">Back</button>
        <button type="submit" class="btn-next btn">Next</button>
      </div>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = div.querySelector("#username").value;
    saveStepData("username", username);
    navigateStep(currentStep + 1);
  });

  div
    .querySelector(".btn-back")
    .addEventListener("click", () => navigateStep(currentStep - 1));

  return div;
};

export default step3Username;
