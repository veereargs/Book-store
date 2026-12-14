let books = [
      { id: 1, title: 'Clean Code', author: 'Robert C. Martin', price: 899 },
      { id: 2, title: 'Atomic Habits', author: 'James Clear', price: 499 },
    ];
    let nextId = 3;

    exports.getAllBooks = (req, res) => {
      res.json(books);
    };

    exports.getBookById = (req, res) => {
      const book = books.find((b) => b.id === Number(req.params.id));
      if (!book) return res.status(404).json({ error: 'Book not found' });
      res.json(book);
    };

    exports.createBook = (req, res) => {
      const { title, author, price } = req.body;
      if (!title || !author || price == null) {
        return res.status(400).json({ error: 'title, author, and price are required' });
      }
      const newBook = { id: nextId++, title, author, price };
      books.push(newBook);
      res.status(201).json(newBook);
    };

    exports.updateBook = (req, res) => {
      const book = books.find((b) => b.id === Number(req.params.id));
      if (!book) return res.status(404).json({ error: 'Book not found' });
      const { title, author, price } = req.body;
      if (title !== undefined) book.title = title;
      if (author !== undefined) book.author = author;
      if (price !== undefined) book.price = price;
      res.json(book);
    };

    exports.deleteBook = (req, res) => {
      const index = books.findIndex((b) => b.id === Number(req.params.id));
      if (index === -1) return res.status(404).json({ error: 'Book not found' });
      books.splice(index, 1);
      res.status(204).end(); // 204 = success, no content to send back
    };