// --- FILTERING FUNCTIONALITY ---
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const schemeCards = document.querySelectorAll(".scheme-card");

function filterSchemes() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  schemeCards.forEach(card => {
    const textMatch = card.innerText.toLowerCase().includes(searchTerm);
    const categoryMatch = selectedCategory === "all" || card.dataset.category.includes(selectedCategory);

    card.style.display = textMatch && categoryMatch ? "block" : "none";
  });
}

searchInput.addEventListener("input", filterSchemes);
categoryFilter.addEventListener("change", filterSchemes);

// --- BACK BUTTON FUNCTIONALITY ---
const backBtn = document.getElementById("backBtn");
backBtn.addEventListener("click", () => {
  window.location.href = "../ChatPage/chatpage.html";
});
