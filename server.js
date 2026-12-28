const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let saldoAPBN = 3842700000000000;
let proyekList = [
  {
    id: 'PRJ-001',
    desa: 'Desa Selodono, Kec. Ringinrejo, Kab. Kediri',
    nama: 'Perbaikan & Pengaspalan Jalan Ruas Selodono',
    lat: -7.9421,
    lng: 112.0185,
    anggaran: 200000000,
    status: 'HOLD_48_JAM',
    laporanWarga: 0
  }
];

app.get('/api/status-nasional', (req, res) => {
  res.json({ saldoAPBN, proyekList });
});

app.post('/api/lapor-warga', (req, res) => {
  const { idProyek, alasan } = req.body;
  const proyek = proyekList.find(p => p.id === idProyek);
  if (!proyek) return res.status(404).json({ pesan: 'Proyek tidak ditemukan' });

  proyek.laporanWarga += 1;
  proyek.status = 'DIBEKUKAN_LAPORAN_WARGA';
  res.json({ pesan: `Laporan diterima (${alasan}). Dana dibekukan untuk audit lapangan.` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));
