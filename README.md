# Antigravity CLI Companion - Tips & Tricks Web App

Aplikasi web interaktif ini dirancang khusus untuk mempermudah developer dalam memahami dan menguasai **Antigravity CLI (`agy`)**. Dibuat menggunakan HTML, CSS, dan Javascript murni dengan desain antarmuka (*UI*) modern, futuristik, dan responsif.

---

## 📂 Struktur Berkas

Proyek ini terstruktur sebagai berikut di dalam direktori `download/antigravity-cli`:

*   **`index.html`** - Menyusun tata letak utama, navigasi sidebar, simulator terminal, visual configurator, dan daftar pintasan keyboard.
*   **`style.css`** - Berisi desain modern bertema gelap (*dark mode*) dengan efek neon glow, kaca transparan (*glassmorphism*), dan animasi gelombang gravitasi dinamis.
*   **`app.js`** - Menangani seluruh logika interaktif aplikasi (simulator terminal TUI, penyaringan perintah, penyalinan teks, dan pembentuk file JSON otomatis).
*   **`README.md`** - Dokumentasi panduan penggunaan ini.

---

## ✨ Fitur Utama

### 1. Terminal TUI Simulator (Interaktif)
Mencoba pengalaman menggunakan CLI asli langsung dari browser Anda. Ketik perintah-perintah berikut di baris input:
*   `/help` - Memunculkan daftar perintah bantuan.
*   `/skills` - Menampilkan skill agen aktif (`antigravity-guide`).
*   `/context` - Melihat daftar berkas yang sedang dianalisis oleh agen.
*   `/mcp` - Menampilkan daftar server MCP dan fungsi tool-nya.
*   `/usage` - Melihat statistik konsumsi token Gemini API dan estimasi biaya.
*   `/diff` - Menampilkan visualisasi perubahan kode (*git diff*) dengan format warna.
*   `/btw <pertanyaan>` - Menanyakan pertanyaan kilat ke agen tanpa mengirim seluruh riwayat percakapan.
*   `/fast` - Mengaktifkan/menonaktifkan visualisasi ketikan cepat.
*   `/clear` - Membersihkan layar simulator terminal.
*   `/exit` - Mengakhiri sesi interaktif secara visual.

*Tips: Gunakan tombol panah atas (▲) dan bawah (▼) untuk melihat kembali riwayat perintah yang pernah Anda ketik.*

### 2. Visual Settings Configurator
Antigravity CLI dikonfigurasi melalui berkas `~/.gemini/antigravity-cli/settings.json`. Gunakan panel visual ini untuk:
*   Mengaktifkan sandbox terminal (`enableTerminalSandbox`).
*   Mengatur akses file di luar workspace (`allowNonWorkspaceAccess`).
*   Memilih tingkat kecepatan mengetik agen (`runningLightSpeed`).
*   Menentukan mode perizinan tool (`toolPermission`).
*   Melihat *live preview* perubahan kode JSON di sebelah kanan secara real-time.
*   Menyalin hasil JSON konfigurasi langsung dengan tombol **Copy JSON**.

### 3. Commands Explorer
Menyediakan katalog lengkap berisi lebih dari 30 perintah TUI Antigravity CLI yang didukung secara resmi. Dilengkapi dengan filter kategori (*Workspace*, *Session Control*, dan *Informasi*) serta kolom pencarian instan. Cukup klik pada kartu perintah untuk menyalinnya ke clipboard Anda.

### 4. Keyboard Shortcuts Reference
Panduan pintasan keyboard penting seperti tombol `ESC` untuk menutup menu aktif, `Ctrl+D` untuk keluar sesi, serta tombol arah navigasi visual.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini menggunakan teknologi web vanilla murni, sehingga tidak memerlukan kompilasi atau instalasi dependensi rumit.

### Metode A: Buka Langsung (Paling Cepat)
1. Buka folder `/data/data/com.termux/files/home/download/antigravity-cli` di pengelola file Anda.
2. Klik ganda pada berkas `index.html` untuk membukanya di browser web pilihan Anda.

### Metode B: Menjalankan Server Lokal HTTP
Jika Anda ingin menjalankannya lewat server web lokal di Termux:
1. Pindah ke folder proyek:
   ```bash
   cd /data/data/com.termux/files/home/download/antigravity-cli
   ```
2. Jalankan server HTTP bawaan Python:
   ```bash
   python -m http.server 8080
   ```
3. Buka peramban (browser) dan akses alamat:
   `http://localhost:8080`
