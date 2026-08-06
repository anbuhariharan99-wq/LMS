// =========================
// Interface
// =========================

interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
}

// =========================
// Abstract Class
// =========================

abstract class Library {

    abstract displayBooks(): void;

}

// =========================
// Class
// =========================

class LibraryManager extends Library {

    // Static Property
    static libraryName: string = "City Central Library";

    // Private Property
    private books: Book[] = [];

    // Protected Property
    protected totalBooks: number = 0;

    // Constructor
    constructor() {
        super();
        console.log(LibraryManager.libraryName);
    }

    // Add Book
    public addBook(book: Book): void {

        this.books.push(book);

        this.totalBooks++;

        this.displayBooks();

    }

    // Display Books
    public displayBooks(): void {

        const table = document.getElementById("bookTable") as HTMLTableSectionElement;

        const total = document.getElementById("total") as HTMLSpanElement;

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
    public deleteBook(id: number): void {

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

const idInput = document.getElementById("bookId") as HTMLInputElement;

const titleInput = document.getElementById("title") as HTMLInputElement;

const authorInput = document.getElementById("author") as HTMLInputElement;

const priceInput = document.getElementById("price") as HTMLInputElement;

const addBtn = document.getElementById("addBtn") as HTMLButtonElement;

// =========================
// Add Button
// =========================

addBtn.addEventListener("click", () => {

    if (
        idInput.value === "" ||
        titleInput.value === "" ||
        authorInput.value === "" ||
        priceInput.value === ""
    ) {

        alert("Please fill all fields");

        return;

    }

    const book: Book = {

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

function deleteBook(id: number): void {

    library.deleteBook(id);

}

(window as any).deleteBook = deleteBook;