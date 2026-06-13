// ==========================================
// 1. NAVIGATION & GENERAL INTERACTIVE SCRIPT
// ==========================================

// Scroll Progress Tracking & Active Navigation Highlights
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scrollProgressBar');
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progressPercentage = (window.scrollY / totalHeight) * 100;
    scrollProgress.style.width = progressPercentage + '%';

    // Track active section and update navbar active states
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const drawerLinks = document.querySelectorAll('.drawer-links a');
    
    let currentSectionId = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Check if section is currently active in the viewport
        if (window.scrollY >= (sectionTop - 150)) {
            currentSectionId = section.getAttribute('id');
        }
    });

    const updateActiveLink = (links) => {
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    updateActiveLink(navLinks);
});

// Mobile Drawer Menu Functionality
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const drawerLinks = document.querySelectorAll('.drawer-link');
const drawerBackdrop = document.getElementById('drawerBackdrop');

mobileMenuBtn.addEventListener('click', () => {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('active');
});

closeDrawerBtn.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('active');
});

drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        drawerBackdrop.classList.remove('active');
    });
});

drawerBackdrop.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('active');
});

// Academic Tabs switcher (Rumusan, Tujuan, Manfaat)
function switchAcademicTab(tabName) {
    const tabs = document.querySelectorAll('.academic-tabs .tab-btn');
    const contents = document.querySelectorAll('.academic-tab-content');

    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('onclick').includes(tabName)) {
            tab.classList.add('active');
        }
    });

    contents.forEach(content => {
        content.classList.remove('active');
        if (content.id === `tab-${tabName}`) {
            content.classList.add('active');
        }
    });
}

// FAQ Accordion Toggle
function toggleFaq(faqItem) {
    const allFaqs = document.querySelectorAll('.faq-item');
    const isActive = faqItem.classList.contains('active');

    allFaqs.forEach(item => {
        item.classList.remove('active');
    });

    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Download PDF Research Summary Simulation
const handlePdfDownload = () => {
    Swal.fire({
        title: 'Unduh Ringkasan Skripsi?',
        text: 'Ini adalah blueprint simulasi. Anda akan mengunduh file draf ringkasan proposal penelitian (.pdf).',
        icon: 'question',
        background: '#111827',
        color: '#F8FAFC',
        showCancelButton: true,
        confirmButtonColor: '#22D3EE',
        cancelButtonColor: '#EF4444',
        confirmButtonText: 'Ya, Unduh!',
        cancelButtonText: 'Batal',
        customClass: {
            popup: 'glass-card border-glow'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Pengunduhan Berhasil!',
                html: '<p>Mengunduh file: <strong>Ringkasan_Skripsi_UTAUT2_AI_Assistant.pdf</strong></p><p class="text-gray small mt-2">Catatan: Karena ini adalah website draf blueprint, unduhan dijalankan dalam mode simulasi.</p>',
                icon: 'success',
                background: '#111827',
                color: '#F8FAFC',
                confirmButtonColor: '#A78BFA'
            });

            // Simulate file download by creating a fake text file containing thesis metadata
            const element = document.createElement('a');
            const fileContent = `
============================================================
DRAF RINGKASAN SKRIPSI - EVALUASI AI ASSISTANT (UTAUT2)
============================================================
Judul: Penerapan Model UTAUT2 untuk Mengevaluasi Tingkat Penerimaan Masyarakat terhadap Penggunaan AI Assistant Gratis dalam Pengelolaan Jadwal Harian

Mahasiswa: Muhamad [Nama Anda]
NIM: [Nomor Induk Mahasiswa Anda]
Universitas: Universitas [Nama Kampus Anda]
Tahun: 2026

ABSTRAK:
Penelitian ini bertujuan untuk menganalisis faktor-faktor yang memengaruhi adopsi dan penerimaan masyarakat terhadap penggunaan AI Assistant gratis (seperti ChatGPT, Google Gemini) dalam membantu manajemen jadwal harian personal. Teori yang digunakan sebagai fondasi evaluasi adalah Unified Theory of Acceptance and Use of Technology 2 (UTAUT2) dengan sembilan variabel kunci. Pengolahan data kuantitatif menggunakan metode korelasi dan regresi berganda PLS-SEM dengan SmartPLS.

TEMUAN AWAL (SIMULASI):
1. Kebiasaan (Habit) adalah prediktor terkuat (B = 0.385) terhadap Niat Perilaku (Behavioral Intention).
2. Ekspektasi Kinerja (Performance Expectancy) memengaruhi adopsi secara signifikan (B = 0.291) karena asisten cerdas terbukti menghemat waktu pengelolaan waktu.
3. Nilai Harga (Price Value) bernilai rata-rata 4.62/5.00 karena akses yang gratis meruntuhkan barrier biaya pembelian lisensi software.

Status Dokumen: Blueprint Akademik Valid.
            `;
            element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(fileContent));
            element.setAttribute('download', 'Ringkasan_Skripsi_UTAUT2_AI_Assistant_Simulasi.txt');
            element.style.display = 'none';
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
        }
    });
};

document.getElementById('btnDownloadSummary').addEventListener('click', handlePdfDownload);
document.getElementById('btnDownloadSummaryMobile').addEventListener('click', handlePdfDownload);


// ==========================================
// 2. AI ASSISTANT CHAT BOT & CALENDAR SIMULATOR
// ==========================================

const chatMessages = document.getElementById('chatMessages');
const calendarTimeline = document.getElementById('calendarTimeline');
const currentSimulatedDay = document.getElementById('currentSimulatedDay');

const scenarioData = {
    kuliah: {
        title: "Senin, Hari Kuliah & Belajar",
        userPrompt: "AI, buatkan jadwal belajar dan kuliah saya untuk besok Senin secara efektif.",
        aiResponse: "Tentu! Saya sudah menyusun jadwal hari Senin Anda dengan seimbang. Saya membagi waktu antara kuliah tatap muka di pagi hari, disusul makan siang, sesi belajar mandiri terfokus (Time Blocking) di sore hari untuk membaca paper skripsi, dan diakhiri dengan pengerjaan tugas kuesioner di malam hari. Semua tugas telah terintegrasi di kalender harian Anda di sebelah kanan.",
        calendar: [
            { time: "07:30 - 08:30", title: "Persiapan & Review Materi", desc: "Membaca slide materi sebelum perkuliahan dimulai.", type: "study" },
            { time: "09:00 - 11:30", title: "Kuliah: Metode Penelitian", desc: "Perkuliahan tatap muka di Ruang Kelas 3.2.", type: "class" },
            { time: "11:30 - 13:00", title: "Istirahat & Makan Siang", desc: "Istirahat di kantin fakultas bersama rekan mahasiswa.", type: "" },
            { time: "13:00 - 15:30", title: "Belajar Mandiri: Jurnal UTAUT2", desc: "Membaca dan merangkum 3 paper internasional terkait UTAUT2.", type: "study" },
            { time: "19:30 - 21:30", title: "Tugas Skripsi: Desain Kuesioner", desc: "Menyusun butir pertanyaan Skala Likert di Google Form.", type: "study" }
        ]
    },
    rapat: {
        title: "Rabu, Kolaborasi & Olahraga",
        userPrompt: "AI, atur jadwal saya besok Rabu. Saya ada diskusi kelompok, rapat panitia, dan ingin olahraga sore.",
        aiResponse: "Baik! Ini adalah rancangan aktivitas hari Rabu Anda. Diskusi kelompok diletakkan sebelum makan siang untuk performa diskusi maksimal. Rapat kerja organisasi diletakkan di sore hari, dilanjutkan langsung dengan olahraga lari sore guna menjaga kebugaran tubuh Anda. Terakhir, ada evaluasi notulensi singkat di malam hari.",
        calendar: [
            { time: "10:00 - 12:00", title: "Diskusi Kelompok", desc: "Membahas tinjauan pustaka bab 2 dengan kelompok studi.", type: "study" },
            { time: "12:00 - 13:30", title: "Istirahat & Sholat", desc: "Istirahat siang dan makan di area kampus.", type: "" },
            { time: "14:00 - 16:00", title: "Rapat Kerja Panitia Seminar", desc: "Rapat koordinasi persiapan pembicara seminar di sekretariat.", type: "meeting" },
            { time: "16:30 - 18:00", title: "Kebugaran: Lari Sore", desc: "Jogging 5k di trek lari luar ruangan kampus untuk melepas penat.", type: "sports" },
            { time: "20:00 - 21:00", title: "Evaluasi & Notulensi", desc: "Merangkum kesepakatan rapat kerja sore tadi ke google drive.", type: "meeting" }
        ]
    },
    hybrid: {
        title: "Jumat, Kuliah & Freelance",
        userPrompt: "AI, saya besok Jumat ada kuliah satu matkul, kerja freelance coding proyek, dan lanjut revisi skripsi.",
        aiResponse: "Siap, jadwal Jumat produktif Anda telah selesai dirancang! Kuliah pagi ditempatkan sebagai agenda utama. Sesi fokus pekerjaan sampingan freelance diletakkan di siang-sore hari. Terakhir, porsi malam digunakan untuk revisi skripsi berdasarkan catatan dosen pembimbing Anda agar progres tetap berjalan.",
        calendar: [
            { time: "08:30 - 10:30", title: "Kuliah: Pemrograman Web Lanjut", desc: "Praktikum membuat API terintegrasi di laboratorium.", type: "class" },
            { time: "11:00 - 14:00", title: "Freelance: Coding Proyek Klien", desc: "Menyelesaikan mockup frontend klien Web3. (Terpotong Istirahat Sholat Jumat)", type: "meeting" },
            { time: "15:30 - 17:30", title: "Analisis Data Statistik", desc: "Menguji validitas instrumen dengan SPSS/SmartPLS.", type: "study" },
            { time: "19:30 - 21:30", title: "Revisi Skripsi: Landasan Teori", desc: "Memperbaiki penulisan sitasi bab 2 skripsi.", type: "study" }
        ]
    }
};

let simulatorTyping = false;

function sendSimulatedPrompt(scenarioKey) {
    if (simulatorTyping) return; // Prevent spamming during animation
    
    simulatorTyping = true;
    const data = scenarioData[scenarioKey];
    
    // Clear chat and calendar initial states if any
    chatMessages.innerHTML = '';
    calendarTimeline.innerHTML = `
        <div class="timeline-empty-state">
            <div class="pulse-circle"><i class="fa-solid fa-spinner fa-spin"></i></div>
            <p>AI sedang memproses permintaan dan menyinkronkan kalender harian Anda...</p>
        </div>
    `;

    // 1. Render User Message
    setTimeout(() => {
        const userBubble = document.createElement('div');
        userBubble.className = 'message user-msg';
        userBubble.textContent = data.userPrompt;
        chatMessages.appendChild(userBubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 300);

    // 2. Render AI Typing Indicator
    setTimeout(() => {
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'message ai-msg typing-indicator-bubble';
        typingIndicator.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        chatMessages.appendChild(typingIndicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Add style for typing indicator on the fly
        if (!document.getElementById('typing-indicator-style')) {
            const style = document.createElement('style');
            style.id = 'typing-indicator-style';
            style.innerHTML = `
                .typing-indicator-bubble { display: flex; gap: 4px; align-items: center; padding: 12px 16px !important; }
                .typing-dot { width: 6px; height: 6px; background: var(--accent-cyan); border-radius: 50%; display: inline-block; animation: typingBounce 1.4s infinite ease-in-out both; }
                .typing-dot:nth-child(1) { animation-delay: -0.32s; }
                .typing-dot:nth-child(2) { animation-delay: -0.16s; }
                @keyframes typingBounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1.0); } }
            `;
            document.head.appendChild(style);
        }
    }, 1500);

    // 3. Render AI Actual Response & Update Calendar
    setTimeout(() => {
        // Remove typing indicator
        const typingBubble = document.querySelector('.typing-indicator-bubble');
        if (typingBubble) typingBubble.remove();

        // Add AI message
        const aiBubble = document.createElement('div');
        aiBubble.className = 'message ai-msg';
        aiBubble.textContent = data.aiResponse;
        chatMessages.appendChild(aiBubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Update calendar day title
        currentSimulatedDay.textContent = data.title;

        // Render Calendar items
        calendarTimeline.innerHTML = '';
        data.calendar.forEach(item => {
            const calElement = document.createElement('div');
            calElement.className = 'cal-item';
            
            let classModifier = '';
            if (item.type === 'study') classModifier = 'study';
            else if (item.type === 'class') classModifier = 'class';
            else if (item.type === 'sports') classModifier = 'sports';
            else if (item.type === 'meeting') classModifier = 'meeting';

            calElement.innerHTML = `
                <div class="cal-time">${item.time}</div>
                <div class="cal-content ${classModifier}">
                    <div class="cal-title">${item.title}</div>
                    <div class="cal-desc">${item.desc}</div>
                </div>
            `;
            calendarTimeline.appendChild(calElement);
        });

        simulatorTyping = false;
    }, 3500);
}


// ==========================================
// 3. UTAUT2 VARIABLE DETAILS (SWEETALERT POPUPS)
// ==========================================

const variableDetails = {
    pe: {
        title: 'Performance Expectancy (PE)',
        tag: 'Ekspektasi Kinerja',
        definition: 'Sejauh mana seorang individu meyakini bahwa menggunakan sistem / teknologi akan membantu dia untuk memperoleh keuntungan dalam kinerja pekerjaan.',
        relevance: 'Pengguna merasa AI Assistant gratis mempermudah perumusan agenda, merapikan prioritas tugas kuliah, dan mengefektifkan pembagian waktu tanpa hambatan teknis manual.',
        hypothesis: 'H1: PE berpengaruh positif terhadap Behavioral Intention (BI).',
        score: 'Rata-rata Kuesioner: 4.12 / 5.00'
    },
    ee: {
        title: 'Effort Expectancy (EE)',
        tag: 'Ekspektasi Usaha',
        definition: 'Tingkat kemudahan yang dikaitkan dengan penggunaan sistem atau teknologi oleh konsumen.',
        relevance: 'Interaksi berbasis percakapan alami (Chat Bot) membuat pembuatan jadwal terasa sangat mudah tanpa membutuhkan keahlian programming atau sintaks yang rumit.',
        hypothesis: 'H2: EE berpengaruh positif terhadap Behavioral Intention (BI).',
        score: 'Rata-rata Kuesioner: 4.45 / 5.00'
    },
    si: {
        title: 'Social Influence (SI)',
        tag: 'Pengaruh Sosial',
        definition: 'Sejauh mana konsumen merasakan bahwa orang lain yang dianggap penting (keluarga, teman, dosen) meyakini mereka harus menggunakan teknologi tersebut.',
        relevance: 'Adanya tren sharing prompt AI di media sosial serta rekomendasi teman sejawat kuliah yang memicu individu lain untuk ikut mencoba menyusun jadwal harian mereka dengan AI.',
        hypothesis: 'H3: SI berpengaruh positif terhadap Behavioral Intention (BI).',
        score: 'Rata-rata Kuesioner: 3.82 / 5.00'
    },
    fc: {
        title: 'Facilitating Conditions (FC)',
        tag: 'Kondisi Fasilitas',
        definition: 'Kondisi lingkungan dan infrastruktur yang tersedia untuk membantu kemudahan konsumen dalam menggunakan teknologi.',
        relevance: 'Ketersediaan perangkat smartphone/laptop personal yang memadai serta koneksi jaringan internet yang stabil di area rumah atau kampus.',
        hypothesis: 'H4: FC berpengaruh positif terhadap Behavioral Intention (BI). <br>H8: FC berpengaruh positif langsung terhadap Use Behavior (UB).',
        score: 'Rata-rata Kuesioner: 4.05 / 5.00'
    },
    hm: {
        title: 'Hedonic Motivation (HM)',
        tag: 'Motivasi Hedonis',
        definition: 'Kesenangan atau hiburan yang diperoleh dari penggunaan suatu teknologi, yang menjadi pendorong penting adopsi konsumen.',
        relevance: 'Kepuasan mental saat menguji kreativitas prompt AI, merasa takjub dengan kecepatan respons bot scheduler, serta kepuasan visual melihat jadwal tersusun rapi.',
        hypothesis: 'H5: HM berpengaruh positif terhadap Behavioral Intention (BI).',
        score: 'Rata-rata Kuesioner: 3.95 / 5.00'
    },
    pv: {
        title: 'Price Value (PV)',
        tag: 'Nilai Harga',
        definition: 'Trade-off kognitif konsumen antara manfaat teknologi dibandingkan dengan biaya moneter yang dikeluarkan untuk menggunakannya.',
        relevance: 'Karena AI Assistant bersifat <strong>Gratis (Rp 0)</strong>, pengguna merasakan nilai harga yang sangat luar biasa tinggi karena kegunaan premium dapat diakses tanpa biaya lisensi bulanan.',
        hypothesis: 'H6: PV berpengaruh positif terhadap Behavioral Intention (BI).',
        score: 'Rata-rata Kuesioner: 4.62 / 5.00 (Skor Tertinggi)'
    },
    ht: {
        title: 'Habit (HT)',
        tag: 'Kebiasaan',
        definition: 'Sejauh mana orang cenderung melakukan perilaku secara otomatis karena adanya pembelajaran berulang dalam jangka waktu tertentu.',
        relevance: 'Kebiasaan harian di mana sebelum memulai aktivitas pagi hari atau saat merencanakan tugas mingguan, pengguna secara refleks membuka AI Assistant untuk meminta bantuan penjadwalan.',
        hypothesis: 'H7: HT berpengaruh positif terhadap Behavioral Intention (BI). <br>H9: HT berpengaruh positif langsung terhadap Use Behavior (UB).',
        score: 'Rata-rata Kuesioner: 3.75 / 5.00'
    },
    bi: {
        title: 'Behavioral Intention (BI)',
        tag: 'Minat Perilaku',
        definition: 'Tingkat keinginan sadar atau kekuatan niat konsumen untuk mengadopsi atau terus menggunakan teknologi di masa depan.',
        relevance: 'Keinginan kuat masyarakat pengguna untuk terus mempertahankan AI Assistant gratis sebagai alat bantu utama manajemen jadwal harian mereka.',
        hypothesis: 'H10: BI berpengaruh positif langsung terhadap Use Behavior (UB).',
        score: 'Rata-rata Kuesioner: 4.28 / 5.00'
    },
    ub: {
        title: 'Use Behavior (UB)',
        tag: 'Perilaku Penggunaan',
        definition: 'Tindakan atau perilaku nyata konsumen dalam mengoperasikan teknologi secara aktual (frekuensi dan durasi penggunaan).',
        relevance: 'Seberapa sering (misal: setiap hari, 3 kali seminggu) dan seberapa mendalam pengguna secara nyata mengandalkan AI Assistant dalam mengelola to-do list harian.',
        hypothesis: 'Variabel Target Akhir dari penelitian UTAUT2.',
        score: 'Rata-rata Kuesioner: 4.15 / 5.00'
    }
};

function showVariableDetail(varKey) {
    const data = variableDetails[varKey];
    Swal.fire({
        title: `<span class="text-cyan">${data.title}</span>`,
        html: `
            <div class="text-start mt-3" style="font-family: var(--font-body); font-size: 0.92rem; line-height: 1.6;">
                <div class="mb-3">
                    <span class="badge-tag" style="margin-bottom: 8px;">${data.tag}</span>
                    <p class="text-white"><strong>Definisi Teoretis:</strong><br>${data.definition}</p>
                </div>
                <div class="mb-3">
                    <p class="text-gray"><strong>Relevansi terhadap AI Assistant Gratis:</strong><br>${data.relevance}</p>
                </div>
                <div class="mb-3" style="border-top: 1px solid var(--border-glass); padding-top: 12px;">
                    <p class="text-purple"><strong>Hipotesis Hubungan:</strong><br>${data.hypothesis}</p>
                </div>
                <div style="background: rgba(34, 211, 238, 0.05); padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(34, 211, 238, 0.1);">
                    <p class="text-cyan mb-0" style="font-weight: 600;"><i class="fa-solid fa-square-poll-vertical me-1"></i> ${data.score}</p>
                </div>
            </div>
        `,
        icon: 'info',
        background: '#111827',
        color: '#F8FAFC',
        confirmButtonColor: '#22D3EE',
        confirmButtonText: 'Tutup Detail',
        customClass: {
            popup: 'glass-card border-glow'
        }
    });
}


// ==========================================
// 4. INTERACTIVE SVG RESEARCH FRAMEWORK
// ==========================================

const hypothesisMap = {
    pe: { paths: ['#path-pe'], labels: ['#lbl-pe'], desc: '<strong>H1 (+):</strong> Ekspektasi Kinerja (Performance Expectancy) berpengaruh positif signifikan terhadap Minat Perilaku (BI) adopsi AI Assistant.' },
    ee: { paths: ['#path-ee'], labels: ['#lbl-ee'], desc: '<strong>H2 (+):</strong> Ekspektasi Usaha (Effort Expectancy) berpengaruh positif signifikan terhadap Minat Perilaku (BI) adopsi AI Assistant.' },
    si: { paths: ['#path-si'], labels: ['#lbl-si'], desc: '<strong>H3 (+):</strong> Pengaruh Sosial (Social Influence) berpengaruh positif signifikan terhadap Minat Perilaku (BI) adopsi AI Assistant.' },
    fc: { paths: ['#path-fc', '#path-fc-ub'], labels: ['#lbl-fc', '#lbl-fc-ub'], desc: '<strong>H4 (+) & H8 (+):</strong> Kondisi Fasilitas (Facilitating Conditions) berpengaruh positif signifikan terhadap Minat Perilaku (BI) dan memiliki dampak langsung positif terhadap Perilaku Penggunaan Aktual (Use Behavior).' },
    hm: { paths: ['#path-hm'], labels: ['#lbl-hm'], desc: '<strong>H5 (+):</strong> Motivasi Hedonis (Hedonic Motivation) berpengaruh positif signifikan terhadap Minat Perilaku (BI) adopsi AI Assistant.' },
    pv: { paths: ['#path-pv'], labels: ['#lbl-pv'], desc: '<strong>H6 (+):</strong> Nilai Harga (Price Value) berpengaruh positif signifikan terhadap Minat Perilaku (BI) adopsi AI Assistant gratis.' },
    ht: { paths: ['#path-ht', '#path-ht-ub'], labels: ['#lbl-ht', '#lbl-ht-ub'], desc: '<strong>H7 (+) & H9 (+):</strong> Kebiasaan (Habit) berpengaruh positif signifikan terhadap Minat Perilaku (BI) dan memiliki dampak langsung positif terhadap Perilaku Penggunaan Aktual (Use Behavior).' },
    bi: { paths: ['#path-bi-ub'], labels: ['#lbl-bi-ub'], desc: '<strong>H10 (+):</strong> Minat Perilaku (Behavioral Intention) berpengaruh positif signifikan secara langsung terhadap Perilaku Penggunaan Aktual (Use Behavior).' },
    ub: { paths: ['#path-fc-ub', '#path-ht-ub', '#path-bi-ub'], labels: ['#lbl-fc-ub', '#lbl-ht-ub', '#lbl-bi-ub'], desc: '<strong>Variabel Target:</strong> Perilaku Penggunaan Aktual (Use Behavior) dipengaruhi secara langsung oleh Kondisi Fasilitas (FC), Kebiasaan (HT), dan Minat Perilaku (BI).' }
};

function highlightHypothesis(varName) {
    const data = hypothesisMap[varName];
    if (!data) return;

    // Reset all paths and labels first
    resetHypothesis();

    // Highlight specific paths and labels
    data.paths.forEach(selector => {
        const el = document.querySelector(selector);
        if (el) el.classList.add('active');
    });

    data.labels.forEach(selector => {
        const el = document.querySelector(selector);
        if (el) el.classList.add('active');
    });

    // Update Caption text
    const captionEl = document.getElementById('frameworkCaption');
    captionEl.innerHTML = `<i class="fa-solid fa-circle-check text-cyan me-2 animate-pulse"></i><span>${data.desc}</span>`;
}

function resetHypothesis() {
    const paths = document.querySelectorAll('.hyp-path');
    const labels = document.querySelectorAll('.hyp-text');
    
    paths.forEach(path => path.classList.remove('active'));
    labels.forEach(lbl => lbl.classList.remove('active'));

    const captionEl = document.getElementById('frameworkCaption');
    captionEl.innerHTML = `<i class="fa-solid fa-circle-info text-cyan me-2"></i><span>Arahkan kursor pada kotak variabel (seperti <strong>Performance Expectancy</strong>) untuk melihat hipotesis hubungannya secara mendetail.</span>`;
}


// ==========================================
// 5. CHART.JS DASHBOARD INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Demographics Chart (Doughnut Chart)
    const ctxDemographics = document.getElementById('demographicsChart').getContext('2d');
    new Chart(ctxDemographics, {
        type: 'doughnut',
        data: {
            labels: ['18 - 21 Tahun (Mhs Awal)', '22 - 25 Tahun (Mhs Akhir)', '26 - 30 Tahun (Pekerja)', 'Di atas 30 Tahun'],
            datasets: [{
                data: [42, 38, 15, 5],
                backgroundColor: [
                    'rgba(34, 211, 238, 0.85)', // Cyan
                    'rgba(167, 139, 250, 0.85)', // Purple
                    'rgba(96, 165, 250, 0.85)',  // Blue
                    'rgba(244, 114, 182, 0.85)'  // Pink
                ],
                borderColor: '#111827',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#94A3B8',
                        font: { family: 'Inter', size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: '#161f38',
                    titleColor: '#22D3EE',
                    bodyColor: '#F8FAFC',
                    borderColor: 'rgba(34, 211, 238, 0.3)',
                    borderWidth: 1
                }
            }
        }
    });

    // 2. Variables Mean Index (Radar Chart)
    const ctxVariablesMean = document.getElementById('variablesMeanChart').getContext('2d');
    new Chart(ctxVariablesMean, {
        type: 'radar',
        data: {
            labels: ['Ekspektasi Kinerja (PE)', 'Ekspektasi Usaha (EE)', 'Pengaruh Sosial (SI)', 'Kondisi Fasilitas (FC)', 'Motivasi Hedonis (HM)', 'Nilai Harga (PV)', 'Kebiasaan (HT)'],
            datasets: [{
                label: 'Skor Indeks Mean',
                data: [4.12, 4.45, 3.82, 4.05, 3.95, 4.62, 3.75],
                backgroundColor: 'rgba(34, 211, 238, 0.15)',
                borderColor: '#22D3EE',
                pointBackgroundColor: '#22D3EE',
                pointBorderColor: '#111827',
                pointHoverBackgroundColor: '#111827',
                pointHoverBorderColor: '#22D3EE',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    grid: { color: 'rgba(255, 255, 255, 0.08)' },
                    angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
                    pointLabels: {
                        color: '#94A3B8',
                        font: { family: 'Inter', size: 10 }
                    },
                    ticks: {
                        display: false,
                        color: '#94A3B8',
                        backdropColor: 'transparent',
                        stepSize: 1
                    },
                    min: 0,
                    max: 5
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#161f38',
                    titleColor: '#22D3EE',
                    bodyColor: '#F8FAFC',
                    borderColor: 'rgba(34, 211, 238, 0.3)',
                    borderWidth: 1
                }
            }
        }
    });

    // 3. Path Coefficients Chart (Bar Chart)
    const ctxPath = document.getElementById('pathCoefficientsChart').getContext('2d');
    new Chart(ctxPath, {
        type: 'bar',
        data: {
            labels: ['PE -> BI', 'EE -> BI', 'SI -> BI', 'FC -> BI', 'HM -> BI', 'PV -> BI', 'HT -> BI', 'FC -> UB', 'HT -> UB', 'BI -> UB'],
            datasets: [{
                label: 'Koefisien Jalur (β)',
                data: [0.291, 0.084, 0.174, 0.112, 0.095, 0.052, 0.385, 0.142, 0.315, 0.428],
                backgroundColor: [
                    'rgba(34, 211, 238, 0.85)',  // PE -> BI
                    'rgba(148, 163, 184, 0.4)',  // EE -> BI (Tidak Signifikan / Rendah)
                    'rgba(34, 211, 238, 0.85)',  // SI -> BI
                    'rgba(34, 211, 238, 0.85)',  // FC -> BI
                    'rgba(34, 211, 238, 0.85)',  // HM -> BI
                    'rgba(148, 163, 184, 0.4)',  // PV -> BI (Tidak Signifikan / Rendah)
                    'rgba(167, 139, 250, 0.85)', // HT -> BI
                    'rgba(34, 211, 238, 0.85)',  // FC -> UB
                    'rgba(167, 139, 250, 0.85)', // HT -> UB
                    'rgba(167, 139, 250, 0.85)'  // BI -> UB
                ],
                borderColor: '#111827',
                borderWidth: 1.5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.08)' },
                    ticks: {
                        color: '#94A3B8',
                        font: { family: 'Inter', size: 10 }
                    },
                    min: 0,
                    max: 0.5
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        color: '#94A3B8',
                        font: { family: 'Inter', size: 9 }
                    }
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#161f38',
                    titleColor: '#22D3EE',
                    bodyColor: '#F8FAFC',
                    borderColor: 'rgba(34, 211, 238, 0.3)',
                    borderWidth: 1,
                    callbacks: {
                        afterBody: function(context) {
                            const index = context[0].dataIndex;
                            const sigStatus = [
                                'Signifikan (p < 0.05)', // PE
                                'Tidak Signifikan (p > 0.05)', // EE
                                'Signifikan (p < 0.05)', // SI
                                'Signifikan (p < 0.05)', // FC -> BI
                                'Signifikan (p < 0.05)', // HM
                                'Tidak Signifikan (p > 0.05)', // PV
                                'Signifikan (p < 0.01)', // HT -> BI
                                'Signifikan (p < 0.05)', // FC -> UB
                                'Signifikan (p < 0.01)', // HT -> UB
                                'Signifikan (p < 0.01)'  // BI -> UB
                            ];
                            return 'Status: ' + sigStatus[index];
                        }
                    }
                }
            }
        }
    });
});
