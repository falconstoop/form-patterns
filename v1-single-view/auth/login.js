//
const root = document.getElementById("root");
import store from "../store.js";
//

const createLogin = (switchForm) => {
  const form = document.createElement("form");
  form.className = "form";

  form.innerHTML = `
    <h2 class="form-title">Login Page</h2>
    <label>Email</label>
    <input type="email"/>
    <label>Password</label>
    <input type="password"/>
    <button class="btn">Log In</button>
    <p>Don't have an account? <button type="button" class="signup-link">Register</button></p>
  `;

  // ==========================================
  // Three methods explored in this project.
  // Method 3 (Shared State Object) is active.
  // ==========================================

  // Method 1: Callback
  // form.querySelector(".signup-link").addEventListener("click", () => {
  //   switchForm("signup");
  // });

  // Method 2: Custom Event
  // form.querySelector(".signup-link").addEventListener("click", () => {
  //   document.dispatchEvent(
  //     new CustomEvent("switch-form", {
  //       detail: { formType: "signup" },
  //     }),
  //   );
  // });

  // Method 3: Shared State Object (ACTIVE)
  form.querySelector(".signup-link").addEventListener("click", () => {
    store.setState("signup");
  });

  root.append(form);
};

export default createLogin;
