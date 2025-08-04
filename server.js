// server.js (atualizado)
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database'); // Nova config

const app = express();
app.use(cors());
app.use(express.json());

// Sincronize models (cria tabelas automaticamente no primeiro run)
sequelize.sync({ alter: true }) // Use 'force: true' só para dev inicial (apaga dados!)
  .then(() => console.log('PostgreSQL conectado e sincronizado'))
  .catch(err => console.error('Erro ao conectar Postgres:', err));

app.get('/', (req, res) => res.send('Backend EduForge rodando!'));

// Adicione routes aqui (ex.: app.use('/api/auth', require('./routes/auth')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));