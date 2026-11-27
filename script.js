const display = document.querySelector(".display");
const titleInput = document.querySelector("#title");
const authorInput = document.querySelector("#author");
const pagesInput = document.querySelector("#pages");
const submitBtn = document.querySelector(".submit-btn");
const form = document.querySelector("form");
let bookArray = [];

function Book(id, title, author, pages, read) {
  if (read === true) {
    read = "Mark as read";
  } else if (read === false) {
    read = "Read";
  }
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function addBookToLibary(book) {
  bookArray.push(book);
}

function loopInArray() {
  display.textContent = "";
  for (let i = 0; i < bookArray.length; i++) {
    const fullDiv = document.createElement("div");
    fullDiv.classList.add("full-div");
    const card = document.createElement("div");
    const title = document.createElement("h3");
    const author = document.createElement("p");
    const pages = document.createElement("p");
    const divButtons = document.createElement("div");
    divButtons.classList.add("div-buttons");
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("read-button");
    deleteBtn.textContent = "Remove From Libary";
    const readNowbtn = document.createElement("button");
    readNowbtn.textContent = bookArray[i].read;
    readNowbtn.classList.add("read-now");
    if (bookArray[i].read === "Read") {
      readNowbtn.classList.add("is-red");
    }
    const bookDescription = document.createElement("p");
    bookDescription.classList.add("description");
    bookDescription.textContent = bookArray[i].description();
    divButtons.append(bookDescription, readNowbtn, deleteBtn);
    card.classList.add("card");
    title.classList.add("title");
    author.classList.add("author");
    pages.classList.add("pages");
    title.textContent = bookArray[i].title;
    author.textContent = `by

    ${bookArray[i].author}`;
    pages.textContent = `${bookArray[i].pages} Pages`;
    card.append(title, author, pages, divButtons);
    fullDiv.append(card, divButtons);
    display.appendChild(fullDiv);
    readNowbtn.addEventListener("click", () => {
      bookArray[i].readStatus();
      loopInArray();
    });
    deleteBtn.addEventListener("click", () => {
      removeBookFromLibrary(bookArray[i].id);
    });
  }
}
function removeBookFromLibrary(id) {
  for (let i = 0; i < bookArray.length; i++) {
    if (bookArray[i].id === id) {
      bookArray.splice(i, 1);
      break;
    }
  }
  loopInArray();
}
Book.prototype.description = function () {
  return ` ${this.title}, by ${this.author}.`;
};

Book.prototype.readStatus = function () {
  if (this.read === "Read") {
    this.read = "Mark as read";
  } else {
    this.read = "Read";
  }
  return this.read;
};

form.addEventListener("submit", (e) => {
  const id = crypto.randomUUID();
  const title = titleInput.value;
  const author = authorInput.value;
  const pages = pagesInput.value;
  const read = true;
  const book = new Book(id, title, author, pages, read);
  e.preventDefault();
  addBookToLibary(book);
  loopInArray();
});
