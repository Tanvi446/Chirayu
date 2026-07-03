
  const langBtn = document.getElementById("langBtn");
  const langMenu = document.getElementById("langMenu");

  langBtn.addEventListener("click", () => {
    langMenu.classList.toggle("show");
  });

  // Close dropdown if user clicks outside
  window.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) {
      langMenu.classList.remove("show");
    }
  });

// --- NAVIGATION TO NGO PAGE ---
const ngoBtn = document.getElementById('ngoBtn');

if (ngoBtn) {
  ngoBtn.addEventListener('click', () => {
    // Navigate to NGO page (relative path from ChatPage to ngo folder)
    window.location.href = "../ngo/ngo.html";
    console.log("learning phase")
  });
}

// --- NAVIGATION TO SCHEMES PAGE ---
// Get reference to the Schemes button
const schemesBtn = document.getElementById("schemesBtn");

// Add click event listener if button exists
if (schemesBtn) {
  schemesBtn.addEventListener("click", () => {
    // Navigate to the schemes page
    window.location.href = "../schemes/schemes.html";
    console.log("right before intv now merge conflict")
  });
}

