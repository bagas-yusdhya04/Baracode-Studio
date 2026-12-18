// Database sederhana memakai IndexedDB (sudah tersedia di browser)
const NAMA_DB = "baracodeDB";
const TABEL = "pesanan";

// Membuka database; tabel dibuat otomatis saat pertama kali
function bukaDB() {
  return new Promise((selesai, gagal) => {
    const req = indexedDB.open(NAMA_DB, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(TABEL, { keyPath: "id", autoIncrement: true });
    };
    req.onsuccess = () => selesai(req.result);
    req.onerror = () => gagal(req.error);
  });
}

// Menjalankan satu perintah ke tabel
async function jalankan(mode, perintah) {
  const db = await bukaDB();
  return new Promise((selesai, gagal) => {
    const transaksi = db.transaction(TABEL, mode);
    const req = perintah(transaksi.objectStore(TABEL));
    transaksi.oncomplete = () => { db.close(); selesai(req.result); };
    transaksi.onabort = () => { db.close(); gagal(transaksi.error); };
  });
}

// CRUD: Create, Read, Update, Delete
const tambahData = (data) => jalankan("readwrite", (t) => t.add(data));
const ambilSemua = () => jalankan("readonly", (t) => t.getAll());
const ubahData = (data) => jalankan("readwrite", (t) => t.put(data));
const hapusData = (id) => jalankan("readwrite", (t) => t.delete(id));