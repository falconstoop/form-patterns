//
//

const step2Email = (
  form,
  saveStepData,
  navigateStep,
  currentStep,
  totalSteps,
) => {
  const div = document.createElement("div");
  div.className = "step-content";

  div.innerHTML = `
      <label for="email">Email</label>
      <input type="email" id="email">

      <div class="step-btns">
        <button type="button" class="btn-back btn">Back</button>
        <button type="submit" class="btn-next btn">Next</button>
      </div>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = div.querySelector("#email").value;
    saveStepData("email", email);
    navigateStep(currentStep + 1);
  });

  div
    .querySelector(".btn-back")
    .addEventListener("click", () => navigateStep(currentStep - 1));

  return div;
};

export default step2Email;
