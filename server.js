require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'PetSmart',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Helper to query
async function query(sql, params) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

// Get lists for selects
app.get('/api/tutores', async (req, res) => {
  try {
    const rows = await query('SELECT id_tutor, nome FROM Tutor ORDER BY nome');
    res.json(rows);
  } catch (err) { res.status(500).json({error: err.message}); }
});

app.get('/api/pets', async (req, res) => {
  try {
    const rows = await query('SELECT id_pet, nome, id_tutor FROM Pet ORDER BY nome');
    res.json(rows);
  } catch (err) { res.status(500).json({error: err.message}); }
});

app.get('/api/servicos', async (req, res) => {
  try {
    const rows = await query('SELECT id_servico, nome, duracao_min, preco FROM Servico ORDER BY nome');
    res.json(rows);
  } catch (err) { res.status(500).json({error: err.message}); }
});

// List agendamentos (optionally filter by status or date)
app.get('/api/agendamentos', async (req, res) => {
  try {
    const rows = await query(
      `SELECT a.id_agendamento, a.data_agendamento, a.horario, a.observacao, a.status,
              p.id_pet, p.nome as pet_nome, t.id_tutor, t.nome as tutor_nome,
              s.id_servico, s.nome as servico_nome
       FROM Agendamento a
       JOIN Pet p ON a.id_pet = p.id_pet
       LEFT JOIN Tutor t ON p.id_tutor = t.id_tutor
       JOIN Servico s ON a.id_servico = s.id_servico
       ORDER BY a.data_agendamento DESC, a.horario DESC`
    );
    res.json(rows);
  } catch (err) { res.status(500).json({error: err.message}); }
});

// Create agendamento
app.post('/api/agendamentos', async (req, res) => {
  try {
    const { id_pet, id_servico, data_agendamento, horario, observacao, status } = req.body;
    if (!id_pet || !id_servico || !data_agendamento || !horario || !status) {
      return res.status(400).json({ error: 'Campos obrigatórios faltando.' });
    }
    const result = await query(
      'INSERT INTO Agendamento (id_pet, id_servico, data_agendamento, horario, observacao, status) VALUES (?, ?, ?, ?, ?, ?)',
      [id_pet, id_servico, data_agendamento, horario, observacao || null, status]
    );
    const insertedId = result.insertId || null;
    res.status(201).json({ message: 'Agendamento criado', id: insertedId });
  } catch (err) { res.status(500).json({error: err.message}); }
});

app.listen(port, () => {
  console.log(`PetSmart backend running on http://localhost:${port}`);
});
