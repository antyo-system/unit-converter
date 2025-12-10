⚙️ npm install express body-parser ejs

Perintah ini menginstal tiga package Node.js untuk proyek kamu.

Setelah jalanin ini, folder kamu bakal punya /node_modules dan file package-lock.json, artinya dependency-nya sudah siap dipakai server.

1️⃣ express

🧠 “Otak server” — framework paling populer untuk bikin website & API di Node.js.

Tanpa Express, kamu harus tulis server manual kayak gini:

import http from "http";
http.createServer((req, res) => {
  res.end("Hello World");
}).listen(3000);


Tapi pakai Express, kamu cukup tulis:

import express from "express";
const app = express();
app.get("/", (req, res) => res.send("Hello World"));
app.listen(3000);


➡️ Lebih simpel dan bisa bikin banyak halaman (route) dengan mudah.

2️⃣ body-parser

📦 “Penerjemah form input”

Kalau user kirim data dari <form> (misal nilai & unit untuk konversi),
Express butuh cara buat “membaca” isi form itu.

Tanpa body-parser:

req.body === undefined ❌


Dengan body-parser:

app.use(bodyParser.urlencoded({ extended: true }));
console.log(req.body.value); ✅


➡️ Ini yang bikin form kamu di halaman /length bisa dibaca server.

3️⃣ ejs

🧩 Templating engine — gabungan HTML + JavaScript logic
Biasanya dipakai untuk ganti konten di halaman tanpa bikin file HTML terpisah.

Contoh:

<h1>Hello <%= name %></h1>


Server:

res.render("page", { name: "Antyo" });


➡️ Hasil tampil di browser:

Hello Antyo

📘 Kesimpulan Cepat
Package	Fungsi
express	Framework web server (route, render halaman)
body-parser	Baca input form (req.body)
ejs	Render halaman HTML dinamis (template engine)
💡 Analogi gampang

Express = restoran
Body-parser = pelayan yang catat pesanan
EJS = dapur yang ubah bahan mentah (data) jadi hidangan (HTML)

⚙️ Perbandingan Singkat
File Type	Siapa yang membaca	Kapan di-render	Bisa pakai JS logic (<% %>)	Contoh kasus
.html	Browser langsung	Static (disajikan apa adanya)	❌ Tidak bisa	Landing page statis
.ejs	Server (Express + EJS)	Dinamis (diproses dulu di server)	✅ Bisa	Halaman dengan hasil kalkulasi


1️⃣ .html

Kalau kamu punya length.html:

<h1>Unit Converter</h1>
<p>Result: 20 ft = 609 cm</p>


Browser langsung tampilkan begitu saja.
File ini nggak bisa berubah isinya tanpa refresh manual atau JavaScript di frontend.

🔹 2️⃣ .ejs

Sedangkan length.ejs bisa punya logika di dalamnya:

<h1>Unit Converter</h1>

<% if (!result) { %>
  <form action="/length" method="POST">
    <input type="number" name="value" placeholder="Enter value" required />
    <button type="submit">Convert</button>
  </form>
<% } else { %>
  <p><%= result %></p>
  <a href="/length"><button>Reset</button></a>
<% } %>


🧩 Penjelasan:

<% %> = blok JavaScript logic (bisa if, for, dll)

<%= %> = cetak nilai variabel ke HTML (contoh result)

Server akan memproses file ini dulu pakai res.render("length", { result }),
baru hasil akhirnya dikirim ke browser dalam bentuk HTML biasa.

🔧 3️⃣ Contoh nyata dari project kamu

Kalau user belum isi form, server kirim bagian:

<form>...</form>


Kalau user sudah convert, server kirim bagian:

<p>20 ft = 609 cm</p>


➡️ Semuanya dikontrol lewat variabel result dari Node.js:

res.render("length", { result: "20 ft = 609 cm" });

🎯 Kesimpulan
Kasus	Gunakan
Halaman statis (tidak berubah, tidak ada kalkulasi)	.html
Halaman dinamis (ada hasil perhitungan dari server)	.ejs

Jadi untuk project Unit Converter ini —
karena hasil konversinya dihitung di backend (server.js),
👉 kamu wajib pakai .ejs, bukan .html.

🧩 1️⃣ Jadi… apa itu EJS?

EJS = Embedded JavaScript Templates
Ekstensi: .ejs

🔹 Intinya: HTML + kemampuan logic JavaScript yang dijalankan di server (Node.js).

Bayangin EJS itu seperti HTML yang bisa berpikir.
Kalau HTML biasa itu kayak teks statis, EJS bisa:

menampilkan hasil perhitungan dari server,

mengubah isi halaman sesuai kondisi,

melakukan perulangan untuk menampilkan data list,

dan menggabungkan variable dari Node.js ke halaman.

💡 Contoh mudah
HTML biasa:
<h1>Hello Antyo</h1>


Selalu tampil sama. Tidak bisa berubah.

EJS:
<h1>Hello <%= name %></h1>


Kalau server kirim:

res.render("home", { name: "Antyo" });


➡️ maka di browser hasilnya:

Hello Antyo


Kalau kirim:

res.render("home", { name: "Azul" });


➡️ hasilnya berubah jadi:

Hello Azul


Jadi EJS adalah jembatan antara data di backend (Node.js) dan tampilan di frontend (HTML).

🧱 2️⃣ Kenapa sekarang ada folder public/?

Bagus banget pertanyaannya 💡
Karena sekarang kamu lagi bikin web server (bukan CLI lagi), jadi:

Ada bagian server-side (Express) → menghitung hasil konversi, dan

Ada bagian client-side (browser) → menampilkan tampilan ke user.

Nah, file yang boleh diakses langsung oleh browser (kayak CSS, gambar, JS front-end) harus disimpan di folder publik.

Express tahu cara melayani folder ini lewat baris ini di server kamu:

app.use(express.static("public"));


Artinya:

“Hei server, kalau ada file di folder public, boleh diakses langsung oleh browser.”

🎨 3️⃣ Kenapa style.css ada di dalam /public?

Karena browser butuh akses langsung ke CSS supaya bisa menampilkan style-nya.
Kalau kamu taruh style.css di public/,
Express akan otomatis melayani file itu di URL:

http://localhost:3000/style.css


dan di HTML/EJS kamu tinggal panggil:

<link rel="stylesheet" href="/style.css">

💡 Analogi gampangnya
Komponen	Analogi	Lokasi
EJS	Dapur restoran — masak makanan sesuai pesanan (dinamis)	/views/
CSS, JS, gambar	Meja saji di depan pelanggan (statis)	/public/
server.js (Express)	Kepala koki yang ngatur semuanya	root folder
🧠 4️⃣ Sebelumnya (CLI Projects) kenapa gak ada?

Karena project sebelumnya (Expense Tracker, Number Guess) adalah:

CLI App (Command Line Interface)

✅ Semua interaksi langsung di terminal,
❌ tidak ada tampilan HTML atau CSS.
Makanya kamu gak butuh public/, views/, atau EJS.

✨ Ringkasan Super Singkat
Konsep	Fungsi
EJS	File HTML dinamis (bisa pakai JavaScript logic di dalamnya)
/views/	Tempat menyimpan file .ejs
/public/	Tempat file statis (CSS, JS, gambar) agar bisa diakses browser
express.static("public")	Memberi izin server untuk menampilkan isi folder /public/
CLI app sebelumnya	Tidak butuh public/ karena tampilannya hanya teks di terminal
