//
const root = document.getElementById("root");
//

const notFound = () => {
  root.innerHTML = "";

  const div = document.createElement("div");
  div.className = "notFound";

  div.innerHTML = `
  <h2>Page Not Found</h2>
  <a class="btn" href="#/home">Back Home</a>
  `;

  root.append(div);
};

export default notFound;
