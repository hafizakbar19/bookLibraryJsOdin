const myLibrary = [];

function Book(name, author, pages) {
  // the constructor...
  this.name = name;
  this.author = author;
  this.pages = pages;
}

function addBookToLibrary(name, author, pages) {
  // take params, create a book then store it in the array
  bookName = new Book(name, author, pages);
  myLibrary.push(bookName);
  console.log(myLibrary);
}

// addBookToLibrary("Think and grow rich", "Napoleon Hill", 500);
// addBookToLibrary("7 habits of highly affective people", "Unknown", 700);
// addBookToLibrary("The Compound Effect", "Darren Hardy", 350);

const list = document.getElementById("list");
const addBtn = document.getElementById("addBook");

function addBook() {
  let newBook = new Book(
    prompt("Book name"),
    prompt("Author Name"),
    prompt("Number of pages"),
  );
  myLibrary.push(newBook);
  addList();
}

function addList() {
  list.innerHTML = "";
  myLibrary.forEach((data) => {
    let innerData = document.createElement("li");
    innerData.textContent = `Name: ${data.name}, Author: ${data.author}, Pages: ${data.pages}`;
    list.appendChild(innerData);
  });
}

addBtn.addEventListener("click", addBook);

console.log("test");
