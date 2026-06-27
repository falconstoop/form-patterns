//
const root = document.getElementById("root");
import { switchForm } from "./auth.js";
//

const createLogin = () => {
  const div = document.createElement("div");
  div.className = "form-container";

  div.innerHTML = `
    <form class="form-content">
      <h2 class="form-title">Login</h2>
      <label>Email</label>
      <input type="email">
      <label>Password</label>
      <input type="password">
      <button class="btn">Log In</button>
      <p>
      Dont have an Account? 
      <button type="button" class="signup-link">Sign Up</button>
      </p>
    </form>
  `;

  div.querySelector(".signup-link").addEventListener("click", () => {
    switchForm("signup");
  });

  root.append(div);
};

export default createLogin;
