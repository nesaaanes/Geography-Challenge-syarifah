const questions = [
  // 1–17: Ibu Kota
  { id: 1, category: "Ibu Kota", q: "Apa ibu kota Provinsi Jawa Barat?", options: ["Bandung", "Bekasi", "Bogor", "Cirebon"], answer: 0, info: "Bandung adalah ibu kota Provinsi Jawa Barat." },
  { id: 2, category: "Ibu Kota", q: "Apa ibu kota Provinsi Sumatera Barat?", options: ["Bukittinggi", "Padang", "Pekanbaru", "Jambi"], answer: 1, info: "Padang adalah ibu kota Provinsi Sumatera Barat." },
  { id: 3, category: "Ibu Kota", q: "Apa ibu kota Provinsi Kalimantan Timur?", options: ["Balikpapan", "Bontang", "Samarinda", "Tarakan"], answer: 2, info: "Samarinda adalah ibu kota Provinsi Kalimantan Timur." },
  { id: 4, category: "Ibu Kota", q: "Apa ibu kota Provinsi Sulawesi Selatan?", options: ["Parepare", "Palopo", "Makassar", "Manado"], answer: 2, info: "Makassar adalah ibu kota Provinsi Sulawesi Selatan." },
  { id: 5, category: "Ibu Kota", q: "Apa ibu kota Provinsi Bali?", options: ["Singaraja", "Denpasar", "Ubud", "Tabanan"], answer: 1, info: "Denpasar adalah ibu kota Provinsi Bali." },
  { id: 6, category: "Ibu Kota", q: "Apa ibu kota Provinsi Nusa Tenggara Barat (NTB)?", options: ["Mataram", "Bima", "Praya", "Labuan Bajo"], answer: 0, info: "Mataram adalah ibu kota Provinsi Nusa Tenggara Barat." },
  { id: 7, category: "Ibu Kota", q: "Apa ibu kota Provinsi DI Yogyakarta?", options: ["Sleman", "Bantul", "Yogyakarta", "Wonosari"], answer: 2, info: "Kota Yogyakarta adalah ibu kota DI Yogyakarta." },
  { id: 8, category: "Ibu Kota", q: "Apa ibu kota Provinsi Aceh?", options: ["Lhokseumawe", "Banda Aceh", "Sabang", "Langsa"], answer: 1, info: "Banda Aceh adalah ibu kota Provinsi Aceh." },
  { id: 9, category: "Ibu Kota", q: "Apa ibu kota Provinsi Maluku?", options: ["Ternate", "Tidore", "Ambon", "Tual"], answer: 2, info: "Ambon adalah ibu kota Provinsi Maluku." },
  { id: 10, category: "Ibu Kota", q: "Apa ibu kota Provinsi Papua?", options: ["Jayapura", "Merauke", "Wamena", "Nabire"], answer: 0, info: "Jayapura adalah ibu kota Provinsi Papua." },
  { id: 11, category: "Ibu Kota", q: "Apa ibu kota Provinsi Lampung?", options: ["Metro", "Bandar Lampung", "Kotabumi", "Kalianda"], answer: 1, info: "Bandar Lampung adalah ibu kota Provinsi Lampung." },
  { id: 12, category: "Ibu Kota", q: "Apa ibu kota Provinsi Riau?", options: ["Dumai", "Bengkalis", "Pekanbaru", "Siak"], answer: 2, info: "Pekanbaru adalah ibu kota Provinsi Riau." },
  { id: 13, category: "Ibu Kota", q: "Apa ibu kota Provinsi Jambi?", options: ["Sungai Penuh", "Jambi", "Muaro Bungo", "Bangko"], answer: 1, info: "Kota Jambi adalah ibu kota Provinsi Jambi." },
  { id: 14, category: "Ibu Kota", q: "Apa ibu kota Provinsi Bengkulu?", options: ["Curup", "Bengkulu", "Mukomuko", "Argamakmur"], answer: 1, info: "Kota Bengkulu adalah ibu kota Provinsi Bengkulu." },
  { id: 15, category: "Ibu Kota", q: "Apa ibu kota Provinsi Sumatera Selatan?", options: ["Lubuklinggau", "Palembang", "Prabumulih", "Pagar Alam"], answer: 1, info: "Palembang adalah ibu kota Provinsi Sumatera Selatan." },
  { id: 16, category: "Ibu Kota", q: "Apa ibu kota negara Jepang?", options: ["Osaka", "Kyoto", "Tokyo", "Yokohama"], answer: 2, info: "Tokyo adalah ibu kota negara Jepang." },
  { id: 17, category: "Ibu Kota", q: "Apa ibu kota negara Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: 2, info: "Canberra adalah ibu kota negara Australia." },

  // 18–34: Provinsi
  { id: 18, category: "Provinsi", q: "Di provinsi manakah Candi Borobudur berada?", options: ["Jawa Timur", "Jawa Tengah", "DI Yogyakarta", "Jawa Barat"], answer: 1, info: "Candi Borobudur berada di Kabupaten Magelang, Jawa Tengah." },
  { id: 19, category: "Provinsi", q: "Di provinsi manakah Danau Toba berada?", options: ["Sumatera Barat", "Riau", "Sumatera Utara", "Jambi"], answer: 2, info: "Danau Toba berada di Provinsi Sumatera Utara." },
  { id: 20, category: "Provinsi", q: "Di provinsi manakah Taman Nasional Komodo berada?", options: ["Nusa Tenggara Barat", "Nusa Tenggara Timur", "Bali", "Maluku"], answer: 1, info: "Taman Nasional Komodo berada di Nusa Tenggara Timur." },
  { id: 21, category: "Provinsi", q: "Provinsi manakah yang berjuluk 'Bumi Cenderawasih'?", options: ["Papua Barat", "Maluku Utara", "Papua", "Gorontalo"], answer: 2, info: "Papua dikenal sebagai Bumi Cenderawasih." },
  { id: 22, category: "Provinsi", q: "Di provinsi manakah Kepulauan Raja Ampat berada?", options: ["Papua Barat Daya", "Maluku", "Sulawesi Tengah", "Kalimantan Utara"], answer: 0, info: "Kepulauan Raja Ampat berada di Papua Barat Daya." },
  { id: 23, category: "Provinsi", q: "Provinsi manakah yang dilintasi khatulistiwa dan memiliki kota Pontianak?", options: ["Kalimantan Selatan", "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Timur"], answer: 1, info: "Pontianak terletak di Kalimantan Barat." },
  { id: 24, category: "Provinsi", q: "Di provinsi manakah Gunung Rinjani berada?", options: ["Bali", "Nusa Tenggara Timur", "Nusa Tenggara Barat", "Jawa Timur"], answer: 2, info: "Gunung Rinjani terletak di Pulau Lombok, NTB." },
  { id: 25, category: "Provinsi", q: "Di provinsi manakah Kawah Ijen berada?", options: ["Jawa Tengah", "Bali", "Jawa Timur", "DI Yogyakarta"], answer: 2, info: "Kawah Ijen berada di Provinsi Jawa Timur." },
  { id: 26, category: "Provinsi", q: "Provinsi manakah yang merupakan provinsi paling barat di Indonesia?", options: ["Sumatera Utara", "Aceh", "Kepulauan Riau", "Bengkulu"], answer: 1, info: "Aceh adalah provinsi paling barat di Indonesia." },
  { id: 27, category: "Provinsi", q: "Provinsi manakah yang memiliki ibu kota Palangka Raya?", options: ["Kalimantan Selatan", "Kalimantan Tengah", "Kalimantan Timur", "Kalimantan Barat"], answer: 1, info: "Palangka Raya adalah ibu kota Kalimantan Tengah." },
  { id: 28, category: "Provinsi", q: "Provinsi manakah yang memiliki ibu kota Kendari?", options: ["Sulawesi Tenggara", "Sulawesi Tengah", "Sulawesi Utara", "Gorontalo"], answer: 0, info: "Kendari adalah ibu kota Sulawesi Tenggara." },
  { id: 29, category: "Provinsi", q: "Provinsi manakah yang memiliki ibu kota Pangkalpinang?", options: ["Kepulauan Riau", "Bengkulu", "Kepulauan Bangka Belitung", "Lampung"], answer: 2, info: "Pangkalpinang adalah ibu kota Kepulauan Bangka Belitung." },
  { id: 30, category: "Provinsi", q: "Di provinsi manakah Taman Nasional Bunaken berada?", options: ["Sulawesi Utara", "Sulawesi Selatan", "Gorontalo", "Maluku Utara"], answer: 0, info: "Taman Nasional Bunaken berada di Sulawesi Utara." },
  { id: 31, category: "Provinsi", q: "Provinsi manakah yang memiliki ibu kota Serang?", options: ["Jawa Barat", "Banten", "DKI Jakarta", "Lampung"], answer: 1, info: "Serang adalah ibu kota Provinsi Banten." },
  { id: 32, category: "Provinsi", q: "Provinsi manakah yang memiliki ibu kota Tanjungpinang?", options: ["Jambi", "Riau", "Kepulauan Riau", "Bangka Belitung"], answer: 2, info: "Tanjungpinang adalah ibu kota Kepulauan Riau." },
  { id: 33, category: "Provinsi", q: "Provinsi manakah yang memiliki ibu kota Mamuju?", options: ["Sulawesi Barat", "Sulawesi Tengah", "Sulawesi Selatan", "Gorontalo"], answer: 0, info: "Mamuju adalah ibu kota Sulawesi Barat." },
  { id: 34, category: "Provinsi", q: "Provinsi manakah yang memiliki ibu kota Banjarmasin?", options: ["Kalimantan Selatan", "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Timur"], answer: 0, info: "Banjarmasin adalah ibu kota Kalimantan Selatan." },

  // 35–50: Negara
  { id: 35, category: "Negara", q: "Negara manakah yang wilayahnya membentang di dua benua, Eropa dan Asia?", options: ["Turki", "Spanyol", "Maroko", "Thailand"], answer: 0, info: "Turki berada di antara benua Eropa dan Asia." },
  { id: 36, category: "Negara", q: "Negara manakah yang memiliki luas wilayah terbesar di dunia?", options: ["Kanada", "Rusia", "Amerika Serikat", "Tiongkok"], answer: 1, info: "Rusia adalah negara terluas di dunia." },
  { id: 37, category: "Negara", q: "Negara manakah yang dikenal sebagai 'Negeri Kincir Angin'?", options: ["Denmark", "Belanda", "Swiss", "Swedia"], answer: 1, info: "Belanda dikenal luas sebagai Negeri Kincir Angin." },
  { id: 38, category: "Negara", q: "Di negara manakah Menara Eiffel berada?", options: ["Italia", "Jerman", "Prancis", "Belgia"], answer: 2, info: "Menara Eiffel berada di Paris, Prancis." },
  { id: 39, category: "Negara", q: "Negara manakah yang berbatasan darat langsung dengan Indonesia di Pulau Timor?", options: ["Papua Nugini", "Timor Leste", "Brunei Darussalam", "Filipina"], answer: 1, info: "Timor Leste berbatasan darat langsung dengan Indonesia di Pulau Timor." },
  { id: 40, category: "Negara", q: "Negara manakah yang memiliki ibu kota Bangkok?", options: ["Vietnam", "Kamboja", "Thailand", "Laos"], answer: 2, info: "Bangkok adalah ibu kota Thailand." },
  { id: 41, category: "Negara", q: "Negara manakah yang memiliki ibu kota Seoul?", options: ["Korea Utara", "Korea Selatan", "Mongolia", "Taiwan"], answer: 1, info: "Seoul adalah ibu kota Korea Selatan." },
  { id: 42, category: "Negara", q: "Negara manakah yang memiliki ibu kota Wellington?", options: ["Australia", "Fiji", "Selandia Baru", "Samoa"], answer: 2, info: "Wellington adalah ibu kota Selandia Baru." },
  { id: 43, category: "Negara", q: "Negara manakah yang memiliki ibu kota Buenos Aires?", options: ["Chile", "Peru", "Argentina", "Uruguay"], answer: 2, info: "Buenos Aires adalah ibu kota Argentina." },
  { id: 44, category: "Negara", q: "Negara manakah yang memiliki ibu kota Madrid?", options: ["Portugal", "Spanyol", "Yunani", "Irlandia"], answer: 1, info: "Madrid adalah ibu kota Spanyol." },
  { id: 45, category: "Negara", q: "Negara manakah yang memiliki ibu kota Hanoi?", options: ["Filipina", "Myanmar", "Vietnam", "Malaysia"], answer: 2, info: "Hanoi adalah ibu kota Vietnam." },
  { id: 46, category: "Negara", q: "Negara manakah yang memiliki ibu kota New Delhi?", options: ["Pakistan", "Bangladesh", "India", "Nepal"], answer: 2, info: "New Delhi adalah ibu kota India." },
  { id: 47, category: "Negara", q: "Negara manakah yang memiliki ibu kota Bern?", options: ["Austria", "Swiss", "Norwegia", "Finlandia"], answer: 1, info: "Bern adalah ibu kota Swiss." },
  { id: 48, category: "Negara", q: "Negara manakah yang memiliki ibu kota Riyadh?", options: ["Uni Emirat Arab", "Qatar", "Arab Saudi", "Yordania"], answer: 2, info: "Riyadh adalah ibu kota Arab Saudi." },
  { id: 49, category: "Negara", q: "Negara manakah yang memiliki ibu kota Manila?", options: ["Malaysia", "Filipina", "Singapura", "Brunei"], answer: 1, info: "Manila adalah ibu kota Filipina." },
  { id: 50, category: "Negara", q: "Negara manakah yang memiliki ibu kota Roma?", options: ["Yunani", "Italia", "Prancis", "Kroasia"], answer: 1, info: "Roma adalah ibu kota Italia." }
];

let currentIndex = 0;
let score = 0;
let correctCount = 0;
let answered = false;

const screens = {
  home: document.getElementById("home-screen"),
  instruction: document.getElementById("instruction-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const questionCounter = document.getElementById("question-counter");
const questionCategory = document.getElementById("question-category");
const scoreDisplay = document.getElementById("score-display");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackDetail = document.getElementById("feedback-detail");
const btnNext = document.getElementById("btn-next");

function showScreen(screenName) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[screenName].classList.add("active");
}

function startGame() {
  currentIndex = 0;
  score = 0;
  correctCount = 0;
  scoreDisplay.textContent = "0";
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  btnNext.disabled = true;
  feedbackBox.classList.add("hidden");
  feedbackBox.classList.remove("is-correct", "is-wrong");

  const item = questions[currentIndex];
  questionCounter.textContent = `${currentIndex + 1} / ${questions.length}`;
  questionCategory.textContent = item.category;
  questionText.textContent = `${item.id}. ${item.q}`;
  progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  optionsContainer.innerHTML = "";
  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
    btn.addEventListener("click", () => selectAnswer(idx, btn));
    optionsContainer.appendChild(btn);
  });

  btnNext.textContent = currentIndex === questions.length - 1 ? "Lihat Hasil" : "Soal Berikutnya";
}

function selectAnswer(selectedIdx, clickedBtn) {
  if (answered) return;
  answered = true;

  const item = questions[currentIndex];
  const allOptionBtns = optionsContainer.querySelectorAll(".option-btn");
  allOptionBtns.forEach((b) => (b.disabled = true));

  const isCorrect = selectedIdx === item.answer;
  feedbackBox.classList.remove("hidden");

  if (isCorrect) {
    score += 2;
    correctCount += 1;
    scoreDisplay.textContent = String(score);
    clickedBtn.classList.add("correct");
    feedbackBox.classList.add("is-correct");
    feedbackTitle.textContent = "Benar! (+2 poin)";
    feedbackDetail.textContent = item.info;
  } else {
    clickedBtn.classList.add("wrong");
    allOptionBtns[item.answer].classList.add("correct");
    feedbackBox.classList.add("is-wrong");
    feedbackTitle.textContent = `Kurang tepat! Jawaban benar: ${item.options[item.answer]}`;
    feedbackDetail.textContent = item.info;
  }

  btnNext.disabled = false;
}

function handleNext() {
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  showScreen("result");
  document.getElementById("final-score").textContent = `${score} / 100`;
  document.getElementById("result-summary").textContent = `${correctCount} dari ${questions.length} soal terjawab benar`;

  let rank = "Penjelajah Pemula";
  if (score >= 90) {
    rank = "Master Geografi Dunia";
  } else if (score >= 70) {
    rank = "Penjelajah Andal";
  } else if (score >= 50) {
    rank = "Penjelajah Menengah";
  }
  document.getElementById("result-rank").textContent = `Predikat: ${rank}`;
}

document.getElementById("btn-start").addEventListener("click", startGame);
document.getElementById("btn-instructions").addEventListener("click", () => showScreen("instruction"));
document.getElementById("btn-back-home").addEventListener("click", () => showScreen("home"));
document.getElementById("btn-quit").addEventListener("click", () => showScreen("home"));
btnNext.addEventListener("click", handleNext);
document.getElementById("btn-restart").addEventListener("click", startGame);
document.getElementById("btn-result-home").addEventListener("click", () => showScreen("home"));