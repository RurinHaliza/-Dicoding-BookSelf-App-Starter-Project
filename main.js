document.addEventListener('DOMContentLoaded', function () {
    const bookForm = document.getElementById('bookForm');
    const searchBookForm = document.getElementById('searchBook');
    const incompleteBookList = document.getElementById('incompleteBookList');
    const completeBookList = document.getElementById('completeBookList');
    const searchBookTitle = document.getElementById('searchBookTitle');
  
    function saveBooksToStorage(books) {
      localStorage.setItem('books', JSON.stringify(books));
    }
  
    function getBooksFromStorage() {
      const books = localStorage.getItem('books');
      return books ? JSON.parse(books) : [];
    }
  
    function addBookToShelf(title, author, year, isComplete) {
      const books = getBooksFromStorage();
      const newBook = {
        id: Number(new Date()),
        title,
        author,
        year: parseInt(year),
        isComplete
      };
      books.push(newBook);
      saveBooksToStorage(books);
      renderBooks();
    }
  
    function renderBooks(filteredBooks = null) {
      const books = filteredBooks || getBooksFromStorage();
      incompleteBookList.innerHTML = '';
      completeBookList.innerHTML = '';
  
      books.forEach(book => {
        const bookItem = document.createElement('div');
        bookItem.setAttribute('data-bookid', book.id);
        bookItem.setAttribute('data-testid', 'bookItem');
  
        bookItem.innerHTML = `
          <h3 data-testid="bookItemTitle">${book.title}</h3>
          <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
          <p data-testid="bookItemYear">Tahun: ${book.year}</p>
          <div>
            <button data-testid="bookItemIsCompleteButton">${book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca'}</button>
            <button data-testid="bookItemDeleteButton">Hapus Buku</button>
            <button data-testid="bookItemEditButton">Edit Buku</button>
          </div>
        `;
  
        if (book.isComplete) {
          completeBookList.appendChild(bookItem);
        } else {
          incompleteBookList.appendChild(bookItem);
        }
  
        attachEventListeners(bookItem);
      });
    }
  
    function attachEventListeners(bookItem) {
      const isCompleteButton = bookItem.querySelector('[data-testid="bookItemIsCompleteButton"]');
      const deleteButton = bookItem.querySelector('[data-testid="bookItemDeleteButton"]');
      const editButton = bookItem.querySelector('[data-testid="bookItemEditButton"]');
    
      isCompleteButton.addEventListener('click', function () {
        toggleBookStatus(bookItem);
      });
    
      deleteButton.addEventListener('click', function () {
        deleteBook(bookItem);
      });
    
      editButton.addEventListener('click', function () {
        editBook(bookItem);
      });
    }
  
    function toggleBookStatus(bookItem) {
      const books = getBooksFromStorage();
      const bookId = bookItem.getAttribute('data-bookid');
      const book = books.find(b => b.id == bookId);
  
      book.isComplete = !book.isComplete;
      saveBooksToStorage(books);
      renderBooks();
    }
  
    function deleteBook(bookItem) {
      const books = getBooksFromStorage();
      const bookId = bookItem.getAttribute('data-bookid');
      const updatedBooks = books.filter(b => b.id != bookId);
      saveBooksToStorage(updatedBooks);
      renderBooks();
    }
  
    function editBook(bookItem) {
      const books = getBooksFromStorage();
      const bookId = bookItem.getAttribute('data-bookid');
      const book = books.find(b => b.id == bookId);
  
      document.getElementById('bookFormTitle').value = book.title;
      document.getElementById('bookFormAuthor').value = book.author;
      document.getElementById('bookFormYear').value = book.year;
      document.getElementById('bookFormIsComplete').checked = book.isComplete;
  
      deleteBook(bookItem);
    }
  
    bookForm.addEventListener('submit', function (event) {
      event.preventDefault();
  
      const title = document.getElementById('bookFormTitle').value;
      const author = document.getElementById('bookFormAuthor').value;
      const year = document.getElementById('bookFormYear').value;
      const isComplete = document.getElementById('bookFormIsComplete').checked;
  
      if (title && author && year) {
        addBookToShelf(title, author, year, isComplete);
        bookForm.reset();
      } else {
        alert('Harap isi semua field!');
      }
    });
  
    searchBookTitle.addEventListener('input', function () {
      const searchTerm = searchBookTitle.value.toLowerCase();
      const books = getBooksFromStorage();
      const filteredBooks = books.filter(book => book.title.toLowerCase().includes(searchTerm));
      renderBooks(filteredBooks);
    });
  
    renderBooks();
  });