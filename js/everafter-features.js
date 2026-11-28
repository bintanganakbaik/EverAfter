/* EverAfter features: hapus kapsul aman + bahasa English / Bahasa Indonesia.
   Muat SETELAH script.js dan everafter-upgrade.js. Gaya tombol hapus ada di style.css. */
(() => {
    'use strict';

    const LANG_KEY = 'language';

    // Kamus EN -> ID. Kunci dicocokkan persis setelah spasi/baris baru dirapikan.
    const EN_ID = {
        // Navigasi & umum
        'Home': 'Beranda', 'My Capsules': 'Kapsul Saya', 'Archive': 'Arsip', 'The Archive': 'Arsip Kenangan',
        'Timeline': 'Linimasa', 'Settings': 'Pengaturan', 'The Unforgotten': 'Yang Tak Terlupakan',
        'Welcome.': 'Selamat datang.', 'Cancel': 'Batal', 'Delete': 'Hapus', 'Remove': 'Hapus', '← Back': '← Kembali',
        // Home & dashboard
        'Write something now.': 'Tulis sesuatu sekarang.', 'Seal it. Let time reveal it.': 'Segel. Biarkan waktu mengungkapnya.',
        'Some things are meant to find you later.': 'Ada hal-hal yang memang ditakdirkan untuk kau temukan nanti.',
        'CREATE CAPSULE': 'BUAT KAPSUL', '+ New Capsule': '+ Kapsul Baru', 'New Capsule': 'Kapsul Baru',
        'Opened and unsealed memories.': 'Kenangan yang telah terbuka.',
        'No active capsules. Create one to begin.': 'Belum ada kapsul aktif. Buat kapsul untuk memulai.',
        'Archive is empty.': 'Arsip masih kosong.', 'Created: ': 'Dibuat: ', 'Opens: ': 'Terbuka pada: ',
        'days remaining': 'hari lagi', 'Demo preview — not permanently unlocked': 'Pratinjau demo — belum terbuka secara permanen',
        'Opened on ': 'Dibuka pada ', 'UNLOCKED': 'TERBUKA', 'SEAL BROKEN': 'SEGEL RUSAK', 'SEALED': 'TERSEGEL',
        'Remove favorite': 'Hapus dari favorit', 'Add favorite': 'Tambahkan ke favorit', 'Untitled capsule': 'Kapsul tanpa judul',
        // Settings
        'Profile': 'Profil', 'Your Name': 'Nama Kamu', 'What should we call you?': 'Kamu ingin dipanggil apa?',
        'Save Profile': 'Simpan Profil', 'Appearance': 'Tampilan', 'Theme': 'Tema',
        'Light (Paper)': 'Terang (Kertas)', 'Dark (Plum Night)': 'Gelap (Malam Plum)',
        'Time Simulation (Demo Mode)': 'Simulasi Waktu (Mode Demo)',
        'Jump forward in time to demonstrate unlocking capsules without waiting.': 'Majukan waktu untuk melihat kapsul terbuka tanpa harus menunggu.',
        'Simulate Date & Time': 'Simulasikan Tanggal & Waktu', 'Start Simulation': 'Mulai Simulasi', 'Reset to Real Time': 'Kembali ke Waktu Nyata',
        'Data Management': 'Pengelolaan Data', 'Export your capsules to a JSON file to back them up, or import an existing backup.': 'Ekspor kapsul ke file JSON sebagai cadangan, atau impor cadangan yang sudah ada.',
        'Export Backup': 'Ekspor Cadangan', 'Import Backup': 'Impor Cadangan', 'Credits': 'Kredit', 'Project': 'Proyek',
        'Creator': 'Pembuat', 'Support and Idea': 'Dukungan dan Ide', 'Note': 'Catatan', 'App Version': 'Versi Aplikasi', 'Contact': 'Kontak',
        'Language': 'Bahasa', 'Language / Bahasa': 'Bahasa / Language', 'Choose the language used across the interface.': 'Pilih bahasa yang digunakan di seluruh antarmuka.',
        // Create: dasar
        'Create a Capsule': 'Buat Kapsul', 'The Basics': 'Dasar-dasar',
        'Capsule Title *': 'Judul Kapsul *', 'e.g., For Future Me, Before Graduation': 'mis. Untuk Aku di Masa Depan, Sebelum Lulus',
        'Unlock Date & Time *': 'Tanggal & Waktu Pembukaan *', 'Capsule Theme': 'Tema Kapsul',
        'Paper (Default)': 'Kertas (Bawaan)', 'Midnight': 'Tengah Malam', 'Sunset': 'Senja', 'Forest': 'Hutan', 'Ocean': 'Samudra',
        // Create: surat, gambar, lagu
        'The Letter': 'Surat', 'Write a message to the person you will become.': 'Tulis pesan untuk dirimu di masa depan.',
        'Dear future me...': 'Untuk aku di masa depan...',
        'Images (Local Storage)': 'Gambar (Penyimpanan Lokal)',
        'Attach a few photos. (Max 500KB total to prevent storage issues).': 'Lampirkan beberapa foto. (Maks. 500KB total agar penyimpanan tidak penuh).',
        'Click to select images': 'Klik untuk memilih gambar',
        'Top 3 Favorite Songs': 'Top 3 Lagu Favorit', 'What is the soundtrack of your life right now?': 'Apa soundtrack hidupmu saat ini?',
        '#1 Song': '#1 Lagu', '#2 Song': '#2 Lagu', '#3 Song': '#3 Lagu',
        'Title': 'Judul', 'Artist': 'Artis', 'Why this song? (Optional)': 'Kenapa lagu ini? (Opsional)',
        // Create: media sosial
        'Social Media Memories': 'Kenangan Media Sosial',
        'Remember the digital identities you had when this capsule was created.': 'Ingat identitas digitalmu saat kapsul ini dibuat.',
        'The digital identities you had when this capsule was created.': 'Identitas digital yang kamu miliki saat kapsul ini dibuat.',
        '+ Add Social Media Account': '+ Tambah Akun Media Sosial', 'Social Media Name': 'Nama Media Sosial',
        'Username or Profile Link': 'Username atau Tautan Profil', 'e.g. Instagram, TikTok, X': 'mis. Instagram, TikTok, X',
        '@username or profile URL': '@username atau URL profil', 'Remove social media account': 'Hapus akun media sosial',
        // Create: tujuan, pertanyaan, penutup
        'Goals & Predictions': 'Tujuan & Prediksi', 'Goals': 'Tujuan', 'Predictions': 'Prediksi',
        '+ Add Goal': '+ Tambah Tujuan', '+ Add Prediction': '+ Tambah Prediksi',
        'What do you want to achieve?': 'Apa yang ingin kamu capai?', 'What do you think will happen?': 'Menurutmu apa yang akan terjadi?',
        'A goal...': 'Sebuah tujuan...', 'A prediction...': 'Sebuah prediksi...',
        'Custom Questions': 'Pertanyaan Kustom', 'Ask yourself questions to see how your answers change over time.': 'Ajukan pertanyaan pada dirimu untuk melihat bagaimana jawabanmu berubah seiring waktu.',
        '+ Add Q&A': '+ Tambah T&J', 'Question (e.g., What am I afraid of right now?)': 'Pertanyaan (mis. Apa yang aku takutkan saat ini?)', 'Answer': 'Jawaban',
        'Final Words': 'Kata Terakhir', 'Short Message (Appears at the very end) *': 'Pesan Singkat (Muncul di bagian paling akhir) *',
        "e.g., Don't forget to smile.": 'mis. Jangan lupa tersenyum.',
        // Create: intro & indeks (disuntik upgrade.js)
        'A SMALL RECORD OF A REAL MOMENT': 'CATATAN KECIL DARI MOMEN NYATA', 'Make something your future self can open.': 'Buat sesuatu yang bisa dibuka dirimu di masa depan.',
        'There is no perfect way to remember. Start with what feels worth keeping.': 'Tidak ada cara sempurna untuk mengingat. Mulailah dari yang terasa layak disimpan.',
        'PERSONAL ARCHIVE': 'ARSIP PRIBADI', 'YOUR CAPSULE': 'KAPSULMU', 'SECTION INDEX': 'DAFTAR BAGIAN', 'Capsule sections': 'Bagian kapsul',
        // Kamera
        'Take a photo': 'Ambil foto', 'Camera access requires permission. Photos stay in this browser.': 'Kamera memerlukan izin. Foto tetap tersimpan di browser ini.',
        'LIVE CAPTURE': 'TANGKAPAN LANGSUNG', 'Keep this moment.': 'Abadikan momen ini.', 'Close camera': 'Tutup kamera',
        'Allow camera access to take a photo.': 'Izinkan akses kamera untuk mengambil foto.', 'Capture photo': 'Ambil foto',
        'Connecting to your camera…': 'Menghubungkan ke kameramu…', 'Ready when you are.': 'Siap kapan pun kamu siap.', 'Photo added to this capsule.': 'Foto ditambahkan ke kapsul ini.',
        // Modal
        'READY TO SEAL?': 'SIAP DISEGEL?', 'Once sealed, this capsule cannot normally be edited until its unlock date.': 'Setelah disegel, kapsul ini biasanya tidak bisa diedit sampai tanggal pembukaannya.',
        'GO BACK': 'KEMBALI', 'SEAL CAPSULE': 'SEGEL KAPSUL', 'BREAK THE SEAL?': 'BUKA SEGEL?',
        'Breaking the seal means opening this capsule before its intended time. It will be permanently marked as "Seal Broken".': 'Membuka segel berarti membuka kapsul sebelum waktunya. Kapsul akan ditandai permanen sebagai "Segel Rusak".',
        'KEEP SEALED': 'BIARKAN TERSEGEL', 'BREAK THE SEAL': 'BUKA SEGEL', 'DEMO MODE ACTIVE': 'MODE DEMO AKTIF',
        // Membaca kapsul
        'Created:': 'Dibuat:', 'Unlocks:': 'Terbuka pada:', 'Days': 'Hari', 'Hours': 'Jam', 'Minutes': 'Menit', 'Seconds': 'Detik',
        'Break Seal (Warning)': 'Buka Segel (Peringatan)', 'Written on': 'Ditulis pada', '• Opened on': '• Dibuka pada',
        'Memories': 'Kenangan', 'Favorite Songs': 'Lagu Favorit', 'Then vs. Now': 'Dulu vs. Sekarang',
        'Goal (Then)': 'Tujuan (Dulu)', 'Prediction (Then)': 'Prediksi (Dulu)', 'Now': 'Sekarang', 'Reflect on this now...': 'Renungkan hal ini sekarang...',
        'Q&A': 'T&J', 'Save My Current Answers': 'Simpan Jawaban Saya Saat Ini',
        // Timeline
        'Timeline is empty.': 'Linimasa masih kosong.', 'Seal your first capsule and it will appear here.': 'Segel kapsul pertamamu dan kapsul itu akan muncul di sini.',
        'capsules': 'kapsul', 'still sealed': 'masih tersegel', 'opened': 'terbuka', 'Opened': 'Terbuka', 'Demo preview': 'Pratinjau demo', 'Seal broken': 'Segel rusak',
        // Hapus kapsul
        'Delete capsule': 'Hapus kapsul', 'Delete archive': 'Hapus arsip',
        'Delete this capsule permanently? This cannot be undone.': 'Hapus kapsul ini secara permanen? Tindakan ini tidak bisa dibatalkan.',
        'Delete this archived memory permanently? This cannot be undone.': 'Hapus kenangan dalam arsip ini secara permanen? Tindakan ini tidak bisa dibatalkan.',
        'Capsules cannot be deleted while Demo Mode is active. Turn off Demo Mode first.': 'Kapsul tidak bisa dihapus saat Mode Demo aktif. Matikan Mode Demo terlebih dahulu.',
        'Capsule deleted permanently.': 'Kapsul berhasil dihapus secara permanen.',
        // Toast & pesan
        'Capsule sealed successfully.': 'Kapsul berhasil disegel.', 'Please enter a capsule title.': 'Masukkan judul kapsul.',
        'Unlock date must be in the future.': 'Tanggal pembukaan harus berada di masa depan.',
        'Saved data could not be loaded.': 'Data tersimpan tidak dapat dimuat.', 'Storage error. Storage might be full.': 'Kesalahan penyimpanan. Ruang penyimpanan mungkin penuh.',
        'Backup imported successfully.': 'Cadangan berhasil diimpor.', 'Invalid backup file.': 'File cadangan tidak valid.',
        'A capsule can contain up to 5 images. Remove one before adding another.': 'Satu kapsul dapat berisi maksimal 5 gambar. Hapus satu gambar sebelum menambahkan yang lain.',
        'Profile saved.': 'Profil disimpan.', 'Maximum 5 images allowed.': 'Maksimal 5 gambar.', "You've reached the limit of 5 active capsules.": 'Kamu telah mencapai batas 5 kapsul aktif.',
        'Reflections saved to archive.': 'Refleksi disimpan ke arsip.', 'No new reflections to save.': 'Tidak ada refleksi baru untuk disimpan.',
        'Seal broken.': 'Segel dibuka.', 'Incorrect password.': 'Kata sandi salah.', 'Demo Mode cancelled.': 'Mode Demo dibatalkan.',
        'Please select a simulated time.': 'Pilih waktu simulasi.', 'Invalid simulated time.': 'Waktu simulasi tidak valid.',
        'Time simulation activated.': 'Simulasi waktu diaktifkan.', 'Returned to real time.': 'Kembali ke waktu nyata.', 'Capsule not found.': 'Kapsul tidak ditemukan.',
        // Unforgotten
        'A LETTER FROM YOUR FORMER SELF': 'SURAT DARI DIRIMU DI MASA LALU',
        'Meet the person you were when you sealed these memories.': 'Temui dirimu yang dulu saat menyegel kenangan ini.',
        'FIELD NOTES / 01': 'CATATAN LAPANGAN / 01',
        'Old predictions. Unfinished plans. Questions you once cared enough to ask. This is not a gallery of the past — it is a conversation with it.': 'Prediksi lama. Rencana yang belum selesai. Pertanyaan yang dulu penting bagimu. Ini bukan galeri masa lalu — ini percakapan dengannya.',
        'NOTHING LOST. NOT YET.': 'BELUM ADA YANG HILANG.', 'Your future self is waiting.': 'Dirimu di masa depan sedang menunggu.',
        'Once a time capsule has opened, its old thoughts will find a home here. Until then, keep writing honestly.': 'Setelah kapsul waktu terbuka, pikiran lamamu akan tersimpan di sini. Sampai saat itu tiba, teruslah menulis dengan jujur.',
        'Create a capsule': 'Buat kapsul', 'GOALS YOU LEFT HERE': 'TUJUAN YANG KAMU TINGGALKAN',
        'PREDICTIONS FROM THEN': 'PREDIKSI DARI MASA LALU', 'QUESTIONS YOU ASKED': 'PERTANYAAN YANG PERNAH KAMU AJUKAN',
        'A NOTE FROM THEN': 'CATATAN DARI MASA LALU', 'Revisit the full capsule': 'Buka kembali kapsul lengkap',
        'This capsule holds a memory, but no reflection fields to revisit.': 'Kapsul ini menyimpan kenangan, tetapi tidak memiliki bagian refleksi untuk ditinjau kembali.'
    };
    const ID_EN = Object.fromEntries(Object.entries(EN_ID).map(([en, id]) => [id, en]));

    // Pola dengan angka/tanggal: [regex EN, templat ID, regex ID, templat EN]
    const PATTERNS = [
        [/^Active capsules: (\d+)\/(\d+)$/, 'Kapsul aktif: $1/$2', /^Kapsul aktif: (\d+)\/(\d+)$/, 'Active capsules: $1/$2'],
        [/^(\d+) days remaining$/, '$1 hari lagi', /^(\d+) hari lagi$/, '$1 days remaining'],
        [/^Welcome back, (.+)\.$/, 'Selamat datang kembali, $1.', /^Selamat datang kembali, (.+)\.$/, 'Welcome back, $1.'],
        [/^Unlocks (.+)$/, 'Terbuka pada $1', /^Terbuka pada (.+)$/, 'Unlocks $1'],
        [/^Sealed (.+)$/, 'Disegel $1', /^Disegel (.+)$/, 'Sealed $1'],
        [/^(\d+) capsule\(s\) just unlocked!$/, '$1 kapsul baru saja terbuka!', /^(\d+) kapsul baru saja terbuka!$/, '$1 capsule(s) just unlocked!'],
        [/^Opened on (.+)$/, 'Dibuka pada $1', /^Dibuka pada (.+)$/, 'Opened on $1']
    ];

    const app = () => window.app;
    const getLanguage = () => (app()?.data?.settings?.[LANG_KEY] === 'id' ? 'id' : 'en');

    const translate = value => {
        const toId = getLanguage() === 'id';
        const dict = toId ? EN_ID : ID_EN;
        const raw = value.trim();
        if (!raw) return value;
        const key = raw.replace(/\s+/g, ' ');
        const hit = dict[key] ?? dict[`${key} `];
        if (hit) return value.replace(raw, hit);
        for (const [reEn, tId, reId, tEn] of PATTERNS) {
            const re = toId ? reEn : reId;
            if (re.test(key)) return value.replace(raw, key.replace(re, toId ? tId : tEn));
        }
        return value;
    };

    // Teks buatan pengguna tidak boleh diterjemahkan.
    const SKIP = 'script, style, textarea, input, select, code, pre, .letter-content, .final-message, #read-letter, #read-short-message, .ea-memory-fragments blockquote, .ea-memory-fragments li, .ea-memory-closing, .capsule-card h3, .timeline-item strong, .song-row, #read-social-accounts, .ea-unforgotten-card > h2, .tl-card strong';

    function shouldSkipTextNode(node) {
        const parent = node.parentElement;
        return !parent || !!parent.closest(SKIP);
    }

    function translateDOM(root = document.body) {
        if (!root) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(node => {
            if (shouldSkipTextNode(node)) return;
            const next = translate(node.nodeValue || '');
            if (next !== node.nodeValue) node.nodeValue = next;
        });
        ['placeholder', 'aria-label', 'title'].forEach(attr => {
            root.querySelectorAll?.(`[${attr}]`).forEach(el => {
                const current = el.getAttribute(attr);
                const next = translate(current);
                if (next !== current) el.setAttribute(attr, next);
            });
        });
        root.querySelectorAll?.('option').forEach(el => {
            const next = translate(el.textContent || '');
            if (next !== el.textContent) el.textContent = next;
        });
    }

    function setLanguage(language) {
        const instance = app();
        if (!instance?.data?.settings) return;
        instance.data.settings[LANG_KEY] = language === 'id' ? 'id' : 'en';
        instance.saveData?.();
        document.documentElement.lang = language === 'id' ? 'id' : 'en';
        const select = document.getElementById('ea-language-select');
        if (select) select.value = instance.data.settings[LANG_KEY];
        translateDOM();
        // Render ulang agar label dinamis memakai bahasa terpilih.
        instance.renderDashboard?.();
        instance.renderArchive?.();
        instance.renderTimeline?.();
        translateDOM();
    }

    function addLanguageSetting() {
        const settings = document.getElementById('view-settings');
        if (!settings || document.getElementById('ea-language-select')) return;
        const section = document.createElement('div');
        section.className = 'form-section ea-language-section';
        section.innerHTML = `
            <h2>Language / Bahasa</h2>
            <p class="text-muted mb-4">Choose the language used across the interface.</p>
            <div class="input-group">
                <label for="ea-language-select">Language / Bahasa</label>
                <select id="ea-language-select" aria-label="Language">
                    <option value="en">English</option>
                    <option value="id">Bahasa Indonesia</option>
                </select>
            </div>`;
        const appearance = Array.from(settings.querySelectorAll('.form-section')).find(el => /Appearance|Tampilan/.test(el.textContent));
        if (appearance) appearance.insertAdjacentElement('afterend', section);
        else settings.appendChild(section);
        const select = section.querySelector('select');
        select.value = getLanguage();
        select.addEventListener('change', () => setLanguage(select.value));
    }

    function addDeleteButton(card, capsule) {
        if (!card || !capsule || card.querySelector('.ea-delete-capsule')) return card;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'ea-delete-capsule';
        button.innerHTML = '<svg class="ui-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v6M14 11v6"/></svg>';
        const label = getLanguage() === 'id' ? 'Hapus kapsul' : 'Delete capsule';
        button.setAttribute('aria-label', label);
        button.title = label;
        button.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();
            const instance = app();
            if (!instance) return;
            const id = getLanguage() === 'id';
            if (instance.data?.settings?.demoMode) {
                window.alert(id
                    ? 'Kapsul tidak bisa dihapus saat Mode Demo aktif. Matikan Mode Demo terlebih dahulu.'
                    : 'Capsules cannot be deleted while Demo Mode is active. Turn off Demo Mode first.');
                return;
            }
            const archived = capsule.status !== 'sealed';
            const message = id
                ? (archived ? 'Hapus kenangan dalam arsip ini secara permanen? Tindakan ini tidak bisa dibatalkan.' : 'Hapus kapsul ini secara permanen? Tindakan ini tidak bisa dibatalkan.')
                : (archived ? 'Delete this archived memory permanently? This cannot be undone.' : 'Delete this capsule permanently? This cannot be undone.');
            if (!window.confirm(message)) return;
            instance.data.capsules = instance.data.capsules.filter(item => item.id !== capsule.id);
            instance.saveData?.();
            if (instance.state?.activeCapsuleId === capsule.id) instance.state.activeCapsuleId = null;
            instance.renderDashboard?.();
            instance.renderArchive?.();
            instance.renderTimeline?.();
            instance.showToast?.(id ? 'Kapsul berhasil dihapus secara permanen.' : 'Capsule deleted permanently.');
            translateDOM();
        });
        card.appendChild(button);
        return card;
    }

    function installDeleteFeature() {
        const instance = app();
        if (!instance || instance.__eaDeleteFeatureInstalled || typeof instance.createCapsuleCard !== 'function') return;
        const original = instance.createCapsuleCard;
        instance.createCapsuleCard = function (capsule) {
            return addDeleteButton(original.call(this, capsule), capsule);
        };
        instance.__eaDeleteFeatureInstalled = true;
        document.querySelectorAll('.capsule-card').forEach(card => {
            const title = card.querySelector('h3')?.textContent;
            const capsule = instance.data.capsules.find(item => (item.title || 'Untitled capsule') === title);
            if (capsule) addDeleteButton(card, capsule);
        });
    }

    function init() {
        const instance = app();
        if (!instance) return;
        if (!instance.data.settings) instance.data.settings = {};
        if (!instance.data.settings[LANG_KEY]) instance.data.settings[LANG_KEY] = 'en';
        addLanguageSetting();
        installDeleteFeature();
        document.documentElement.lang = getLanguage() === 'id' ? 'id' : 'en';
        translateDOM();

        // Terjemahkan hanya node yang berubah, bukan seluruh body, agar countdown tidak membebani.
        let queued = false;
        const observer = new MutationObserver(() => {
            installDeleteFeature();
            if (queued) return;
            queued = true;
            requestAnimationFrame(() => { queued = false; translateDOM(); });
        });
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(init, 0), { once: true });
    else setTimeout(init, 0);
})();
