const isi = document.getElementById("isi");
const jumlah = document.getElementById("jumlah");
const KOLOM = ["tanggal", "nama", "usaha", "wa", "jenis", "paket", "catatan"];

async function tampilkan() {
  const semua = await ambilSemua();
  jumlah.textContent = semua.length ? `Total: ${semua.length} pesanan` : "Belum ada pesanan.";
  isi.innerHTML = "";

  semua.reverse().forEach((data) => {
    const baris = isi.insertRow();
    // textContent dipakai agar input pengguna tidak dijalankan sebagai HTML
    KOLOM.forEach((kolom) => (baris.insertCell().textContent = data[kolom]));

    const pilih = document.createElement("select");
    ["Baru", "Diproses", "Selesai"].forEach((s) => pilih.add(new Option(s)));
    pilih.value = data.status;
    pilih.onchange = () => ubahData({ ...data, status: (data.status = pilih.value) });
    baris.insertCell().append(pilih);

    const tombol = document.createElement("button");
    tombol.textContent = "Hapus";
    tombol.onclick = async () => {
      if (confirm(`Hapus pesanan ${data.nama}?`)) {
        await hapusData(data.id);
        tampilkan();
      }
    };
    baris.insertCell().append(tombol);
  });
}

// Mengunduh data sebagai file CSV (bisa dibuka di Excel)
document.getElementById("ekspor").onclick = async () => {
  const judul = [...KOLOM, "status"];
  const aman = (nilai) => {
    let teks = String(nilai ?? "");
    if (/^[=+\-@]/.test(teks)) teks = "'" + teks; // cegah dibaca sebagai rumus
    return `"${teks.replace(/"/g, '""')}"`;
  };
  const baris = (await ambilSemua()).map((d) => judul.map((k) => aman(d[k])).join(","));
  const file = new Blob(["\ufeff" + [judul.join(","), ...baris].join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = "pesanan-baracode.csv";
  a.click();
  URL.revokeObjectURL(a.href);
};

tampilkan();