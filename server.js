const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

const db = new sqlite3.Database('./recados.db');
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS recados (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        recado TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS visitas (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        contador INTEGER DEFAULT 0
    )`);
    db.run(`INSERT OR IGNORE INTO visitas (id, contador) VALUES (1, 0)`);
});

app.use(express.json());
app.use(express.static(path.join(__dirname, '.')));

app.get('/api/recados', (req, res) => {
    db.all('SELECT nome, recado, created_at FROM recados ORDER BY id DESC', [], (err, rows) => {
        if (err) return res.status(500).json({error: err.message});
        res.json(rows);
    });
});
app.post('/api/recados', (req, res) => {
    const {nome, recado} = req.body;
    if (!nome || !recado) return res.status(400).json({error: 'Nome e recado obrigatórios'});
    db.run('INSERT INTO recados (nome, recado) VALUES (?, ?)', [nome, recado], function(err){
        if (err) return res.status(500).json({error: err.message});
        res.json({id: this.lastID, nome, recado, created_at: new Date().toISOString()});
    });
});

app.post('/api/visitas', (req, res) => {
    db.run('UPDATE visitas SET contador = contador + 1 WHERE id = 1', [], function(err) {
        if (err) return res.status(500).json({error: err.message});
        db.get('SELECT contador FROM visitas WHERE id = 1', [], (err, row) => {
            if (err) return res.status(500).json({error: err.message});
            res.json({contador: row.contador});
        });
    });
});
app.get('/api/visitas', (req, res) => {
    db.get('SELECT contador FROM visitas WHERE id = 1', [], (err, row) => {
        if (err) return res.status(500).json({error: err.message});
        res.json({contador: row.contador});
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});