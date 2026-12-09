
/* =========================================
   BLOOM WITHIN
   Tumbuh dengan Caraku Sendiri

   Teknologi:
   - HTML
   - CSS
   - Vanilla JavaScript
   - LocalStorage
========================================= */


/* =========================================
   1. DATA BUNGA
========================================= */

const FLOWERS = [
  {
    id: "sunflower",
    name: "Bunga Matahari",
    traits: ["Optimis", "Berani", "Tangguh"],

    description:
      "Kamu memiliki semangat untuk terus melangkah, berani mencoba hal baru, dan berusaha melihat sisi positif dari berbagai situasi.",

    message:
      "Teruslah menjadi dirimu yang hangat. Kehadiranmu dapat membawa semangat bagi orang-orang di sekitarmu.",

    quote:
      "Jangan takut untuk terus tumbuh dan menghadap ke arah cahaya.",

    petal: "#F5C64E",
    petalLight: "#FFE18A",
    center: "#79502F",
    leaf: "#71865C",
    count: 16
  },

  {
    id: "lavender",
    name: "Lavender",
    traits: ["Tenang", "Peduli", "Lembut"],

    description:
      "Kamu menghargai ketenangan, memiliki kepedulian terhadap orang lain, dan berusaha memahami perasaan diri sendiri maupun sesama.",

    message:
      "Tidak apa-apa untuk berjalan perlahan. Kelembutan dan ketenangan juga merupakan kekuatan.",

    quote:
      "Kamu tidak harus selalu kuat. Beristirahat juga bagian dari pertumbuhan.",

    petal: "#9B79BD",
    petalLight: "#C4A9DC",
    center: "#76548F",
    leaf: "#7E936F",
    count: 10
  },

  {
    id: "iris",
    name: "Iris",
    traits: ["Kreatif", "Unik", "Imajinatif"],

    description:
      "Kamu memiliki cara pandang yang khas, menyukai ide-ide baru, dan berani mengekspresikan diri melalui caramu sendiri.",

    message:
      "Jangan ragu menunjukkan keunikanmu. Hal yang membuatmu berbeda juga dapat menjadi kekuatan.",

    quote:
      "Tidak perlu menjadi salinan orang lain untuk menjadi sesuatu yang berharga.",

    petal: "#8D72C4",
    petalLight: "#B8A5DE",
    center: "#F0C75B",
    leaf: "#71875C",
    count: 6
  },

  {
    id: "lotus",
    name: "Teratai",
    traits: ["Tabah", "Tumbuh", "Seimbang"],

    description:
      "Kamu berusaha bertahan ketika menghadapi kesulitan, belajar dari pengalaman, dan terus mencari cara untuk berkembang.",

    message:
      "Setiap proses memiliki waktunya sendiri. Hargai setiap langkah kecil yang sudah kamu lewati.",

    quote:
      "Kamu tetap bisa tumbuh, bahkan dari situasi yang tidak mudah.",

    petal: "#EBA4B5",
    petalLight: "#FFD8DE",
    center: "#E8B85F",
    leaf: "#718B69",
    count: 14
  }
];


/* =========================================
   2. DATA PERTANYAAN REFLEKSI
========================================= */

const QUESTIONS = [
  {
    prompt:
      "Hal apa yang paling kamu hargai dari dirimu saat ini?",

    description:
      "Pilih hal yang paling menggambarkan dirimu.",

    options: [
      {
        text: "Keberanianku untuk mencoba hal baru.",
        flower: "sunflower"
      },
      {
        text: "Kepedulianku terhadap perasaan orang lain.",
        flower: "lavender"
      },
      {
        text: "Kreativitas dan ide-ide yang aku miliki.",
        flower: "iris"
      },
      {
        text: "Keteguhanku untuk terus berusaha.",
        flower: "lotus"
      }
    ]
  },

  {
    prompt:
      "Saat menghadapi kesulitan, apa yang biasanya kamu lakukan?",

    description:
      "Tidak ada jawaban yang salah.",

    options: [
      {
        text: "Mencari sisi positif dan mencoba lagi.",
        flower: "sunflower"
      },
      {
        text: "Menenangkan diri dan memahami perasaanku.",
        flower: "lavender"
      },
      {
        text: "Mencari cara baru untuk menyelesaikannya.",
        flower: "iris"
      },
      {
        text: "Bertahan dan melangkah sedikit demi sedikit.",
        flower: "lotus"
      }
    ]
  },

  {
    prompt:
      "Kapan kamu merasa paling menjadi dirimu sendiri?",

    description:
      "Pilih situasi yang paling dekat dengan dirimu.",

    options: [
      {
        text: "Ketika mencoba sesuatu yang menantang.",
        flower: "sunflower"
      },
      {
        text: "Ketika berada dalam suasana yang tenang.",
        flower: "lavender"
      },
      {
        text: "Ketika bebas berkarya dan mengekspresikan ide.",
        flower: "iris"
      },
      {
        text: "Ketika berhasil melewati proses yang sulit.",
        flower: "lotus"
      }
    ]
  },

  {
    prompt:
      "Bagaimana kamu menyikapi proses yang tidak sesuai harapan?",

    description:
      "Ingat kembali caramu menghadapi pengalaman tersebut.",

    options: [
      {
        text: "Berusaha melihat peluang dari pengalaman itu.",
        flower: "sunflower"
      },
      {
        text: "Memberi waktu kepada diri sendiri untuk menerima.",
        flower: "lavender"
      },
      {
        text: "Memikirkan pendekatan atau kemungkinan baru.",
        flower: "iris"
      },
      {
        text: "Mengambil pelajaran dan mencoba kembali.",
        flower: "lotus"
      }
    ]
  },

  {
    prompt:
      "Pesan apa yang ingin kamu ingat untuk dirimu sendiri?",

    description:
      "Pilih pesan yang paling ingin kamu pegang.",

    options: [
      {
        text: "Aku berani mencoba dan pantas memiliki harapan.",
        flower: "sunflower"
      },
      {
        text: "Aku berhak merasa tenang dan menerima diriku.",
        flower: "lavender"
      },
      {
        text: "Keunikanku adalah bagian berharga dari diriku.",
        flower: "iris"
      },
      {
        text: "Aku boleh tumbuh dengan kecepatan sendiri.",
        flower: "lotus"
      }
    ]
  }
];


/* =========================================
   3. VARIABEL UTAMA
========================================= */

// Kunci penyimpanan hasil di browser.

const STORAGE_KEY = "bloom-within-result";

// Bagian website yang sedang dibuka.

let currentPage = "home";

// Nomor pertanyaan yang sedang ditampilkan.

let currentQuestion = 0;

// Menyimpan jawaban pengguna.

let answers = Array(QUESTIONS.length).fill(null);

// Menyimpan hasil refleksi pengguna.

let currentResult = null;


/* =========================================
   4. MENGAMBIL ELEMEN HTML
========================================= */

const pages = document.querySelectorAll(".page");

const navLinks = document.querySelectorAll(".nav-link");

const navLinksContainer =
  document.getElementById("navLinks");

const menuToggle =
  document.getElementById("menuToggle");

const questionCounter =
  document.getElementById("questionCounter");

const questionNumber =
  document.getElementById("questionNumber");

const questionPrompt =
  document.getElementById("questionPrompt");

const questionDescription =
  document.getElementById("questionDescription");

const answerList =
  document.getElementById("answerList");

const progressFill =
  document.getElementById("progressFill");

const progressPercentage =
  document.getElementById("progressPercentage");

const previousButton =
  document.getElementById("previousQuestion");

const nextButton =
  document.getElementById("nextQuestion");

const resultContent =
  document.getElementById("resultContent");

const emptyResult =
  document.getElementById("emptyResult");

const resultActions =
  document.getElementById("resultActions");

const resultDisclaimer =
  document.getElementById("resultDisclaimer");

const flowerDialog =
  document.getElementById("flowerDialog");

const flowerDetail =
  document.getElementById("flowerDetail");

// Tombol untuk membuka hasil yang sudah tersimpan.

const savedResultButton =
  document.getElementById("viewSavedResult");


/* =========================================
   5. VALIDASI ELEMEN UTAMA
========================================= */

const requiredElements = [
  pages,
  navLinks,
  navLinksContainer,
  menuToggle,
  questionCounter,
  questionNumber,
  questionPrompt,
  questionDescription,
  answerList,
  progressFill,
  progressPercentage,
  previousButton,
  nextButton,
  resultContent,
  emptyResult,
  resultActions,
  resultDisclaimer,
  flowerDialog,
  flowerDetail
];

if (requiredElements.some(element => !element)) {
  throw new Error(
    "Beberapa elemen HTML Bloom Within tidak ditemukan. Periksa kembali index.html."
  );
}


/* =========================================
   6. FUNGSI MEMBUAT ILUSTRASI SVG
========================================= */

function createFlowerSVG(flowerId) {

  const flower = FLOWERS.find(
    item => item.id === flowerId
  );

  if (!flower) return "";


  // Membuat ID gradien unik untuk setiap bunga.

  const gradientId =
    `flower-gradient-${flower.id}-${Math.random()
      .toString(36)
      .slice(2, 9)}`;


  // Membuat kelopak bunga.

  let petals = "";

  for (let i = 0; i < flower.count; i++) {

    const rotation = (360 / flower.count) * i;

    const color =
      i % 2 === 0
        ? flower.petal
        : flower.petalLight;

    petals += `
      <ellipse
        cx="0"
        cy="-67"
        rx="${flower.id === "iris" ? 29 : 25}"
        ry="${flower.id === "iris" ? 65 : 58}"
        fill="${color}"
        stroke="${flower.petal}"
        stroke-width="2"
        transform="rotate(${rotation})"
      />
    `;
  }


  // Membuat detail bagian tengah bunga.

  let centerDetails = "";

  if (flower.id === "sunflower") {

    for (let i = 0; i < 34; i++) {

      const angle = i * 2.4;

      const radius = 8 + (i % 7) * 4;

      const x = 210 + Math.cos(angle) * radius;

      const y = 190 + Math.sin(angle) * radius;

      centerDetails += `
        <circle
          cx="${x}"
          cy="${y}"
          r="2.5"
          fill="#DFAE54"
        />
      `;
    }

  } else {

    centerDetails = `
      <circle
        cx="210"
        cy="190"
        r="8"
        fill="#FFF2B9"
      />
    `;

  }


  // Menggabungkan seluruh elemen SVG.

  return `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 460"
      role="img"
      aria-label="Ilustrasi ${flower.name}"
    >

      <defs>
        <linearGradient
          id="${gradientId}"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stop-color="#FFF7E8"/>
          <stop offset="100%" stop-color="#F0E8D9"/>
        </linearGradient>
      </defs>

      <circle
        cx="210"
        cy="205"
        r="165"
        fill="url(#${gradientId})"
      />

      <!-- BATANG -->

      <path
        d="M210 228 C208 300 215 365 205 440"
        fill="none"
        stroke="${flower.leaf}"
        stroke-width="10"
        stroke-linecap="round"
      />

      <!-- DAUN KIRI -->

      <path
        d="M207 340 C143 285 96 303 81 339 C132 356 173 356 207 340Z"
        fill="${flower.leaf}"
      />

      <path
        d="M197 337 C156 326 126 326 94 337"
        fill="none"
        stroke="#D7DFC3"
        stroke-width="3"
      />

      <!-- DAUN KANAN -->

      <path
        d="M211 390 C269 333 316 349 337 382 C294 411 251 412 211 390Z"
        fill="${flower.leaf}"
      />

      <path
        d="M222 389 C260 376 293 377 325 385"
        fill="none"
        stroke="#D7DFC3"
        stroke-width="3"
      />

      <!-- KELOPAK -->

      <g transform="translate(210 190)">
        ${petals}
      </g>

      <!-- BAGIAN TENGAH BUNGA -->

      <circle
        cx="210"
        cy="190"
        r="${flower.id === "sunflower" ? 42 : 25}"
        fill="${flower.center}"
      />

      ${centerDetails}

    </svg>
  `;

}


/* =========================================
   7. MENAMPILKAN ILUSTRASI
========================================= */

function renderArtwork() {

   document.getElementById("heroArtwork").innerHTML =
    createFlowerSVG("lotus");

  document.getElementById("reflectionArtwork").innerHTML =
    createFlowerSVG("lavender");

}


/* =========================================
   8. MENGATUR TOMBOL HASIL TERSIMPAN
========================================= */

function updateSavedResultButton() {

  if (!savedResultButton) return;

  // Tombol hanya muncul jika hasil refleksi tersedia.

  savedResultButton.hidden = !currentResult;

}


/* =========================================
   9. NAVIGASI WEBSITE
========================================= */

function navigateTo(pageName) {

  const targetPage =
    document.getElementById(pageName);

  if (!targetPage) return;


  // Menyembunyikan seluruh bagian website.

  pages.forEach(page => {

    page.classList.remove("active");

  });


  // Menampilkan bagian yang dipilih.

  targetPage.classList.add("active");


  // Memperbarui menu navigasi.

  navLinks.forEach(link => {

    link.classList.toggle(
      "active",
      link.dataset.nav === pageName
    );

  });


  currentPage = pageName;


  // Memuat hasil refleksi ketika membuka bagian hasil.

  if (pageName === "result") {

    renderResult();

  }


  // Menutup menu navigasi pada HP.

  navLinksContainer.classList.remove("nav-open");

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.textContent = "☰";


  // Mengembalikan posisi halaman ke atas.

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =========================================
   10. EVENT NAVIGASI
========================================= */

document.addEventListener("click", function(event) {

  const navigationButton =
    event.target.closest("[data-nav]");

  if (!navigationButton) return;


  // Mencegah tautan # mengubah posisi halaman.

  if (navigationButton.tagName === "A") {

    event.preventDefault();

  }


  const pageName = navigationButton.dataset.nav;

  navigateTo(pageName);

});


/* =========================================
   11. MENU RESPONSIF HP
========================================= */

menuToggle.addEventListener("click", function() {

  const isOpen =
    navLinksContainer.classList.toggle("nav-open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.textContent =
    isOpen ? "×" : "☰";

});


/* =========================================
   12. MENAMPILKAN PERTANYAAN
========================================= */

function renderQuestion() {

  const question = QUESTIONS[currentQuestion];

  if (!question) return;


  // Nomor pertanyaan.

  questionCounter.textContent =
    `Pertanyaan ${currentQuestion + 1} dari ${QUESTIONS.length}`;

  questionNumber.textContent =
    String(currentQuestion + 1).padStart(2, "0");


  // Isi pertanyaan.

  questionPrompt.textContent =
    question.prompt;

  questionDescription.textContent =
    question.description;


  // Indikator progres.

  const progress =
    ((currentQuestion + 1) / QUESTIONS.length) * 100;

  progressFill.style.width =
    `${progress}%`;

  progressPercentage.textContent =
    `${Math.round(progress)}%`;


  // Menghapus pilihan jawaban sebelumnya.

  answerList.innerHTML = "";


  // Membuat pilihan jawaban.

  question.options.forEach((option, index) => {

    const button = document.createElement("button");

    button.type = "button";

    button.className = "answer-option";

    button.setAttribute("role", "radio");


    const isSelected =
      answers[currentQuestion] === index;

    button.setAttribute(
      "aria-checked",
      String(isSelected)
    );


    if (isSelected) {

      button.classList.add("answer-selected");

    }


    button.innerHTML = `
      <span class="answer-letter">
        ${String.fromCharCode(65 + index)}
      </span>

      <span class="answer-radio">
        ${isSelected ? "<span></span>" : ""}
      </span>

      <span class="answer-text">
        ${option.text}
      </span>
    `;


    button.addEventListener("click", function() {

      answers[currentQuestion] = index;

      renderQuestion();

    });


    answerList.appendChild(button);

  });


  // Tombol sebelumnya.

  previousButton.disabled =
    currentQuestion === 0;


  // Tombol selanjutnya.

  nextButton.disabled =
    answers[currentQuestion] === null;

  nextButton.textContent =
    currentQuestion === QUESTIONS.length - 1
      ? "Lihat Hasil →"
      : "Selanjutnya →";

}


/* =========================================
   13. TOMBOL SEBELUMNYA
========================================= */

previousButton.addEventListener("click", function() {

  if (currentQuestion > 0) {

    currentQuestion--;

    renderQuestion();

  }

});


/* =========================================
   14. TOMBOL SELANJUTNYA
========================================= */

nextButton.addEventListener("click", function() {

  if (answers[currentQuestion] === null) return;


  if (currentQuestion < QUESTIONS.length - 1) {

    currentQuestion++;

    renderQuestion();

  } else {

    calculateResult();

  }

});


/* =========================================
   15. MENGHITUNG HASIL REFLEKSI
========================================= */

function calculateResult() {

  const scores = {

    sunflower: 0,
    lavender: 0,
    iris: 0,
    lotus: 0

  };


  const selectedFlowers = [];


  // Menghitung skor berdasarkan jawaban.

  answers.forEach((answerIndex, questionIndex) => {

    const selectedOption =
      QUESTIONS[questionIndex].options[answerIndex];

    if (!selectedOption) return;

    const flowerId = selectedOption.flower;

    scores[flowerId]++;

    selectedFlowers.push(flowerId);

  });


  // Mencari skor tertinggi.

  const highestScore =
    Math.max(...Object.values(scores));


  // Apabila skor seri, pilihan pertama yang
  // memiliki skor tertinggi akan menjadi hasil.

  const winner = selectedFlowers.find(
    flowerId => scores[flowerId] === highestScore
  );

  if (!winner) return;


  // Menyimpan hasil sementara di variabel.

  currentResult = {

    answers: [...answers],

    flowerId: winner,

    completedAt: new Date().toISOString()

  };


  // MENYIMPAN HASIL KE LOCALSTORAGE.

  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(currentResult)
    );

  } catch (error) {

    console.warn(
      "Hasil refleksi tidak dapat disimpan di browser.",
      error
    );

  }


  // Menampilkan tombol Lihat Hasil Sebelumnya.

  updateSavedResultButton();


  // Membuka halaman hasil.

  navigateTo("result");

}


/* =========================================
   16. MEMUAT HASIL REFLEKSI TERSIMPAN
========================================= */

function loadSavedResult() {

  try {

    // Mengambil data dari localStorage.

    const savedData =
      localStorage.getItem(STORAGE_KEY);

    if (!savedData) {

      currentResult = null;

      return;

    }


    // Mengubah teks JSON menjadi objek JavaScript.

    const parsed = JSON.parse(savedData);


    // Memastikan bunga yang tersimpan valid.

    const validFlower = FLOWERS.some(
      flower => flower.id === parsed.flowerId
    );


    // Memastikan jumlah dan isi jawaban valid.

    const validAnswers =
      Array.isArray(parsed.answers) &&
      parsed.answers.length === QUESTIONS.length &&
      parsed.answers.every(
        (answer, index) =>
          Number.isInteger(answer) &&
          QUESTIONS[index].options[answer] !== undefined
      );


    // Memastikan data waktu tersedia.

    const validDate =
      typeof parsed.completedAt === "string";


    if (validFlower && validAnswers && validDate) {

      currentResult = parsed;

      // Mengembalikan jawaban sebelumnya.

      answers = [...parsed.answers];

    } else {

      currentResult = null;

    }

  } catch (error) {

    console.warn(
      "Data hasil refleksi tidak dapat dibaca.",
      error
    );

    currentResult = null;

  }

}


/* =========================================
   17. MENAMPILKAN HASIL REFLEKSI
========================================= */

function renderResult() {

  // Jika belum pernah menyelesaikan refleksi.

  if (!currentResult) {

    emptyResult.hidden = false;

    resultContent.hidden = true;

    resultActions.hidden = true;

    resultDisclaimer.hidden = true;

    return;

  }


  // Mengambil informasi bunga.

  const flower = FLOWERS.find(
    item => item.id === currentResult.flowerId
  );

  if (!flower) return;


  // Mengatur tampilan.

  emptyResult.hidden = true;

  resultContent.hidden = false;

  resultActions.hidden = false;

  resultDisclaimer.hidden = false;


  // Nama bunga.

  document.getElementById("resultFlowerName")
    .textContent = flower.name;


  // Ilustrasi.

  document.getElementById("resultArtwork")
    .innerHTML = createFlowerSVG(flower.id);


  // Karakteristik bunga.

  const traitsContainer =
    document.getElementById("resultTraits");

  traitsContainer.innerHTML = "";


  flower.traits.forEach(trait => {

    const span = document.createElement("span");

    span.className = "result-trait";

    span.textContent = trait;

    traitsContainer.appendChild(span);

  });


  // Deskripsi.

  document.getElementById("resultDescription")
    .textContent = flower.description;


  // Pesan positif.

  document.getElementById("resultMessage")
    .textContent = flower.message;


  // Kutipan.

  document.getElementById("resultQuote")
    .textContent = `“${flower.quote}”`;


  // Memastikan tombol hasil sebelumnya terlihat.

  updateSavedResultButton();

}


/* =========================================
   18. MENGULANGI REFLEKSI
========================================= */

document.getElementById("restartReflection")
  .addEventListener("click", function() {

    // Menghapus jawaban sebelumnya.

    answers = Array(QUESTIONS.length).fill(null);

    currentQuestion = 0;

    currentResult = null;


    // Menghapus hasil dari penyimpanan browser.

    try {

      localStorage.removeItem(STORAGE_KEY);

    } catch (error) {

      console.warn(
        "Data hasil lama tidak dapat dihapus.",
        error
      );

    }


    // Menyembunyikan tombol hasil sebelumnya.

    updateSavedResultButton();


    // Menampilkan kembali pertanyaan pertama.

    renderQuestion();

    navigateTo("reflection");

  });


/* =========================================
   19. MENAMPILKAN GALERI BUNGA
========================================= */

function renderGallery() {

  const galleryGrid =
    document.getElementById("galleryGrid");

  galleryGrid.innerHTML = "";


  FLOWERS.forEach(flower => {

    const card = document.createElement("article");

    card.className = "flower-card";


    const traitsHTML = flower.traits.map(
      trait => `
        <span class="trait-tag">
          ${trait}
        </span>
      `
    ).join("");


    card.innerHTML = `

      <div class="flower-card-art flower-${flower.id}">
        ${createFlowerSVG(flower.id)}
      </div>

      <div class="flower-card-content">

        <h2>${flower.name}</h2>

        <div class="trait-list">
          ${traitsHTML}
        </div>

        <p>${flower.description}</p>

        <button
          type="button"
          class="button button-outline flower-detail-button"
          data-flower-detail="${flower.id}"
        >
          Lihat Detail →
        </button>

      </div>

    `;


    galleryGrid.appendChild(card);

  });

}


/* =========================================
   20. MENAMPILKAN DETAIL BUNGA
========================================= */

function showFlowerDetail(flowerId) {

  const flower = FLOWERS.find(
    item => item.id === flowerId
  );

  if (!flower) return;


  // Membuat daftar karakteristik.

  const traitsHTML = flower.traits.map(
    trait => `
      <span class="trait-tag">
        ${trait}
      </span>
    `
  ).join("");


  // Menampilkan informasi bunga.

  flowerDetail.innerHTML = `

    <div class="modal-layout">

      <div class="modal-art flower-${flower.id}">
        ${createFlowerSVG(flower.id)}
      </div>

      <div class="modal-content">

        <span class="eyebrow">
          MAKNA BUNGA
        </span>

        <h2>${flower.name}</h2>

        <div class="trait-list">
          ${traitsHTML}
        </div>

        <p>${flower.description}</p>

        <blockquote>
          “${flower.quote}”
        </blockquote>

        <p>${flower.message}</p>

      </div>

    </div>

  `;


  flowerDialog.showModal();

}


/* =========================================
   21. EVENT DETAIL BUNGA
========================================= */

document.addEventListener("click", function(event) {

  const detailButton =
    event.target.closest("[data-flower-detail]");

  if (!detailButton) return;


  const flowerId =
    detailButton.dataset.flowerDetail;

  showFlowerDetail(flowerId);

});


/* =========================================
   22. MENUTUP MODAL
========================================= */

document.getElementById("closeModal")
  .addEventListener("click", function() {

    flowerDialog.close();

  });


flowerDialog.addEventListener("click", function(event) {

  if (event.target === flowerDialog) {

    flowerDialog.close();

  }

});


/* =========================================
   23. FUNGSI MEMBUAT TEKS SVG
========================================= */

function escapeXML(text) {

  return String(text).replace(/[<>&'"]/g, character => {

    const entities = {

      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;"

    };

    return entities[character];

  });

}


/* =========================================
   24. MEMBAGI TEKS MENJADI BEBERAPA BARIS
========================================= */

function wrapText(text, maximumLength = 48) {

  const words = text.split(/\s+/);

  const lines = [];

  let line = "";


  words.forEach(word => {

    const testLine =
      line ? `${line} ${word}` : word;

    if (testLine.length > maximumLength && line) {

      lines.push(line);

      line = word;

    } else {

      line = testLine;

    }

  });


  if (line) {

    lines.push(line);

  }


  return lines;

}


/* =========================================
   25. MENGUNDUH HASIL REFLEKSI SEBAGAI PNG
========================================= */

async function downloadResult() {

  if (!currentResult) return;


  const flower = FLOWERS.find(
    item => item.id === currentResult.flowerId
  );

  if (!flower) return;


  const downloadButton =
    document.getElementById("downloadResult");

  const originalText =
    downloadButton.textContent;

  downloadButton.disabled = true;

  downloadButton.textContent =
    "Menyiapkan gambar...";


  try {

    // Membuat ilustrasi tanpa elemen SVG pembungkus.

    const artwork = createFlowerSVG(flower.id)
      .replace(/^<svg\b[^>]*>/, "")
      .replace(/<\/svg>\s*$/, "");


    // Membagi deskripsi dan kutipan ke beberapa baris.

    const descriptionLines =
      wrapText(flower.description, 49);

    const quoteLines =
      wrapText(flower.quote, 45);


    // Membuat bagian teks deskripsi.

    const descriptionSVG =
      descriptionLines.map((line, index) => `

        <tspan
          x="600"
          dy="${index === 0 ? 0 : 42}"
        >
          ${escapeXML(line)}
        </tspan>

      `).join("");


    // Membuat bagian teks kutipan.

    const quoteSVG =
      quoteLines.map((line, index) => `

        <tspan
          x="600"
          dy="${index === 0 ? 0 : 42}"
        >
          ${escapeXML(line)}
        </tspan>

      `).join("");


    // Membuat teks karakteristik.

    const traits = flower.traits
      .map(trait => escapeXML(trait))
      .join("  •  ");


    // Membuat desain poster hasil refleksi.

    const posterSVG = `

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1200"
        height="1400"
        viewBox="0 0 1200 1400"
      >

        <defs>

          <linearGradient
            id="posterBg"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stop-color="#FFFDF9"/>
            <stop offset="100%" stop-color="#F1EBDD"/>
          </linearGradient>

        </defs>


        <rect
          width="1200"
          height="1400"
          fill="url(#posterBg)"
        />


        <circle
          cx="600"
          cy="400"
          r="320"
          fill="#EEE8D7"
        />


        <text
          x="600"
          y="95"
          text-anchor="middle"
          font-size="54"
          font-family="Georgia, serif"
          fill="#526B42"
        >
          Bloom Within
        </text>


        <text
          x="600"
          y="150"
          text-anchor="middle"
          font-size="22"
          letter-spacing="5"
          fill="#77766E"
          font-family="Arial, sans-serif"
        >
          KARYA REFLEKSI DIRI
        </text>


        <svg
          x="380"
          y="170"
          width="440"
          height="482"
          viewBox="0 0 420 460"
        >

          ${artwork}

        </svg>


        <text
          x="600"
          y="750"
          text-anchor="middle"
          font-size="60"
          font-family="Georgia, serif"
          font-style="italic"
          fill="#3C4634"
        >
          ${escapeXML(flower.name)}
        </text>


        <text
          x="600"
          y="815"
          text-anchor="middle"
          font-size="27"
          font-family="Arial, sans-serif"
          fill="#71865D"
        >
          ${traits}
        </text>


        <text
          x="600"
          y="900"
          text-anchor="middle"
          font-size="26"
          font-family="Arial, sans-serif"
          fill="#51483E"
        >
          ${descriptionSVG}
        </text>


        <text
          x="600"
          y="1110"
          text-anchor="middle"
          font-size="25"
          font-style="italic"
          font-family="Georgia, serif"
          fill="#526B42"
        >
          ${quoteSVG}
        </text>


        <text
          x="600"
          y="1305"
          text-anchor="middle"
          font-size="23"
          font-family="Georgia, serif"
          fill="#77766E"
        >
          Tumbuh dengan Caraku Sendiri
        </text>


        <text
          x="600"
          y="1345"
          text-anchor="middle"
          font-size="17"
          font-family="Arial, sans-serif"
          fill="#99958A"
        >
          Bloom Within
        </text>


      </svg>

    `;


    // Mengubah SVG menjadi Blob.

    const imageBlob = new Blob(
      [posterSVG],
      {
        type: "image/svg+xml;charset=utf-8"
      }
    );


    const imageURL =
      URL.createObjectURL(imageBlob);

    const image = new Image();


    // Memuat gambar SVG.

    await new Promise((resolve, reject) => {

      image.onload = resolve;

      image.onerror = reject;

      image.src = imageURL;

    });


    // Membuat canvas untuk mengubah SVG menjadi PNG.

    const canvas = document.createElement("canvas");

    canvas.width = 1200;

    canvas.height = 1400;


    const context = canvas.getContext("2d");

    if (!context) {

      URL.revokeObjectURL(imageURL);

      throw new Error("Canvas tidak tersedia.");

    }


    context.drawImage(
      image,
      0,
      0,
      canvas.width,
      canvas.height
    );


    URL.revokeObjectURL(imageURL);


    // Mengubah canvas menjadi PNG.

    const pngBlob = await new Promise(resolve => {

      canvas.toBlob(resolve, "image/png");

    });


    if (!pngBlob) {

      throw new Error("Gambar tidak berhasil dibuat.");

    }


    // Membuat tautan unduhan.

    const pngURL =
      URL.createObjectURL(pngBlob);

    const link = document.createElement("a");

    link.href = pngURL;

    link.download =
      `bloom-within-${flower.id}.png`;


    document.body.appendChild(link);

    link.click();

    link.remove();


    URL.revokeObjectURL(pngURL);


  } catch (error) {

    console.error(
      "Gagal mengunduh gambar:",
      error
    );

    alert(
      "Maaf, gambar belum berhasil diunduh. Silakan coba kembali."
    );

  } finally {

    downloadButton.disabled = false;

    downloadButton.textContent = originalText;

  }

}


/* =========================================
   26. EVENT TOMBOL UNDUH
========================================= */

document.getElementById("downloadResult")
  .addEventListener("click", downloadResult);


/* =========================================
   27. MEMBAGIKAN HASIL REFLEKSI
========================================= */

async function shareResult() {

  if (!currentResult) return;


  const flower = FLOWERS.find(
    item => item.id === currentResult.flowerId
  );

  if (!flower) return;


  const shareText =
    `Hasil refleksiku di Bloom Within adalah ${flower.name}. ` +
    `${flower.quote}`;


  try {

    // Menggunakan fitur berbagi bawaan browser.

    if (navigator.share) {

      await navigator.share({

        title: "Bloom Within — Hasil Refleksi",

        text: shareText

      });

    }

    // Jika tidak tersedia, salin teks ke clipboard.

    else if (navigator.clipboard) {

      await navigator.clipboard.writeText(shareText);

      alert(
        "Teks hasil refleksi berhasil disalin."
      );

    }

    else {

      alert(
        "Fitur berbagi tidak tersedia pada browser ini."
      );

    }

  } catch (error) {

    if (error.name === "AbortError") return;

    console.error(error);

    alert(
      "Hasil refleksi belum berhasil dibagikan."
    );

  }

}


/* =========================================
   28. EVENT TOMBOL BAGIKAN
========================================= */

document.getElementById("shareResult")
  .addEventListener("click", shareResult);


/* =========================================
   29. MEMUAT WEBSITE
========================================= */

function initializeWebsite() {

  // 1. Memuat hasil refleksi sebelumnya.

  loadSavedResult();


  // 2. Mengatur tampilan tombol hasil tersimpan.

  updateSavedResultButton();


  // 3. Menampilkan ilustrasi bunga.

  renderArtwork();


  // 4. Menampilkan galeri bunga.

  renderGallery();


  // 5. Menampilkan pertanyaan pertama.

  renderQuestion();


  // 6. Mengatur tampilan halaman hasil.

  renderResult();


  // 7. Membuka Beranda sebagai halaman awal.

  navigateTo("home");

}


// Menjalankan seluruh proses inisialisasi.

initializeWebsite();
