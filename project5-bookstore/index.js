 const express = require('express');
    const path = require('path');
    const app = express();
    const bookRoutes = require('./routes/bookRoutes');

    app.use((req, res, next) => {
      res.header('Access-Control-Allow-Origin', 'http://localhost:5174');
      res.header('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Content-Type,Authorization');

      if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
      }

      next();
    });

    app.use(express.json());
    app.use(express.static(path.join(__dirname, 'public')));
    app.use('/api/books', bookRoutes);

    app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

    app.listen(3000, () => console.log('Bookstore API running at http://localhost:3000'));
