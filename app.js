"use strict";
// =========================
// Interface
// =========================
// =========================
// Abstract Class
// =========================
class Library {
}
// =========================
// Class
// =========================
class LibraryManager extends Library {
    // Static Property
    static libraryName = "City Central Library";
    // Private Property
    books = [];
    // Protected Property
    totalBooks = 0;
    // Constructor
    constructor() {
        super();
        console.log(LibraryManager.libraryName);
    }
    // Add Book
    addBook(book) {
        this.books.push(book);
        this.totalBooks++;
        this.displayBooks();
    }
    // Display Books
    displayBooks() {
        const table = document.getElementById("bookTable");
        const total = document.getElementById("total");
        table.innerHTML = "";
        this.books.forEach(book => {
            table.innerHTML += `
            <tr>

                <td>${book.id}</td>

                <td>${book.title}</td>

                <td>${book.author}</td>

                <td>₹${book.price}</td>

                <td>

                <button
                class="deleteBtn"
                onclick="deleteBook(${book.id})">

                Delete

                </button>

                </td>

            </tr>
            `;
        });
        total.textContent = this.totalBooks.toString();
    }
    // Delete Book
    deleteBook(id) {
        this.books = this.books.filter(book => book.id !== id);
        this.totalBooks = this.books.length;
        this.displayBooks();
    }
}
// =========================
// Object
// =========================
const library = new LibraryManager();
// HTML Elements
const idInput = document.getElementById("bookId");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const priceInput = document.getElementById("price");
const addBtn = document.getElementById("addBtn");
// =========================
// Add Button
// =========================
addBtn.addEventListener("click", () => {
    if (idInput.value === "" ||
        titleInput.value === "" ||
        authorInput.value === "" ||
        priceInput.value === "") {
        alert("Please fill all fields");
        return;
    }
    const book = {
        id: Number(idInput.value),
        title: titleInput.value,
        author: authorInput.value,
        price: Number(priceInput.value)
    };
    library.addBook(book);
    idInput.value = "";
    titleInput.value = "";
    authorInput.value = "";
    priceInput.value = "";
});
// =========================
// Global Delete Function
// =========================
function deleteBook(id) {
    library.deleteBook(id);
}
window.deleteBook = deleteBook;
