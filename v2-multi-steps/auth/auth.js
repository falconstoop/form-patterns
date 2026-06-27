//
const root = document.getElementById("root");
import createLogin from "./login.js";
import createSignup from "./signup.js";
//

let formType = "login";

const auth = () => {
  root.innerHTML = "";

  if (formType === "login") createLogin();
  else if (formType === "signup") createSignup();
};

// Exported for direct use in child components (step1FullName, login)
// Avoids prop drilling through intermediate modules
export const switchForm = (type) => {
  formType = type;
  auth();
};

export default auth;
