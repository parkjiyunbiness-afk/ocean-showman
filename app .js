const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
app.use(express.json());

const loadData = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return []; } };
const saveData = (f, d) => fs.writeFileSync(f, JSON.stringify(d, null, 2));

app.get('/', (req, res) => res.send('<h1>서버 작동 중! 🌊</h1>'));
app.get('/api/brands', (req, res) => res.json(loadData(path.join(__dirname, 'brands.json'))));

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server on ${PORT}`));