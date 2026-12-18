const NOMOR_WA = "6282219364322";

const form = document.getElementById("formPesan");
const statusTeks = document.getElementById("pesanStatus");
const linkWa = document.getElementById("linkWa");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  data.tanggal = new Date().toLocaleDateString("id-ID");
  data.status = "Baru";

  // Siapkan pesan WhatsApp agar pesanan sampai ke tim
  const teks = `Halo Baracode Studio, saya ${data.nama} dari ${data.usaha} (${data.jenis}).
Pilihan: ${data.paket}
No. WA: ${data.wa}
Catatan: ${data.catatan || "-"}`;
  linkWa.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`;
  linkWa.hidden = false;

  try {
    await tambahData(data);
    statusTeks.textContent = "Pesanan tersimpan. Klik tombol di bawah untuk mengirimnya ke tim kami.";
    form.reset();
  } catch (error) {
    statusTeks.textContent = "Data gagal disimpan di browser ini. Kirim pesanan lewat WhatsApp saja.";
  }
});