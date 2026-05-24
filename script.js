// Gantilah URL ini dengan URL Web App dari Google Apps Script milikmu nanti!
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycby9vr0ddLWufgX3TjtJ0dOPQFRXXn3Lxvqnejd4E3dHjF8sB5sd4yFZAoudldemMkOvpg/exec";

// DATA SOAL KUIS (10 Soal Fotosintesis untuk Anak SD)
const quizData = [
    {
        question: "1. Apa yang dimaksud dengan proses fotosintesis?",
        options: [
            "Proses tumbuhan bernapas di malam hari",
            "Proses tumbuhan membuat makanannya sendiri menggunakan bantuan cahaya matahari",
            "Proses menyiram tanaman dengan air yang banyak",
            "Proses gugurnya daun pada musim kemarau"
        ],
        answer: 1 // Indeks pilihan jawaban ke-2 (dimulai dari 0)
    },
    {
        question: "2. Di bagian tubuh tumbuhan manakah proses fotosintesis paling banyak terjadi?",
        options: ["Akar", "Batang", "Daun", "Bunga"],
        answer: 2
    },
    {
        question: "3. Zat hijau daun yang bertugas menangkap cahaya matahari disebut...",
        options: ["Klorofil", "Oksigen", "Karbohidrat", "Stomata"],
        answer: 0
    },
    {
        question: "4. Gas apa yang dihirup/diserap oleh tumbuhan dari udara untuk berfotosintesis?",
        options: ["Oksigen", "Karbon Dioksida", "Nitrogen", "Hidrogen"],
        answer: 1
    },
    {
        question: "5. Selain gas dari udara, zat apa lagi yang diserap akar dari dalam tanah untuk bahan fotosintesis?",
        options: ["Minyak", "Sari buah", "Air dan zat hara", "Oksigen"],
        answer: 2
    },
    {
        question: "6. Energi apa yang menjadi energi utama dalam proses fotosintesis?",
        options: ["Energi listrik", "Energi panas bumi", "Energi cahaya matahari", "Energi angin"],
        answer: 3
    },
    {
        question: "7. Manakah dua zat berikut yang merupakan HASIL dari proses fotosintesis?",
        options: [
            "Air dan Karbon Dioksida",
            "Karbohidrat (Glukosa) dan Oksigen",
            "Klorofil dan Cahaya Matahari",
            "Pupuk dan Tanah"
        ],
        answer: 1
    },
    {
        question: "8. Gas hasil fotosintesis yang dilepaskan ke udara dan berguna untuk bernapas manusia dan hewan adalah...",
        options: ["Oksigen", "Karbon Dioksida", "Uap air panas", "Asap"],
        answer: 0
    },
    {
        question: "9. Mengapa fotosintesis tumbuhan sangat penting bagi kehidupan di bumi?",
        options: [
            "Karena membuat tumbuhan cepat layu",
            "Karena menghasilkan oksigen untuk bernapas makhluk hidup lain",
            "Karena membuat air di bumi menjadi habis",
            "Karena mengurangi jumlah tanaman liar"
        ],
        answer: 1
    },
    {
        question: "10. Kapan tumbuhan paling efektif melakukan proses fotosintesis?",
        options: [
            "Malam hari yang gelap",
            "Saat hujan badai besar",
            "Siang hari saat ada cahaya matahari",
            "Di dalam ruangan tertutup tanpa lampu"
        ],
        answer: 2
    }
];

// STATE MANAGEMENT APLIKASI
let currentQuestionIndex = 0;
let score = 0;
let correctAnswersCount = 0;
let selectedAnswerIndex = null;
let studentIdentity = {};

// AMBIL ELEMEN DOM
const pageIdentity = document.getElementById('page-identity');
const pageQuiz = document.getElementById('page-quiz');
const pageResult = document.getElementById('page-result');
const formIdentity = document.getElementById('form-identity');
const btnNext = document.getElementById('btn-next');
const progressBar = document.getElementById('quiz-progress');
const questionNumberText = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsBox = document.getElementById('options-box');

// EVENT: SUBMIT IDENTITAS
formIdentity.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simpan identitas siswa
    studentIdentity = {
        name: document.getElementById('student-name').value,
        absent: document.getElementById('student-absent').value,
        class: document.getElementById('student-class').value
    };

    // Pindah ke halaman kuis
    pageIdentity.classList.remove('active');
    pageQuiz.classList.add('active');

    // Load soal pertama
    loadQuestion();
});

// FUNGSI LOAD SOAL
function loadQuestion() {
    selectedAnswerIndex = null;
    btnNext.disabled = true;
    btnNext.innerText = currentQuestionIndex === quizData.length - 1 ? "Selesai 🏁" : "Selanjutnya ➡️";

    // Update Progress Bar & Nomor Soal
    const progressPercent = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
    questionNumberText.innerText = `Soal ${currentQuestionIndex + 1} dari ${quizData.length}`;

    // Tampilkan Teks Soal
    const currentQuiz = quizData[currentQuestionIndex];
    questionText.innerText = currentQuiz.question;

    // Tampilkan Pilihan Jawaban
    optionsBox.innerHTML = '';
    currentQuiz.options.forEach((option, index) => {
        const optionCard = document.createElement('div');
        optionCard.classList.add('option-card');
        optionCard.innerText = option;
        
        // Event Klik Pilihan
        optionCard.addEventListener('click', () => {
            // Hapus seleksi sebelumnya
            const previousSelected = document.querySelector('.option-card.selected');
            if (previousSelected) previousSelected.classList.remove('selected');

            // Set seleksi baru
            optionCard.classList.add('selected');
            selectedAnswerIndex = index;
            btnNext.disabled = false; // Aktifkan tombol selanjutnya
        });

        optionsBox.appendChild(optionCard);
    });
}

// EVENT: TOMBOL SELANJUTNYA / SELESAI
btnNext.addEventListener('click', () => {
    // Cek apakah jawaban benar
    if (selectedAnswerIndex === quizData[currentQuestionIndex].answer) {
        correctAnswersCount++;
    }

    // Jika masih ada soal berikutnya
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        // Kuis Selesai, hitung nilai akhir
        score = (correctAnswersCount / quizData.length) * 100;
        showResult();
    }
});

// FUNGSI MENAMPILKAN HALAMAN AKHIR
function showResult() {
    pageQuiz.classList.remove('active');
    pageResult.classList.add('active');

    document.getElementById('display-score').innerText = score;
    document.getElementById('display-correct').innerText = correctAnswersCount;

    // Atur Pesan Motivasi Anak SD
    const motivationTextElem = document.getElementById('motivation-text');
    if (score >= 80) {
        motivationTextElem.innerHTML = "🌟 <strong>Luar Biasa Hebat!</strong> Kamu sudah menjadi Profesor Fotosintesis kecil. Pertahankan prestasimu ya!";
    } else if (score >= 60) {
        motivationTextElem.innerHTML = "👍 <strong>Bagus Sekali!</strong> Kamu sudah memahami materi dengan baik. Sedikit belajar lagi pasti dapat nilai 100!";
    } else {
        motivationTextElem.innerHTML = "📚 <strong>Jangan Menyerah Ya!</strong> Fotosintesis itu seru kok. Yuk, baca-baca lagi bukunya dan coba lagi nanti. Kamu pasti bisa!";
    }

    // Kirim data secara otomatis ke Google Spreadsheet
    sendDataToGoogleSheets();
}

// FUNGSI KIRIM DATA KE GOOGLE APPS SCRIPT
function sendDataToGoogleSheets() {
    const statusElem = document.getElementById('saving-status');

    // Cek jika URL belum diisi
    if (WEB_APP_URL === "URL_GOOGLE_APPS_SCRIPT_KAMU_DISINI") {
        statusElem.innerText = "⚠️ Nilai belum terkirim otomatis karena URL Google Script belum dipasang.";
        return;
    }

    // Siapkan payload data dengan format waktu lokal WIB/WITA/WIT komputer siswa
    const payload = {
        name: studentIdentity.name,
        absent: studentIdentity.absent,
        class: `Kelas ${studentIdentity.class} SD`,
        score: score,
        correct: correctAnswersCount,
        timestamp: new Date().toLocaleString('id-ID')
    };

    // Kirim menggunakan Fetch API (metode POST) ke URL Apps Script
    fetch(WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors', // Mencegah isu CORS browser
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })
    .then(() => {
        statusElem.innerHTML = "✅ <strong>Berhasil!</strong> Nilaimu sudah tersimpan di buku nilai Guru.";
        statusElem.style.color = "#16a34a";
    })
    .catch((error) => {
        console.error('Error:', error);
        statusElem.innerText = "❌ Gagal mengirim nilai secara otomatis. Hubungi Bapak/Ibu guru ya.";
        statusElem.style.color = "#dc2626";
    });
}