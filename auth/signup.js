//
const root = document.getElementById("root");
import store from "../store.js";
//

const createSignup = (switchForm) => {
  const form = document.createElement("form");
  form.className = "form";

  form.innerHTML = `
    <h2 class="form-title">Sign Up Page</h2>
    <label>Full Name</label>
    <input type="text"/>
    <label>Email</label>
    <input type="email"/>
    <label>Password</label>
    <input type="password"/>
    <label>Confirm Password</label>
    <input type="password"/>
    <button class="btn">Join Now</button>
    <p>Already have an account? <button type="button" class="login-link">Log In</button></p>
  `;

  // ==========================================
  // Three methods explored in this project.
  // Method 3 (Shared State Object) is active.
  // ==========================================

  // Method 1: Callback
  // form.querySelector(".login-link").addEventListener("click", () => {
  //   switchForm("login");
  // });

  // Method 2: Custom Event
  // form.querySelector(".login-link").addEventListener("click", () => {
  //   document.dispatchEvent(
  //     new CustomEvent("switch-form", {
  //       detail: { formType: "login" },
  //     }),
  //   );
  // });

  // Method 3: Shared State Object (ACTIVE)
  form.querySelector(".login-link").addEventListener("click", () => {
    store.setState("login");
  });

  root.append(form);
};

export default createSignup;
