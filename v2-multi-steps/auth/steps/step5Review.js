//

//

const step5Review = (
  form,
  signupData,
  navigateStep,
  currentStep,
  totalSteps,
) => {
  const div = document.createElement("div");
  div.className = "step-content step-review";

  const { fullName, email, username, password } = signupData;

  div.innerHTML = `
      <h3>Please Review your details before submitting...</h3>

      <p>Full Name: ${fullName} </p>
      <p>Email: ${email}</p>
      <p>Username: ${username}</p>
      <p>Password: ${"•".repeat(password.length)}</p>
      <br>
      <p>If everything looks correct, click Submit</p>
      <p>If you need to make changes, click Back</p>

      <label class="terms-label">
        <input type="checkbox" id="acceptTerms">
        <span>Accept Terms of Service</span>
      </label>



      <div class="step-btns">
        <button type="button" class="btn-back btn">Back</button>
        <button type="submit" class="btn-submit btn">Submit</button>
      </div>
  `;

  const termsCheckbox = div.querySelector("#acceptTerms");
  const submitBtn = div.querySelector(".btn-submit");

  // Disable Submit Initially
  submitBtn.disabled = true;
  submitBtn.style.backgroundColor = "#aaa";
  submitBtn.style.cursor = "not-allowed";

  termsCheckbox.addEventListener("change", () => {
    if (termsCheckbox.checked) {
      submitBtn.disabled = false;
      submitBtn.style.backgroundColor = "#0f766e";
      submitBtn.style.cursor = "";
    } else {
      submitBtn.disabled = true;
      submitBtn.style.backgroundColor = "#aaa";
      submitBtn.style.cursor = "not-allowed";
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!termsCheckbox.checked) return;
    else navigateStep(currentStep + 1);
  });

  div
    .querySelector(".btn-back")
    .addEventListener("click", () => navigateStep(currentStep - 1));

  return div;
};

export default step5Review;
