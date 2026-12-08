const form = document.getElementById("book-form");
const submitBtn = document.getElementById("submit");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const isbnInput = document.getElementById("isbn");
const bookList = document.getElementById("book-list");

function addBook(e) {
  if (e) e.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const isbn = isbnInput.value.trim();

  if (!title || !author || !isbn) {
    return;
  }

  const row = document.createElement("tr");

  const titleCell = document.createElement("td");
  titleCell.textContent = title;

  const authorCell = document.createElement("td");
  authorCell.textContent = author;

  const isbnCell = document.createElement("td");
  isbnCell.textContent = isbn;

  const deleteCell = document.createElement("td");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.className = "delete";
  deleteBtn.type = "button";

  deleteBtn.addEventListener("click", () => {
    row.remove();
  });

  deleteCell.appendChild(deleteBtn);

  row.appendChild(titleCell);
  row.appendChild(authorCell);
  row.appendChild(isbnCell);
  row.appendChild(deleteCell);

  bookList.appendChild(row);

  titleInput.value = "";
  authorInput.value = "";
  isbnInput.value = "";
}

form.addEventListener("submit", addBook);