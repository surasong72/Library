// Book constructor
function Book(id, title, author, pages, readStatus) {
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.readStatus = readStatus; // "Read" or "Not read yet"
}

Book.prototype.toggleRead = function() {
  if (this.readStatus === "Read") {
    this.readStatus = "Not read yet";
  } else {
    this.readStatus = "Read";
  }
};

// Library array
const myLibrary = [];

// The main container in HTML
const app = document.getElementById("app");

// Create the form elements via JS
function createForm() {
  const form = document.createElement("form");
  form.id = "bookForm";

  // Title
  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.id = "titleInput";
  titleInput.placeholder = "Title";
  titleInput.required = true;
  form.appendChild(titleInput);

  // Author
  const authorInput = document.createElement("input");
  authorInput.type = "text";
  authorInput.id = "authorInput";
  authorInput.placeholder = "Author";
  authorInput.required = true;
  form.appendChild(authorInput);

  // Pages
  const pagesInput = document.createElement("input");
  pagesInput.type = "number";
  pagesInput.id = "pagesInput";
  pagesInput.placeholder = "Pages";
  pagesInput.required = true;
  form.appendChild(pagesInput);

  // Read status radio buttons
  const readDiv = document.createElement("div");

  const readYes = document.createElement("input");
  readYes.type = "radio";
  readYes.id = "readYes";
  readYes.name = "readStatus";
  readYes.value = "Read";
  readYes.required = true;
  readDiv.appendChild(readYes);

  const labelYes = document.createElement("label");
  labelYes.htmlFor = "readYes";
  labelYes.textContent = "Read";
  readDiv.appendChild(labelYes);

  const readNo = document.createElement("input");
  readNo.type = "radio";
  readNo.id = "readNo";
  readNo.name = "readStatus";
  readNo.value = "Not read yet";
  readDiv.appendChild(readNo);

  const labelNo = document.createElement("label");
  labelNo.htmlFor = "readNo";
  labelNo.textContent = "Not read";
  readDiv.appendChild(labelNo);

  form.appendChild(readDiv);

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Add Book";
  form.appendChild(submitBtn);

  // Event listener for submit
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    addBookToLibrary();
    form.reset();  // clear form after submit
    renderLibrary();
  });

  return form;
}

// Function to add a book using form values
function addBookToLibrary() {
  const title = document.getElementById("titleInput").value;
  const author = document.getElementById("authorInput").value;
  const pages = document.getElementById("pagesInput").value;
  const readStatusInput = document.querySelector('input[name="readStatus"]:checked');
  const readStatus = readStatusInput ? readStatusInput.value : "Not read yet";
  
  const book = new Book(crypto.randomUUID(), title, author, pages, readStatus);
  myLibrary.push(book);
}

// Function to render the library
function renderLibrary() {
  // Remove old display if exists
  const existingDisplay = document.getElementById("libraryDisplay");
  if (existingDisplay) {
    existingDisplay.remove();
  }

  const displayDiv = document.createElement("div");
  displayDiv.id = "libraryDisplay";

  myLibrary.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    // Using a data attribute for id, to help with identification for removal/toggle
    card.dataset.bookId = book.id;

    const titleEl = document.createElement("h3");
    titleEl.textContent = book.title;
    card.appendChild(titleEl);

    const authorEl = document.createElement("p");
    authorEl.textContent = "Author: " + book.author;
    card.appendChild(authorEl);

    const pagesEl = document.createElement("p");
    pagesEl.textContent = "Pages: " + book.pages;
    card.appendChild(pagesEl);

    const statusEl = document.createElement("p");
    statusEl.textContent = "Status: " + book.readStatus;
    card.appendChild(statusEl);

    // Toggle read status button
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.addEventListener("click", () => {
      book.toggleRead();
      renderLibrary();
    });
    card.appendChild(toggleBtn);

    // Remove book button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove Book";
    removeBtn.addEventListener("click", () => {
      removeBook(book.id);
      renderLibrary();
    });
    card.appendChild(removeBtn);

    displayDiv.appendChild(card);
  });

  app.appendChild(displayDiv);
}

// Remove book by its id
function removeBook(id) {
  const index = myLibrary.findIndex(b => b.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
  }
}

// Initialize app
function init() {
  // Create the form and append
  const form = createForm();
  app.appendChild(form);
  // Initial render (in case there are pre‑existing books)
  renderLibrary();
}

init();
