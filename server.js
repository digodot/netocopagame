const express = require('express');
const path = require('path');
const db = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// GET top 20
app.get('/api/ranking', async (req, res) => {
  try {
    const rows = await db.asyncAll(
      'SELECT id, nome, pontuacao, acertos, total_perguntas, data FROM ranking ORDER BY pontuacao DESC, acertos DESC LIMIT 20'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST salvar resultado
app.post('/api/ranking', async (req, res) => {
  const { nome, pontuacao, acertos, total_perguntas } = req.body;
  if (!nome || pontuacao === undefined) {
    return res.status(400).json({ error: 'Nome e pontuação são obrigatórios' });
  }
  try {
    const result = await db.asyncRun(
      'INSERT INTO ranking (nome, pontuacao, acertos, total_perguntas) VALUES (?, ?, ?, ?)',
      [nome.trim().substring(0, 30), pontuacao, acertos || 0, total_perguntas || 20]
    );
    const row = await db.asyncGet('SELECT * FROM ranking WHERE id = ?', [result.lastID]);
    const pos = await db.asyncGet(
      'SELECT COUNT(*) as c FROM ranking WHERE pontuacao > ? OR (pontuacao = ? AND acertos > ?)',
      [pontuacao, pontuacao, acertos || 0]
    );
    res.json({ ...row, posicao: (pos.c + 1) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n⚽  Neto Copa Game rodando em http://localhost:${PORT}\n`);
});
