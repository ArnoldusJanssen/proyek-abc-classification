Pareto Inventory — Sistem Klasifikasi Persediaan ABC

Aplikasi web untuk klasifikasi persediaan multi-produk menggunakan Analisis Pareto (ABC) guna menentukan prioritas pengadaan.
Teknologi

    Node.js + Express (web server & routing)
    EJS + express-ejs-layouts (templating)
    SQLite3 + sqlite (database, relasi one-to-many kategori→produk)

Konsep OOP yang Digunakan
Konsep	Implementasi
Inheritance	Repository → CategoryRepository, ProductRepository; InventoryItem → ClassA/B/CItem
Polymorphism	Override findAll() (JOIN di ProductRepository); getPriority() & getAction() berbeda tiap kelas
Encapsulation	Data & perilaku item dibungkus dalam class dengan getter
Static member	ParetoAnalyzer.SORTERS dan ParetoAnalyzer.sort()
Algoritma

    Nilai tahunan = harga satuan × permintaan tahunan
    Produk diurutkan dari nilai terbesar (Merge Sort, O(n log n), stabil)
    Persentase kumulatif dihitung, lalu dibagi kelas:
        A: kumulatif ≤ 80% (default)
        B: kumulatif ≤ 95%
        C: sisanya
    Batas A/B dapat dikustomisasi (validasi 0 < A < B < 100)

Fitur

    CRUD produk & kategori dengan validasi input
    Klasifikasi ABC dengan batas yang dapat diubah
    Filter per kelas + sorting multi-kolom (tidak mengubah hasil klasifikasi)
    Ringkasan: jumlah item & persentase nilai per kelas

Cara Menjalankanbash

npm install npm start
buka http://localhost:3000


Database `inventory.db` dibuat otomatis beserta data contoh (10 produk, 4 kategori).

Nah, sekarang yang penting: pesan minta ijo ke monitoring udah dibales belum? Kalau udah ijo, langsung gas trial + submit. Kalau belum, nunggu dulu — jangan submit sebelum di-approve 📨

Kalau laporan kelompoknya butuh bagian "pembahasan hasil" juga, bilang aja — gua bisa bantu draf dari angka simulasi di atas 📊
