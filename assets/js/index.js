// Get section elements
const launches = document.getElementById("launches");
const todayInSpace = document.getElementById("today-in-space");
const planets = document.getElementById("planets");

// All nav links with data-section attribute
const navLinks = document.querySelectorAll("[data-section]");

// Function to hide all sections
function hideAllSections() {
  launches.classList.add("hidden");
  todayInSpace.classList.add("hidden");
  planets.classList.add("hidden");
}

// Add click event to each nav link
navLinks.forEach((btn) => {
  btn.addEventListener("click", function (event) {
    event.preventDefault(); // Prevent page reload

    // Hide all sections first
    hideAllSections();

    // Get the section ID from data-section attribute
    const sectionId = btn.getAttribute("data-section");
    const sectionToShow = document.getElementById(sectionId);

    // Show the selected section
    if (sectionToShow) {
      sectionToShow.classList.remove("hidden");
      
    }
  });
});
