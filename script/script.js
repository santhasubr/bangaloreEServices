fetch("../Header")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Header file not found");
    }
    return response.text();
  })
   .then((data) => {

    document.getElementById("header").innerHTML = data;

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
