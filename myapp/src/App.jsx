 import { useState, useEffect } from 'react';
    import api from './api/axios';
    import BookForm from './components/BookForm';
    import BookList from './components/BookList';
    import './App.css';

    function App() {
      const [books, setBooks] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState('');
      const [editing, setEditing] = useState(null);    // the book being edited, or null

      async function loadBooks() {
        try {
          setLoading(true);
          const res = await api.get('/books');         // GET /api/books -> plain array
          setBooks(res.data);
          setError('');
        } catch (err) {
          setError(err.response?.data?.error || 'Could not load books');
        } finally {
          setLoading(false);
        }
      }

      useEffect(() => { loadBooks(); }, []);

      async function saveBook(data) {
        try {
          if (editing) {
            const res = await api.patch(`/books/${editing.id}`, data);   // PATCH
            setBooks((prev) => prev.map((b) => (b.id === editing.id ? res.data : b)));
            setEditing(null);
          } else {
            const res = await api.post('/books', data);                    // POST -> 201
            setBooks((prev) => [...prev, res.data]);
          }
        } catch (err) {
          alert(err.response?.data?.error || 'Save failed');
        }
      }

      async function deleteBook(id) {
        if (!window.confirm('Delete this book?')) return;
        try {
          await api.delete(`/books/${id}`);                                // 204 No Content
          setBooks((prev) => prev.filter((b) => b.id !== id));
        } catch (err) {
          alert(err.response?.data?.error || 'Delete failed');
        }
      }

      return (
        <div className="container">
          <h1>📚 React Book Store</h1>
          <BookForm onSave={saveBook} editing={editing} onCancel={() => setEditing(null)} />
          {loading && <p>Loading books...</p>}
          {error && <p className="err">{error}</p>}
          {!loading && !error && (
            <BookList books={books} onEdit={setEditing} onDelete={deleteBook} />
          )}
        </div>
      );
    }
    export default App;
