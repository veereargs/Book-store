const API_URL = '/api/books';
    const form = document.getElementById('bookForm');
    const bookList = document.getElementById('bookList');
    const submitBtn = document.getElementById('submitBtn');

    async function loadBooks() {
      const res = await fetch(API_URL);
      const books = await res.json();
      bookList.innerHTML = '';
      books.forEach((book) => {
        const div = document.createElement('div');
        div.className = 'book-card';
        div.innerHTML = `
          <div class="info">
            <h3>${book.title}</h3>
            <p>${book.author} — ₹${book.price}</p>
          </div>
          <div class="btns">
            <button onclick="editBook(${book.id}, '${book.title}', '${book.author}', ${book.price})">Edit</button>
            <button class="delete" onclick="deleteBook(${book.id})">Delete</button>
          </div>
        `;
        bookList.appendChild(div);
      });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('bookId').value;
      const payload = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        price: Number(document.getElementById('price').value),
      };

      if (id) {
        // EDIT MODE -> PATCH request
        await fetch(`${API_URL}/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        // CREATE MODE -> POST request
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      form.reset();
      document.getElementById('bookId').value = '';
      submitBtn.textContent = 'Add Book';
      loadBooks();
    });

    function editBook(id, title, author, price) {
      document.getElementById('bookId').value = id;
      document.getElementById('title').value = title;
      document.getElementById('author').value = author;
      document.getElementById('price').value = price;
      submitBtn.textContent = 'Update Book';
    }

    async function deleteBook(id) {
      if (!confirm('Are you sure you want to delete this book?')) return;
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      loadBooks();
    }

    loadBooks(); // initial load when page opens