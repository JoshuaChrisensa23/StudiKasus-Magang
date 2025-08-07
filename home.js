const data = [
    { id: 1, title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', year: 1997 },
    { id: 2, title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937 },
    { id: 3, title: '1984', author: 'George Orwell', year: 1949 },
    { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813 },
];

const bookList = document.getElementById('list');
const searchInput = document.getElementById('search'); 
const bookForm = document.getElementById('book-form'); 

function renderBooks(booksToDisplay = data) {
    bookList.innerHTML = ''; // Clear existing list items

    if (booksToDisplay.length === 0) {
        bookList.innerHTML = '<li>No books found.</li>';
        return;
    }

    booksToDisplay.forEach(element => {
        const listBooks = document.createElement('li');
        listBooks.textContent = `Title: ${element.title}, Author: ${element.author}, Year: (${element.year})`;
        bookList.appendChild(listBooks);
    });
}

function searchBooks(searchTerm) {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    const searchWords = lowerCaseSearchTerm.split(' ').filter(word => word.length > 0);

    if (searchWords.length === 0) {
        renderBooks(data);
        return;
    }

    const filteredBooks = data.filter(book => {
        const lowerCaseTitle = book.title.toLowerCase();
        return searchWords.every(word => lowerCaseTitle.includes(word));
    });

    renderBooks(filteredBooks);
}

searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value;
    searchBooks(searchTerm);
});

bookForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const title = document.getElementById('title').value; 
    const author = document.getElementById('author').value;
    const year = document.getElementById('year').value;

    if (title && author && year) {
        const newBook = {
            id: data.length + 1,
            title: title,
            author: author,
            year: parseInt(year)
        };

        data.push(newBook);
        renderBooks();
        bookForm.reset();
    } else {
        alert('Please fill in all fields');
    }
});


renderBooks();