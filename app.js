const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('node:path');

// Initialize Express
const app = express();
const port = process.env.PORT || 8080;

// Set views path and use EJS as templating engine
app.set('views', path.join(__dirname, 'app/views'));
app.set('view engine', 'ejs');

// Security headers
app.use(helmet());

// Body parsing (built into Express since 4.16)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Use morgan to log requests
app.use(morgan('dev'));

// Setup router
const router = express.Router();

// Define routes
router.get('/', (req, res) => {
  res.render('pages/index');
});

// Register routes
app.use('/', router);

// Start server
app.listen(port, () => {
  console.log(`DJ Requester listening on port ${port}`);
});
