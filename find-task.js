// Step 1: Provided array of books
const library = [
{ title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '9780345339683' },
{ title: 'Dune', author: 'Frank Herbert', isbn: '9780441013593' },
{ title: 'Foundation', author: 'Isaac Asimov', isbn: '9780553803714' },
];

// Step 2: ISBN to search for
const isbnToFind = '9780441013593';

// Step 3: Use .find() to locate the book
const foundBook = library.find((book) => book.isbn === isbnToFind);

// Step 4: Check if a book was found and log the result
if (foundBook) {
console.log(`Title: ${foundBook.title}, Author: ${foundBook.author}`);
} else {
console.log('Book not found.');
}
