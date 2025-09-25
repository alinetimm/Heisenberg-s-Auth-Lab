const express = require('express');
const dotenv = require('dotenv');
const passport = require('passport');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config({ path: './.env' });

require('./config/passport')(passport);
connectDB();

const app = express();

// Middlewares
app.use(cors()); 
app.use(express.json());
app.use(passport.initialize());

// Rotas
app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Servidor rodando no modo ${process.env.NODE_ENV} na porta ${PORT}`));