//
import auth from "./auth/auth.js";
import notFound from "./notFound.js";
//

// Redirect empty or root hash to default route on first load
if (window.location.hash === "" || window.location.hash === "#/") {
  window.location.hash = "#/home";
}

const router = () => {
  const currentRoute = window.location.hash;

  if (
    currentRoute === "" ||
    currentRoute === "#/" ||
    currentRoute === "#/home"
  ) {
    auth();
  }
  // Not Found
  else {
    notFound();
  }
};

export default router;
