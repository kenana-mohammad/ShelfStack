function addBook(list, book) {
    return [book, ...list];
}

function findByIsbn(lists, isbn) {
    return lists.find((b) => b.isban === isbn);
}
//   (Demo)
const initialBooks = [{
    id: "2",
    title: "php",
    isban: "456",
    author: "programming"
}];
const [idA, idB] = ['A', 'B'];
const b1 = {
    id: idA,
    title: "JS",
    isban: "123",
    author: "kinana"
};
const newBooks = addBook(initialBooks, b1);
const findBook = findByIsbn(newBooks, '123');
console.log('New List:', newBooks);
console.log('Found Book:', findBook);