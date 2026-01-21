// Minimaler Node.js-Server für PDF-ID-Management
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'pdf-ids.json');

// Neue PDF-ID generieren und speichern
app.post('/new-pdf', (req, res) => {
    let data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
    data.lastId++;
    const newId = `FIB-ID#_${data.lastId}`;
    const grund = req.body.grund || '';
    const zeitpunkt = req.body.zeitpunkt || '';
    data.pdfs.push({ id: newId, grund, zeitpunkt });
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
    res.json({ id: newId });
});

// PDF-IDs abrufen
app.get('/pdf-ids.json', (req, res) => {
    res.sendFile(DATA_PATH);
});

// Server starten
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('PDF-ID-Server läuft auf Port', PORT);
});
