//
import { switchForm } from "../auth.js";

//

const step6Success = () => {
  const div = document.createElement("div");
  div.className = "step-content step-review";

  div.innerHTML = `
      <h2 class="form-title">✅ Success!</h2>

      <p>Your Account has been created</p>
      <p>Thank you for sign up</p>

    <button type="button" class="login-link">Go to Login</button>
  `;

  div.querySelector(".login-link").addEventListener("click", () => {
    switchForm("login");
  });

  return div;
};

export default step6Success;
