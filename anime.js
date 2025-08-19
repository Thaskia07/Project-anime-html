document.addEventListener("DOMContentLoaded", () => {
  const animeList = document.getElementById("anime-list");
  const searchInput = document.getElementById("search");
  const genreFilter = document.getElementById("genre-filter");
  const loadMoreBtn = document.getElementById("load-more");

  let allAnime = [];
  let currentPage = 1;

  // styling grid list
  animeList.style.display = "grid";
  animeList.style.gridTemplateColumns = "repeat(5, 1fr)";
  animeList.style.gap = "20px";
  animeList.style.padding = "20px";

  // fetch top anime per halaman
  function fetchAnime(page = 1) {
    fetch(`https://api.jikan.moe/v4/top/anime?page=${page}`)
      .then(res => res.json())
      .then(data => {
        allAnime = allAnime.concat(data.data); // gabung list
        displayAnime(allAnime);
        populateGenres(data.data);
      })
      .catch(err => console.error(err));
  }

  // tampilkan list anime
  function displayAnime(list) {
    animeList.innerHTML = "";
    list.forEach(anime => {
      const div = document.createElement("div");
      div.style.background = "#222";
      div.style.borderRadius = "10px";
      div.style.overflow = "hidden";
      div.style.textAlign = "center";
      div.style.padding = "10px";
      div.style.transition = "transform 0.3s";

      div.innerHTML = `
        <img src="${anime.images.jpg.image_url}" alt="${anime.title}" 
             style="width:100%; height:250px; object-fit:cover; border-radius:8px;">
        <h3 style="margin:10px 0; font-size:16px; color:#fff;">${anime.title}</h3>
        <p style="color:#0af; font-size:12px;">Score: ${anime.score || "N/A"}</p>
        <button style="margin-top:5px; color:#0af; background:none; border:1px solid #0af; padding:5px 10px; border-radius:6px; cursor:pointer;">
          Lihat Detail
        </button>
      `;

      // tombol detail
      const detailBtn = div.querySelector("button");
      detailBtn.addEventListener("click", () => showDetail(anime.mal_id));

      // efek hover
      div.addEventListener("mouseenter", () => div.style.transform = "scale(1.05)");
      div.addEventListener("mouseleave", () => div.style.transform = "scale(1)");

      animeList.appendChild(div);
    });
  }

  // tampilkan modal detail anime
  function showDetail(mal_id) {
    fetch(`https://api.jikan.moe/v4/anime/${mal_id}`)
      .then(res => res.json())
      .then(detail => {
        const data = detail.data;
        const synopsis = data.synopsis || "Tidak ada deskripsi";
        const episodes = data.episodes || "Unknown";
        const rating = data.score || "N/A";
        const studio = data.studios.length > 0 ? data.studios[0].name : "Unknown";
        const trailer = data.trailer && data.trailer.url ? data.trailer.url : null;

        document.getElementById("detail-image").src = data.images.jpg.image_url;
        document.getElementById("detail-title").textContent = data.title;
        document.getElementById("detail-sinopsis").textContent = synopsis;
        document.getElementById("detail-episodes").textContent = episodes;
        document.getElementById("detail-rating").textContent = rating;
        document.getElementById("detail-studio").textContent = studio;

        const trailerLink = document.getElementById("detail-trailer");
        if (trailer) {
          trailerLink.href = trailer;
          trailerLink.style.display = "inline-block";
        } else {
          trailerLink.style.display = "none";
        }

        document.getElementById("anime-detail-modal").style.display = "block";
      })
      .catch(err => console.error("Error fetch detail:", err));
  }

  // filter search
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;
    let filtered = allAnime.filter(anime => anime.title.toLowerCase().includes(query));

    if (selectedGenre) {
      filtered = filtered.filter(anime => anime.genres && anime.genres.some(g => g.name === selectedGenre));
    }

    displayAnime(filtered);
  });

  // isi dropdown genre
  function populateGenres(list) {
    if (!genreFilter.querySelector('option[value=""]')) {
      const allOption = document.createElement("option");
      allOption.value = "";
      allOption.textContent = "All Genres";
      genreFilter.appendChild(allOption);
    }

    list.forEach(anime => {
      if (anime.genres) {
        anime.genres.forEach(g => {
          if (![...genreFilter.options].some(opt => opt.value === g.name)) {
            const option = document.createElement("option");
            option.value = g.name;
            option.textContent = g.name;
            genreFilter.appendChild(option);
          }
        });
      }
    });
  }

  genreFilter.addEventListener("change", () => {
    const selected = genreFilter.value;
    const query = searchInput.value.toLowerCase();
    let filtered = allAnime;

    if (selected) {
      filtered = filtered.filter(anime => anime.genres && anime.genres.some(g => g.name === selected));
    }

    if (query) {
      filtered = filtered.filter(anime => anime.title.toLowerCase().includes(query));
    }

    displayAnime(filtered);
  });

  // load more
  loadMoreBtn.addEventListener("click", () => {
    currentPage++;
    fetchAnime(currentPage);
  });

  // modal close
  const modal = document.getElementById("anime-detail-modal");
  const closeModal = document.getElementById("close-modal");
  closeModal.onclick = () => modal.style.display = "none";
  window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; }

  // pertama kali fetch
  fetchAnime(currentPage);
});
