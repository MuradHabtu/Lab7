const form = document.getElementById("searchForm");
const input = document.getElementById("bookInput");
const loadingMessage = document.getElementById("loadingMessage");
const resultsTable = document.getElementById("resultsTable");
const resultsBody = document.getElementById("resultsBody");

form.addEventListener("submit", searchBooks);

async function searchBooks(event) {
  event.preventDefault();

  const bookName = input.value.trim();

  if (bookName === "") {
    return;
  }

  // Before search → clear + hide table, show loading
  resultsBody.innerHTML = "";
  resultsTable.style.display = "none";
  loadingMessage.style.display = "block";

  try {
    const formattedName = bookName.split(" ").join("+");

    const response = await fetch(
      `https://openlibrary.org/search.json?title=${formattedName}&limit=20`,
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    // After fetch → hide loading
    loadingMessage.style.display = "none";

    if (!data.docs || data.docs.length === 0) {
      resultsBody.innerHTML = "<tr><td colspan='2'>No results found</td></tr>";
      resultsTable.style.display = "table";
      return;
    }

    data.docs.forEach((book) => {
      const row = document.createElement("tr");

      const titleCell = document.createElement("td");
      titleCell.textContent = book.title ? book.title : "N/A";

      const authorCell = document.createElement("td");
      authorCell.textContent = book.author_name
        ? book.author_name.join(", ")
        : "Unknown";

      row.appendChild(titleCell);
      row.appendChild(authorCell);

      resultsBody.appendChild(row);
    });

    // Show results
    resultsTable.style.display = "table";
  } catch (error) {
    console.error(error);
    loadingMessage.style.display = "none";
    resultsBody.innerHTML = "<tr><td colspan='2'>Error loading data</td></tr>";
    resultsTable.style.display = "table";
  }
}
