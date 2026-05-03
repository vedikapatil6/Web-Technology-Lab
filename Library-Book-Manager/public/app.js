const bookForm = document.getElementById("bookForm");
const message = document.getElementById("message");
const bookList = document.getElementById("bookList");
const refreshBtn = document.getElementById("refreshBtn");

async function fetchBooks() {
  try {
    const response = await fetch("/api/books");
    const books = await response.json();

    if (!Array.isArray(books) || books.length === 0) {
      bookList.innerHTML = "<p>No books available.</p>";
      return;
    }

    bookList.innerHTML = books
      .map(
        (book) => `
          <article class="book-item">
            <strong>${book.title}</strong><br />
            Author: ${book.author}<br />
            Year: ${book.year}<br />
            Book ID: ${book.book_id}
          </article>
        `
      )
      .join("");
  } catch (error) {
    bookList.innerHTML = "<p>Failed to load books.</p>";
  }
}

bookForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(bookForm);
  const payload = {
    title: formData.get("title"),
    author: formData.get("author"),
    year: formData.get("year"),
  };

  try {
    const response = await fetch("/api/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      message.textContent = result.message || "Could not add book.";
      return;
    }

    message.textContent = "Book added successfully.";
    bookForm.reset();
    fetchBooks();
  } catch (error) {
    message.textContent = "Server error while adding book.";
  }
});

refreshBtn.addEventListener("click", fetchBooks);

fetchBooks();
