const materials = {
  pengertian: {
    title: "Pengertian Database",
    html: `
      <h3>Apa itu database?</h3>
      <p>Database atau basis data adalah kumpulan data yang disimpan secara terstruktur di dalam komputer sehingga mudah dicari, dikelola, diperbarui, dan digunakan kembali.</p>
      <div class="example-box"><strong>Contoh:</strong> Data siswa di sekolah yang berisi NIS, nama, kelas, dan alamat dapat disimpan dalam sebuah database.</div>
      <h3>Tujuan penggunaan database</h3>
      <ul><li>Menyimpan data secara terorganisasi.</li><li>Memudahkan pencarian dan pengolahan data.</li><li>Mengurangi pengulangan data yang tidak perlu.</li><li>Menjaga konsistensi dan keamanan data.</li></ul>`
  },
  fungsi: {
    title: "Fungsi dan Manfaat Database",
    html: `
      <h3>Fungsi database</h3>
      <ul><li>Menyimpan berbagai jenis informasi.</li><li>Mengelompokkan data agar lebih teratur.</li><li>Memungkinkan data ditambah, diubah, dan dihapus.</li><li>Membantu menghasilkan informasi untuk pengambilan keputusan.</li></ul>
      <h3>Manfaat dalam kehidupan sehari-hari</h3>
      <p>Database digunakan pada sistem akademik sekolah, aplikasi perbankan, toko online, perpustakaan, rumah sakit, dan media sosial.</p>
      <div class="example-box"><strong>Contoh:</strong> Saat petugas perpustakaan mencari buku berdasarkan judul, sistem dapat mengambil informasi buku dari database.</div>`
  },
  jenis: {
    title: "Jenis-Jenis Database",
    html: `
      <h3>Beberapa jenis database</h3>
      <ul><li><strong>Relasional:</strong> menyimpan data dalam tabel yang saling berhubungan. Contoh: MySQL dan PostgreSQL.</li><li><strong>NoSQL:</strong> menyimpan data dengan struktur yang lebih fleksibel, misalnya dokumen atau pasangan key-value. Contoh: MongoDB.</li><li><strong>Hierarkis:</strong> mengatur data seperti struktur pohon, dengan hubungan induk dan anak.</li><li><strong>Jaringan:</strong> memungkinkan satu data memiliki hubungan dengan beberapa data lain.</li></ul>
      <p>Jenis database dipilih sesuai kebutuhan aplikasi, bentuk data, dan cara data akan digunakan.</p>`
  },
  dbms: {
    title: "DBMS (Database Management System)",
    html: `
      <h3>Pengertian DBMS</h3>
      <p>DBMS adalah perangkat lunak yang digunakan untuk membuat, menyimpan, mengatur, dan mengakses database.</p>
      <h3>Contoh DBMS</h3>
      <ul><li>MySQL</li><li>PostgreSQL</li><li>Microsoft SQL Server</li><li>Oracle Database</li><li>SQLite</li></ul>
      <h3>Fungsi DBMS</h3>
      <p>DBMS membantu mengatur hak akses pengguna, menjaga konsistensi data, melakukan pencadangan, serta memproses permintaan data.</p>`
  },
  komponen: {
    title: "Komponen Database",
    html: `
      <h3>Istilah penting dalam tabel</h3>
      <ul><li><strong>Tabel:</strong> tempat menyimpan data yang tersusun dalam baris dan kolom.</li><li><strong>Field / kolom:</strong> bagian yang menunjukkan jenis informasi, misalnya Nama atau Kelas.</li><li><strong>Record / baris:</strong> satu kumpulan data lengkap tentang suatu objek.</li><li><strong>Primary key:</strong> kolom yang nilainya unik untuk membedakan setiap record.</li></ul>
      <div class="example-box"><strong>Contoh tabel Siswa:</strong><br>Field: NIS, Nama, Kelas.<br>Record: 1023, "Andi", "XI RPL 1".<br>Primary key: NIS, karena setiap siswa memiliki NIS berbeda.</div>`
  },
  sql: {
    title: "SQL Dasar",
    html: `
      <h3>Apa itu SQL?</h3>
      <p>SQL (Structured Query Language) adalah bahasa yang digunakan untuk berkomunikasi dengan database relasional.</p>
      <h3>Contoh perintah SQL</h3>
      <p>Misalnya terdapat tabel bernama <code>siswa</code>.</p>
      <pre><code>-- Menampilkan seluruh data
SELECT * FROM siswa;

-- Menambahkan data
INSERT INTO siswa (nis, nama, kelas)
VALUES (1024, 'Budi', 'XI RPL 1');

-- Mengubah data
UPDATE siswa
SET kelas = 'XI RPL 2'
WHERE nis = 1024;

-- Menghapus data
DELETE FROM siswa
WHERE nis = 1024;</code></pre>
      <p>Perintah di atas merupakan contoh pembelajaran. Perintah UPDATE dan DELETE sebaiknya menggunakan kondisi WHERE yang tepat agar hanya data yang dimaksud yang berubah atau terhapus.</p>`
  },
  relasi: {
    title: "Relasi Antar Tabel",
    html: `
      <h3>Apa itu relasi?</h3>
      <p>Relasi adalah hubungan antara satu tabel dengan tabel lain dalam database relasional. Hubungan ini biasanya dibuat menggunakan primary key dan foreign key.</p>
      <h3>Jenis hubungan</h3>
      <ul><li><strong>One to One (1:1):</strong> satu data berhubungan dengan satu data lain.</li><li><strong>One to Many (1:N):</strong> satu data dapat berhubungan dengan banyak data lain.</li><li><strong>Many to Many (M:N):</strong> banyak data pada satu tabel dapat berhubungan dengan banyak data pada tabel lain.</li></ul>
      <div class="example-box"><strong>Contoh:</strong> Satu kelas dapat memiliki banyak siswa. Tabel Kelas dan tabel Siswa dapat dihubungkan menggunakan ID_Kelas.</div>`
  }
};

const topicGrid = document.getElementById("topicGrid");
const detailSection = document.getElementById("detailSection");
const detailTitle = document.getElementById("detailTitle");
const detailContent = document.getElementById("detailContent");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

function openMaterial(key) {
  const material = materials[key];
  if (!material) return;
  detailTitle.textContent = material.title;
  detailContent.innerHTML = material.html;
  detailSection.hidden = false;
  detailSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => openMaterial(button.dataset.topic));
});

document.getElementById("backButton").addEventListener("click", () => {
  detailSection.hidden = true;
  document.getElementById("materi").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  document.querySelectorAll(".topic-card").forEach((card) => {
    const matches = card.dataset.title.toLowerCase().includes(keyword)
      || card.textContent.toLowerCase().includes(keyword);
    card.hidden = !matches;
    if (matches) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
