const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk melayani file statis dari folder saat ini
app.use(express.static(path.join(__dirname)));

// Fallback ke index.html untuk rute yang tidak ditemukan (opsional, untuk SPA)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  console.log(`Akses dari HP dalam jaringan yang sama: http://<IP-KOMPUTER>:${PORT}`);
});