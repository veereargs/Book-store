 import { useState, useEffect } from 'react';

    const empty = { title: '', author: '', price: '' };

    function BookForm({ onSave, editing, onCancel }) {
      const [form, setForm] = useState(empty);

      // When "Edit" is clicked, fill the form; when editing ends, clear it
      useEffect(() => {
        setForm(editing ? { title: editing.title, author: editing.author, price: editing.price } : empty);
      }, [editing]);

      function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
      }

      async function handleSubmit(e) {
        e.preventDefault();
        await onSave({ ...form, price: Number(form.price) });
        if (!editing) setForm(empty);
      }

      return (
        <form onSubmit={handleSubmit} className="form">
          <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
          <input name="author" value={form.author} onChange={handleChange} placeholder="Author" required />
          <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Price" required />
          <button type="submit">{editing ? 'Update Book' : 'Add Book'}</button>
          {editing && <button type="button" className="grey" onClick={onCancel}>Cancel</button>}
        </form>
      );
    }
    export default BookForm;
