// fetch("../Header")
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error("Header file not found");
//     }
//     return response.text();
//   })
//    .then((data) => {

//     document.getElementById("header").innerHTML = data;

//   })
//   .catch((error) => console.error(error));

// fetch("../Container")
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error("Container file not found");
//     }
//     return response.text();
//   })
//   .then((data) => {
//     document.getElementById("container").innerHTML = data;
//   })
//   .catch((error) => console.error(error));

// fetch("../Footer")
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error("Footer file not found");
//     }
//     return response.text();
//   })
//   .then((data) => {
//     document.getElementById("footer").innerHTML = data;
//   })
//   .catch((error) => console.error(error));
function getSiteBase() {
  const { hostname, pathname } = window.location;
  if (hostname.endsWith("github.io")) {
    const repo = pathname.split("/").filter(Boolean)[0];
    return repo ? `/${repo}/` : "/";
  }
  return "/";
}

function loadPart(relativePath, targetId, { rewriteLinks = false } = {}) {
  const target = document.getElementById(targetId);
  if (!target) return Promise.resolve();

  const base = getSiteBase();
  const cleanPath = relativePath.replace(/^\/+/, "");

  return fetch(`${base}${cleanPath}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`${targetId} file not found (${response.status})`);
      }
      return response.text();
    })
    .then((data) => {
      target.innerHTML = data;

      if (rewriteLinks) {
        target.querySelectorAll("[data-nav]").forEach((link) => {
          const navTarget = (link.getAttribute("data-nav") || "").replace(/^\/+/, "");
          link.setAttribute("href", `${base}${navTarget}`);
        });
      }
    })
    .catch((error) => console.error(error));
}

// Load shared sections
// loadPart("Header", "header", { rewriteLinks: true });
//   loadPart(headerPath, "header", {
//     rewriteLinks: headerPath === "Header/index.html",
//   });
// loadPart("Container", "container");
// loadPart("Footer", "footer");

document.addEventListener("DOMContentLoaded", () => {
  const headerEl = document.getElementById("header");
  const headerPath = headerEl?.dataset.header || "Header/index.html";

  loadPart(headerPath, "header", {
    rewriteLinks: headerPath === "Header/index.html",
  });
  loadPart("Container/index.html", "container");
  loadPart("Footer/index.html", "footer");
});

