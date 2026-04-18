type BookId = string;
type bookItem = Book[];

interface Book {
    readonly id: BookId;
    title: string;
    isban: string;
    author: string;
}

interface Loan {
    readonly id: BookId;
    bookId: string;
    memberId: string;
}

// الدوال
function addBook(list: bookItem, book: Book): bookItem {
    return [book, ...list];
}

function findByIsbn(lists: bookItem, isbn: string): Book | undefined {
    return lists.find((b) => b.isban === isbn);
}

//   (Demo)
const initialBooks: bookItem = [{ id: "2", title: "php", isban: "456", author: "programming" }];
const [idA, idB] = ['A', 'B'];

const b1: Book = { id: idA, title: "JS", isban: "123", author: "kinana" };

const newBooks = addBook(initialBooks, b1);
const findBook = findByIsbn(newBooks, '123');

console.log('New List:', newBooks);
console.log('Found Book:', findBook);