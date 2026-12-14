 function BookList({ books, onEdit, onDelete }) {
      if (books.length === 0) return <p>No books yet. Add one above!</p>;
      return (
        <div>
          {books.map((b) => (
            <div className="book" key={b.id}>
              <div>
                <strong>{b.title}</strong>
                <div className="meta">{b.author} — ₹{b.price}</div>
              </div>
              <div>
                <button onClick={() => onEdit(b)}>Edit</button>
                <button className="red" onClick={() => onDelete(b.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      );
    }
    export default BookList;
