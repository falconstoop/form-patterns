//
import createLogin from "./login.js";
import createSignup from "./signup.js";
import store from "../store.js";
const root = document.getElementById("root");
//

// ==========================================
// Three methods explored in this project.
// Method 3 (Shared State Object) is active.
// Methods 1 & 2 are preserved below for reference.
// ==========================================

// ═══════════════════════════════════════════
// METHOD 1: Callback (Props Drilling in React)
// ═══════════════════════════════════════════
//
// let formType = "login";
//
// const switchForm = (type) => {
//   formType = type;
//   auth();
// };
//
// const auth = () => {
//   root.innerHTML = "";
//   if (formType === "login") createLogin(switchForm);
//   else if (formType === "signup") createSignup(switchForm);
// };
//

// ═══════════════════════════════════════════
// METHOD 2: Custom Events
// ═══════════════════════════════════════════
//
// let formType = "login";
//
// document.addEventListener("switch-form", (e) => {
//   formType = e.detail.formType;
//   auth();
// });
//
// const auth = () => {
//   root.innerHTML = "";
//   if (formType === "login") createLogin();
//   else if (formType === "signup") createSignup();
// };
//

// ═══════════════════════════════════════════
// METHOD 3: Shared State Object (ACTIVE)
// ═══════════════════════════════════════════

const auth = () => {
  root.innerHTML = "";

  if (store.state.formType === "login") createLogin();
  else if (store.state.formType === "signup") createSignup();
};

store.subscribe(auth);

export default auth;
