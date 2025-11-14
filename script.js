const dropdownButton = document.getElementById("dropdown-button");
const dropdownContent = document.getElementById("dropdown-content");

dropdownButton.addEventListener("click", () =>
  dropdownContent.classList.toggle("dropdown-content-visible")
);

const dropdownButton2 = document.getElementById("dropdown-button-2");
const dropdownContent2 = document.getElementById("dropdown-content-2");

dropdownButton2.addEventListener("click", () =>
  dropdownContent2.classList.toggle("dropdown-content-visible-2")
);
