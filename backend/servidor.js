const express = require('express');
const cors = require('cors');
const { DatabaseSync } = require('node:sqlite');

const app = express();
const db = new DatabaseSync('vehiculos.db');

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());  

db.exec(`
  CREATE TABLE IF NOT EXISTS VEHICULOS (
    placa TEXT PRIMARY KEY AUTOINCREMENT,
    propietario TEXT NOT NULL,
    marca TEXT NOT NULL,
    fabricacion INTEGER NOT NULL,
    valor_comercial NUMERIC NOT NULL,
    codigo_revision TEXT NOT NULL,

  )
`);

app.get('/api/vehiculos', (req, res) => {
  res.json(db.prepare('SELECT * FROM VEHICULOS').all());
});

app.post('/api/vehiculos', (req, res) => {
  const { placa, propietario, marca, fabricacion, valor_comercial, codigo_revision } = req.body;
  if (!placa || !propietario || !marca || !fabricacion || !valor_comercial || !codigo_revision) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }

  const cruce = db
    .prepare("SELECT id FROM VEHICULOS WHERE placa = ?")
    .get(placa);

  if (cruce) {
    return res.status(400).json({ error: `El vehiculo con placa ${placa} ya existe.` });
  }

  const info = db
    .prepare('INSERT INTO VEHICULOS (placa, propietario, marca, fabricacion, valor_comercial, codigo_revision) VALUES (?, ?, ?, ?, ?, ?)')
    .run(placa, propietario, marca, fabricacion, valor_comercial, codigo_revision);

  const creada = db.prepare('SELECT * FROM VEHICULOS WHERE placa = ?').get(placa);
  res.status(201).json(creada);
});



app.listen(3000, () => console.log('API Vehiculos en http://localhost:3000'));