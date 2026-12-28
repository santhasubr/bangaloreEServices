fetch("../Header")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Header file not found");
    }
    return response.text();
  })
  .then((data) => {
    const headerEl = document.getElementById("header");
    headerEl.innerHTML = data;

    const toggler = headerEl.querySelector(".navbar-toggler");
    const target = toggler?.getAttribute("data-target");
    const menu = target ? document.querySelector(target) : null;

    if (toggler && menu) {
      toggler.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("show");
        toggler.setAttribute("aria-expanded", String(isOpen));
      });
    }
  })
  .catch((error) => console.error(error));

fetch("../Container")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Container file not found");
    }
    return response.text();
  })
  .then((data) => {
    document.getElementById("container").innerHTML = data;
  })
  .catch((error) => console.error(error));

fetch("../Footer")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Footer file not found");
    }
    return response.text();
  })
  .then((data) => {
    document.getElementById("footer").innerHTML = data;
  })
  .catch((error) => console.error(error));
