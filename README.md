# Expense Tracker App — Personal Finance & Expense Tracker

Aplikasi pencatatan keuangan pribadi dibuat dengan **HTML, CSS, dan JavaScript murni** (tanpa library eksternal).

## Struktur Berkas

```
expense-tracker/
├── index.html   ← Struktur halaman
├── style.css    ← Tampilan visual (bebas dimodifikasi)
├── main.js      ← Seluruh logika JavaScript
└── README.md    ← Panduan ini
```

## Cara Menjalankan

**Opsi 1 (disarankan):** gunakan ekstensi **Live Server** di VS Code
1. Klik kanan `index.html`
2. Pilih **"Open with Live Server"**
3. Browser terbuka otomatis di `http://127.0.0.1:5500`

**Opsi 2:** buka langsung `index.html` di browser (double click dari File Explorer).

## Fitur yang Diimplementasikan

- ✅ Tambah transaksi (Pemasukan/Pengeluaran) dengan validasi (judul tidak boleh kosong, nominal minimal Rp1)
- ✅ Tampilkan daftar transaksi ke `#incomeList` dan `#expenseList` menggunakan `document.createElement()` (bukan `innerHTML +=`)
- ✅ Simpan & muat data dari `localStorage` (`JSON.stringify` / `JSON.parse`)
- ✅ Hapus transaksi (hilang dari layar & localStorage)
- ✅ Edit transaksi — tombol **Edit** mengisi ulang form, form berubah ke mode "Simpan Perubahan"
- ✅ Ubah Tipe — tombol **Ubah Tipe** memindahkan transaksi antar kategori Pemasukan/Pengeluaran
- ✅ Pencarian real-time berdasarkan judul transaksi, dan daftar penuh muncul kembali saat kolom pencarian dikosongkan
- ✅ Dashboard (Total Saldo, Total Pemasukan, Total Pengeluaran) diperbarui otomatis
- ✅ Update tampilan dipusatkan lewat **Custom Event** (`dispatchEvent` + satu `listener` `"transactions-updated"`) — sesuai kriteria level Advanced

## Struktur Data Transaksi

```js
{
  id: number,      // dari +new Date()
  title: string,
  amount: number,  // disimpan sebagai Number, bukan string
  date: string,
  type: "income" | "expense"
}
```

## data-testid yang Digunakan (jangan diubah nilainya)

- `transactionItem`, `transactionItemTitle`, `transactionItemAmount`, `transactionItemDate`, `transactionItemType`
- `transactionItemEditButton`, `transactionItemEditTypeButton`, `transactionItemDeleteButton`
- `greeting`, `dashboardPanel`, `totalBalance`, `totalIncome`, `totalExpense`
