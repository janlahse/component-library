// Dropdown Menu 1
const dropdownButton = document.querySelector(".dropdown-button");
const dropdownContent = document.querySelector(".dropdown-content");
const dropdownItems = Array.from(document.querySelectorAll(".dropdown-item"));

document.addEventListener("click", (event) => {
  if (event.target === dropdownButton) {
    dropdownContent.classList.toggle("dropdown-content-visible");
    dropdownButton.classList.toggle("dropdown-button-visible");
  } else if (!dropdownItems.includes(event.target)) {
    dropdownContent.classList.remove("dropdown-content-visible");
    dropdownButton.classList.remove("dropdown-button-visible");
  }
});

// Dropdown Menu 2
const dropdownButton2 = document.querySelector(".dropdown-button-2");
const dropdownContent2 = document.querySelector(".dropdown-content-2");
const dropdownItems2 = Array.from(
  document.querySelectorAll(".dropdown-item-2")
);

document.addEventListener("click", (event) => {
  if (event.target === dropdownButton2) {
    dropdownContent2.classList.toggle("dropdown-content-visible-2");
    dropdownButton2.classList.toggle("dropdown-button-visible-2");
  } else if (!dropdownItems2.includes(event.target)) {
    dropdownContent2.classList.remove("dropdown-content-visible-2");
    dropdownButton2.classList.remove("dropdown-button-visible-2");
  }
});
