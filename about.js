// Language content
const content = {
  en: {
    heroTitle: "Dive Into the World of Anime",
    heroText: "Anime is more than just entertainment; it's an art form that captures stories, emotions, and cultures from Japan. Explore popular series, timeless classics, and hidden gems all in one place.",
    missionTitle: "What is Anime?",
    missionText: "Anime refers to animated works from Japan, known for vibrant characters, imaginative worlds, and compelling stories that appeal to all ages.",
    featuresTitle: "Anime Genres",
    featuresList: [
      "🎬 Action & Adventure - Thrilling stories and epic battles",
      "❤️ Romance - Heartwarming and emotional tales",
      "😂 Comedy - Laughter and fun for everyone",
      "😱 Horror & Mystery - Spine-chilling and suspenseful plots",
      "🌌 Sci-Fi & Fantasy - Imaginative worlds and extraordinary powers",
      "🏫 Slice of Life - Everyday stories with relatable experiences"
    ],
    apiTitle: "Popularity of Anime",
    apiText: "Anime has grown globally, influencing fashion, gaming, and pop culture. With thousands of series available, fans can discover new favorites and revisit classics anytime.",
    communityTitle: "Why Watch Anime?",
    communityText: "Anime provides entertainment, emotional depth, and cultural insight. It inspires creativity, storytelling, and brings together communities of fans worldwide.",
    funTitle: "Fun Facts",
    funText: "Did you know? The first modern anime dates back to the early 20th century, and today there are over 15,000 series listed on MyAnimeList!",
    faq: [
      {
        question: "What is Anime App?",
        answer: "Anime App is a platform to explore latest and popular anime using the Jikan API from MyAnimeList."
      },
      {
        question: "Can I watch anime here?",
        answer: "This app provides information, scores, and synopsis. Watching depends on official sources."
      },
      {
        question: "Can I search by genre?",
        answer: "Yes! Search and genre filter are available on the Anime page."
      }
    ]
  },
  id: {
    heroTitle: "Selami Dunia Anime",
    heroText: "Anime lebih dari sekadar hiburan; ini adalah bentuk seni yang menampilkan cerita, emosi, dan budaya Jepang. Jelajahi seri populer, klasik abadi, dan hidden gems di satu tempat.",
    missionTitle: "Apa itu Anime?",
    missionText: "Anime adalah karya animasi dari Jepang, terkenal dengan karakter yang hidup, dunia imajinatif, dan cerita menarik yang disukai semua usia.",
    featuresTitle: "Genre Anime",
    featuresList: [
      "🎬 Aksi & Petualangan - Cerita mendebarkan dan pertarungan epik",
      "❤️ Romansa - Kisah yang menyentuh hati dan emosional",
      "😂 Komedi - Tawa dan kesenangan untuk semua orang",
      "😱 Horor & Misteri - Alur cerita menegangkan dan menyeramkan",
      "🌌 Sci-Fi & Fantasi - Dunia imajinatif dan kekuatan luar biasa",
      "🏫 Slice of Life - Cerita sehari-hari dengan pengalaman yang bisa dirasakan"
    ],
    apiTitle: "Popularitas Anime",
    apiText: "Anime telah berkembang secara global, memengaruhi fashion, game, dan budaya pop. Dengan ribuan seri yang tersedia, penggemar bisa menemukan favorit baru dan menikmati klasik kapan saja.",
    communityTitle: "Mengapa Menonton Anime?",
    communityText: "Anime memberikan hiburan, kedalaman emosi, dan wawasan budaya. Ini menginspirasi kreativitas, bercerita, dan menyatukan komunitas penggemar di seluruh dunia.",
    funTitle: "Fakta Menarik",
    funText: "Tahukah kamu? Anime modern pertama muncul pada awal abad ke-20, dan kini ada lebih dari 15.000 seri yang tercatat di MyAnimeList!",
    faq: [
      {
        question: "Apa itu Anime App?",
        answer: "Anime App adalah platform untuk menjelajahi anime terbaru dan populer menggunakan Jikan API dari MyAnimeList."
      },
      {
        question: "Bisakah saya menonton anime di sini?",
        answer: "Aplikasi ini menyediakan informasi, skor, dan sinopsis. Menonton tergantung sumber resmi."
      },
      {
        question: "Bisakah saya mencari berdasarkan genre?",
        answer: "Ya! Pencarian dan filter genre tersedia di halaman Anime."
      }
    ]
  }
};

// Function to switch language
function switchLanguage(lang){
  document.getElementById("hero-title").textContent = content[lang].heroTitle;
  document.getElementById("hero-text").textContent = content[lang].heroText;
  document.getElementById("mission-title").textContent = content[lang].missionTitle;
  document.getElementById("mission-text").textContent = content[lang].missionText;
  document.getElementById("features-title").textContent = content[lang].featuresTitle;

  const featuresList = document.getElementById("features-list");
  featuresList.innerHTML = "";
  content[lang].featuresList.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    featuresList.appendChild(li);
  });

  document.getElementById("api-title").textContent = content[lang].apiTitle;
  document.getElementById("api-text").textContent = content[lang].apiText;
  document.getElementById("community-title").textContent = content[lang].communityTitle;
  document.getElementById("community-text").textContent = content[lang].communityText;
  document.getElementById("fun-title").textContent = content[lang].funTitle;
  document.getElementById("fun-text").textContent = content[lang].funText;

  // FAQ
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item, index) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer p");
    question.textContent = content[lang].faq[index].question;
    answer.textContent = content[lang].faq[index].answer;
  });

  // toggle active button
  document.getElementById("enBtn").classList.toggle("active", lang === "en");
  document.getElementById("idBtn").classList.toggle("active", lang === "id");
}

// Language toggle buttons
document.getElementById("enBtn").addEventListener("click", () => switchLanguage("en"));
document.getElementById("idBtn").addEventListener("click", () => switchLanguage("id"));

// FAQ accordion
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

// Back to Top Button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if(window.scrollY > 300) backToTop.style.display = "block";
  else backToTop.style.display = "none";

  // Fade-in on scroll
  document.querySelectorAll(".fade-in").forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50){
      el.classList.add("visible");
    }
  });
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Initial load
switchLanguage("en");
window.dispatchEvent(new Event("scroll"));
