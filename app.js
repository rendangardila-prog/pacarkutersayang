const $ = s => document.querySelector(s);
const screen = $("#screen"), tab = $("#tab"), closeBtn = $("#close"), modal = $("#modal"), stage = $("#stage");
const audio = new Audio();
let timers = [];
let galleryTrigger = null;
const backgroundSong = "audio/Jaz - Bersamamu (Official Lyric Video) [D-VytLhH-KE].mp3";
const backgroundSongStart = 5;
const storySong = "audio/Melamarmu - Badai Romantic Project (official lyrics) [oXrsn1K6660].mp3";
const storySongStart = 60;
let backgroundMusicTime = 0;
let backgroundMusicStarted = false;

const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const cutout = (name, cls = "") => `<img class="cutout ${cls}" src="asssets/cutouts/${name}" alt="">`;
// Jika foto belum ada, tampil kotak berisi nama filenya
const photo = (src, cls = "") => `<div class="photo ${cls}" data-name="${src}"><img src="${src}" alt="" onerror="this.remove()"></div>`;
const btn = (label, go, cls = "") => `<button class="btn ${cls}" data-go="${go}">${label}</button>`;
const title = (a, b, c) => `<h1 class="title"><em>${a}</em><span>${b}</span><span>${c}</span></h1>`;

function show(name, arg) {
  timers.forEach(clearTimeout); timers = [];
  const previousScene = stage.dataset.scene;
  if (name === "story" && previousScene !== "story") {
    if (audio.dataset.i === "background") backgroundMusicTime = audio.currentTime;
    startStoryMusic();
  } else if (name === "memory" && ["background", "story"].includes(audio.dataset.i)) {
    if (audio.dataset.i === "background") backgroundMusicTime = audio.currentTime;
    audio.pause();
  } else if (previousScene === "story" && name !== "story" && audio.dataset.i === "story") {
    audio.pause();
    if (backgroundMusicStarted) startBackgroundMusic(backgroundMusicTime);
  } else if (previousScene === "memory" && name !== "memory" && backgroundMusicStarted) {
    startBackgroundMusic(backgroundMusicTime);
  } else if (previousScene === "music" && name !== "music" &&
      backgroundMusicStarted && audio.dataset.i !== "background") {
    startBackgroundMusic(backgroundMusicTime);
  }
  modal.hidden = true;
  modal.classList.remove("gallery-lightbox");
  galleryTrigger = null;
  stage.dataset.scene = name;
  closeBtn.hidden = ["start", "loading", "menu"].includes(name);
  tab.textContent = "♥";
  screens[name](arg);
  tab.textContent = "Lukman ♥ Ulis";
}

const screens = {
  start() {
    tab.innerHTML = "PLAYER 1 ♥ PLAYER 2";
    screen.innerHTML = `${title("How", "WE became", "US")}
      ${btn("▶ START LORE ♡", "loading", "light big")}
      <p class="note">⚠ ${CONFIG.warningStart}</p><small>${CONFIG.studio}</small>
      <div class="corner left">${cutout("boy_chibi.png","start-character")}</div><div class="corner right">${cutout("girl_chibi.png","start-character")}</div>`;
  },
  loading() {
    tab.innerHTML = "LOADING ♥ PLEASE WAIT";
    screen.innerHTML = `${title("How", "WE became", "US")}
      <div class="walk"><div class="from-left">${cutout("boy_chibi.png","loading-character")}</div><div class="pop">${cutout("18_heart_large.png","heart")}</div><div class="from-right">${cutout("girl_chibi.png","loading-character")}</div></div>
      <div class="bar load"><i></i></div>${btn("Click to skip loading", "menu")}`;
    later(() => show("menu"), 6000);
  },
  menu() {
    const items = [["stats","06_player_stats_tile.png"],["warning","07_main_story_tile.png"],["missions","08_coop_missions_tile.png"],["secret","09_secret_data_tile.png"],["music","10_love_soundtrack_tile.png"]];
    screen.innerHTML = `${badge()}<div class="resource-icons" aria-label="Player resources">
      ${cutout("03_heart_counter.png","resource-counter")} ${cutout("04_coin_counter.png","resource-counter")}
      <button class="resource-close" data-go="start" aria-label="Kembali ke halaman awal">${cutout("05_close_button.png")}</button>
      </div><h2>Welcome back, love birds!</h2><p>♥ What will we do today? ♥</p>
      <nav class="menu">${items.map(([go, image]) => `<button data-go="${go}" aria-label="${go}" style="background-image:url('asssets/cutouts/${image}')"></button>`).join("")}</nav>`;
  },
  stats(n = 0) {
    const p = CONFIG.players[n];
    tab.innerHTML = "PLAYER ♥ STATS";
    screen.innerHTML = `<div class="resource-icons stats-resources" aria-label="Player resources">
        ${cutout("03_heart_counter.png","resource-counter")} ${cutout("04_coin_counter.png","resource-counter")}
      </div>
      <div class="stats-ornaments" aria-hidden="true">
        <span class="stats-star star-one">${sprite("star",4)}</span><span class="stats-star star-two">${sprite("star",3)}</span>
        <span class="stats-star star-three">${sprite("star",5)}</span>
        ${cutout("14_sparkle_large.png","stats-sparkle sparkle-one")}${cutout("17_sparkle_tiny.png","stats-sparkle sparkle-two")}
        ${cutout("16_sparkle_small.png","stats-sparkle sparkle-three")}
      </div>
      <div class="stats">
        <div class="stats-profile">
          <div class="tabs">${CONFIG.players.map((q, i) => `<button class="player-tab ${i === n ? "active" : ""}" data-stats="${i}">${q.tab}${i === n ? sprite("star",3) : ""}</button>`).join("")}</div>
          <div class="stats-photo-frame">${photo(p.photo, "portrait")}</div>
        </div>
        <div class="stats-details">
          <div class="player-info">
            <p><b>PLAYER ID:</b><u>${p.id}</u></p>
            <p><b>ROLE IN THIS LORE:</b><u>${p.role}</u></p>
          </div>
          <div class="stats-heading"><span></span>${cutout("20_heart_small.png","heading-heart")}<b>STATS</b>${cutout("20_heart_small.png","heading-heart")}<span></span></div>
          ${Object.entries(p.stats).map(([k, v]) => `<div class="stat">${cutout("20_heart_small.png","stat-heart")}<span>${k}</span><div class="bar"><i style="--w:${v}%"></i></div><b>${v}</b></div>`).join("")}
        </div>
      </div>${btn("NEXT", "menu", "next")}`;
  },
  warning() {
    screen.innerHTML = `<div class="story-warning">
      <img class="story-warning-book" src="asssets/cutouts/story-ui/storybook.png" alt="">
      <img class="story-warning-title" src="asssets/cutouts/story-ui/main-story-banner.png" alt="Mari Story">
      <img class="story-warning-label" src="asssets/cutouts/story-ui/warning-label.png" alt="Warning">
      <div class="story-warning-panel"><p>Opening this story may cause excessive smiling and kicking feet.<br>Continue?</p></div>
      <div class="story-warning-actions">${btn("YES", "opening")} ${btn("YES", "opening")}</div>
      </div>`;
  },
  opening() {
    screen.innerHTML = `<div class="opening-decorations" aria-hidden="true">
        ${cutout("20_heart_small.png","opening-ornament opening-heart-one")}
        ${cutout("19_heart_medium.png","opening-ornament opening-heart-two")}
        ${cutout("20_heart_small.png","opening-ornament opening-heart-three")}
        <span class="opening-ornament opening-star-one">${sprite("star",4)}</span>
        <span class="opening-ornament opening-star-two">${sprite("star",5)}</span>
        <span class="opening-ornament opening-star-three">${sprite("star",3)}</span>
      </div>
      <div class="push"><img class="cutout opening-character" src="asssets/Anak Pixel Mendorong Hati Berkilau.png" alt=""></div>
      <div class="opening-recipient">${cutout("girl_chibi.png","opening-character")}</div>${btn("NEXT", "dedication", "next")}`;
  },
  dedication() {
    screen.innerHTML = `<div class="enchanted-garden">
        <div class="garden-meadow" aria-hidden="true">
          <i class="garden-flower flower-one"></i><i class="garden-flower flower-two"></i>
          <i class="garden-flower flower-three"></i><i class="garden-flower flower-four"></i>
          <i class="garden-flower flower-five"></i><i class="garden-flower flower-six"></i>
          <i class="garden-flower flower-seven"></i><i class="garden-flower flower-eight"></i>
        </div>
        <div class="garden-fireflies" aria-hidden="true">
          <i class="firefly fly-one"></i><i class="firefly fly-two"></i><i class="firefly fly-three"></i>
          <i class="firefly fly-four"></i><i class="firefly fly-five"></i><i class="firefly fly-six"></i>
        </div>
        <div class="garden-photos" aria-label="Ilustrasi kenangan romantis">
          ${CONFIG.dedicationPhotos.map((src, i) => `<figure class="garden-photo garden-photo-${i + 1}">
            <img src="${src}" alt="Ilustrasi romantis ${i + 1}">
          </figure>`).join("")}
        </div>
        <span class="garden-heart" aria-hidden="true">♥</span>
        <p class="garden-quote quote-one">${esc(CONFIG.dedicationLines[0])}</p>
        <p class="garden-quote quote-two">${esc(CONFIG.dedicationLines[1])}</p>
        <p class="garden-quote quote-three">${esc(CONFIG.dedicationLines[2])}</p>
        <p class="garden-quote quote-four">${esc(CONFIG.dedicationLines[3])}</p>
        <div class="garden-copy">
          <p class="garden-with">With You</p>
          <p class="garden-and">and</p>
          <h2 class="garden-love">I Love You</h2>
          <p class="garden-favorite">You Are My Favorite Person</p>
          <p class="garden-forever">Forever With You</p>
        </div>
      </div>${btn("NEXT", "story", "next garden-next")}`;
  },
  story(page = 0) {
    const last = page >= CONFIG.story.length - 1;
    screen.innerHTML = `<div class="story-gallery" role="region" aria-label="Galeri perjalanan kenangan">
      <svg class="story-wires" viewBox="0 0 904 382" preserveAspectRatio="none" aria-hidden="true">
        <path class="memory-rope rope-one" d="M81 0 C74 10 88 19 81 28" pathLength="1"/>
        <path class="memory-rope rope-two" d="M823 0 C835 17 811 31 823 47" pathLength="1"/>
        <path class="memory-rope rope-three" d="M126 0 C105 70 145 151 126 226" pathLength="1"/>
        <path class="memory-rope rope-four" d="M814 0 C832 80 796 163 814 238" pathLength="1"/>
        <path class="journey-trace" d="M81 86 C245 8 690 20 823 106 C930 166 525 205 126 285 C70 335 625 214 814 297" pathLength="1"/>
        <path class="journey-dashes" d="M81 86 C245 8 690 20 823 106 C930 166 525 205 126 285 C70 335 625 214 814 297"/>
        <text class="journey-sparkle" x="448" y="53">♥</text>
        <text class="journey-sparkle" x="468" y="212">✦</text>
        <text class="journey-sparkle" x="430" y="330">♥</text>
      </svg>
      ${CONFIG.story[page].map(([src, text], i) => `<article class="memory-item memory-item-${i + 1}"
        style="--photo-delay:${1.55 + i * 0.38}s;--swing-delay:${2.25 + i * 0.38}s">
        <button class="memory-photo" type="button" data-gallery-src="${src}" aria-label="Perbesar foto kenangan ${i + 1}">
          <img src="${src}" alt="Foto kenangan ${i + 1}">
        </button>
        <p class="memory-caption">${esc(text)}</p>
      </article>`).join("")}
      </div>
      ${last ? btn("REPLAY MEMORY ▶", "memory", "next story-replay") : `<button class="btn next" data-story="${page + 1}">LANJUT</button>`}`;
  },
  memory() {
    screen.innerHTML = `<div class="frame"><video src="${CONFIG.memoryVideo}" controls autoplay playsinline></video></div>
      <div class="memory-hanging">
        <span class="memory-string" aria-hidden="true"></span>
        <span class="memory-ribbon" aria-hidden="true"></span>
        <img src="asssets/animasi/download.png" alt="Ilustrasi kenangan bersama">
      </div>${btn("NEXT", "menu", "next")}`;
  },
  missions() {
    tab.innerHTML = "MISI BERSAMA ♥";
    const max = 10000, start = max - CONFIG.missions.reduce((a, m) => a + m[1], 0);
    screen.innerHTML = `<div class="quest-bar">Level hubungan <span id="xp">${start} / ${max}</span><div class="bar"><i id="fill" style="width:${start / 100}%"></i></div></div>
      <div class="quests"><div><h3>Misi Utama</h3>${CONFIG.missions.map(([t, x]) => `<label><input type="checkbox" data-xp="${x}"> ${t}<span>+${x} EXP</span></label>`).join("")}</div>
      <div><h3>Misi Sampingan</h3>${CONFIG.sideQuests.map(t => `<label><input type="checkbox" checked disabled> ${t}</label>`).join("")}</div></div>
      <button class="btn" id="unlock" disabled>Terkunci hingga progres mencapai ${max}</button>`;
    screen.onchange = () => {
      const xp = [...screen.querySelectorAll("[data-xp]:checked")].reduce((a, c) => a + +c.dataset.xp, start);
      $("#xp").textContent = `${xp} / ${max}`; $("#fill").style.width = xp / 100 + "%";
      const done = xp >= max, u = $("#unlock");
      u.disabled = !done; u.textContent = done ? "Cerita berikutnya terbuka! ▶" : `Terkunci hingga progres mencapai ${max}`;
      if (done) u.dataset.go = "secret";
    };
  },
  secret() {
    screen.innerHTML = `${badge()}<p class="lead">Tidak semua hal penting tertulis dalam cerita utama.<br><br>Sebagian lainnya tersimpan di sini.</p>
      <div class="folders">${[...CONFIG.letters.map(l => l[0]), "Kenangan Favorit"].map((n, i) => `<button data-folder="${i}">
        <img class="folder-icon" src="asssets/Ikon Folder Piksel Merah Muda.png" alt=""><span>${n}</span>
      </button>`).join("")}</div>
      ${btn("LANJUT", "menu", "next")}`;
  },
  music() {
    screen.innerHTML = `<div class="hero">${photo("asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (3).jpeg", "cover")}<div><h1 class="script">The <small>sound</small> of us</h1>
      <p>The "this reminds me of you" playlist<br>Created for us, by us • ${CONFIG.songs.length} songs, ${total()}</p></div></div>
      <ol class="songs">${CONFIG.songs.map(([n, , d], i) => `<li><button data-song="${i}"><b>▶</b><span>${n}</span><em>${d}</em></button></li>`).join("")}</ol>
      <p id="msg">Klik lagu untuk memutar</p>${btn("THE FINAL SAVE", "ending", "next")}`;
  },
  ending() {
    tab.innerHTML = "PLAYER 1 ♥ PLAYER 2";
    const [a, b, c] = CONFIG.ending;
    screen.innerHTML = `${title("end", "of", "CHAPTER")}<div class="corner left">${cutout("21_bird_pink.png","bird")}${cutout("22_bird_blue.png","bird")}</div>
      <span class="bubble one">${a}</span><span class="bubble two">${b}</span><span class="bubble three">${c}</span>
      ${btn("▶ BACK TO WHERE IT STARTED ♡", "start", "light back")}`;
  }
};

function badge() { return `<div class="badge">${cutout("01_player_card.png","player-card")}</div>`; }
function total() {
  const s = CONFIG.songs.reduce((a, [, , d]) => { const [m, x] = d.split(":").map(Number); return a + m * 60 + x; }, 0);
  return `${Math.floor(s / 60)} min ${s % 60} sec`;
}
function openFolder(i) {
  modal.classList.remove("gallery-lightbox");
  galleryTrigger = null;
  const letter = CONFIG.letters[i];
  modal.innerHTML = `<div class="window"><header>${letter ? letter[0] : "Kenangan Favorit"}</header>
    ${letter ? `<div class="body">${esc(letter[1])}</div>` : `<div class="body grid">${CONFIG.favorites.map(f => photo(f)).join("")}</div>`}
    <button class="btn" data-close>TUTUP</button></div>`;
  modal.hidden = false;
}
function openGalleryImage(src, trigger) {
  galleryTrigger = trigger;
  modal.classList.add("gallery-lightbox");
  modal.innerHTML = `<div class="lightbox-view" role="dialog" aria-modal="true" aria-label="Foto kenangan">
    <button class="lightbox-close" type="button" data-close aria-label="Tutup foto">×</button>
    <img src="${src}" alt="Foto kenangan diperbesar">
  </div>`;
  modal.hidden = false;
  modal.querySelector(".lightbox-close").focus();
}
function closeModal() {
  modal.hidden = true;
  modal.classList.remove("gallery-lightbox");
  if (galleryTrigger && galleryTrigger.isConnected) galleryTrigger.focus();
  galleryTrigger = null;
}
function startBackgroundMusic(position = backgroundSongStart, restart = false) {
  if (!restart && audio.dataset.i === "background" && !audio.paused) return;
  audio.pause();
  audio.src = backgroundSong;
  audio.dataset.i = "background";
  audio.currentTime = position;
  backgroundMusicStarted = true;
  audio.play().catch(error => {
    if (error.name !== "AbortError") console.error("Tidak dapat memutar musik latar", error);
  });
}
function startStoryMusic() {
  if (audio.dataset.i === "story" && !audio.paused) return;
  audio.pause();
  audio.src = storySong;
  audio.dataset.i = "story";
  audio.currentTime = storySongStart;
  audio.play().catch(error => {
    if (error.name !== "AbortError") console.error("Tidak dapat memutar lagu cerita", error);
  });
}
function play(i, el) {
  const [name, src] = CONFIG.songs[i], icon = el.querySelector("b"), same = audio.dataset.i == i && !audio.paused;
  screen.querySelectorAll("[data-song] b").forEach(b => b.textContent = "▶");
  if (same) return audio.pause();
  if (audio.dataset.i === "background") backgroundMusicTime = audio.currentTime;
  audio.dataset.i = i; audio.src = src;
  audio.play().then(() => { icon.textContent = "❚❚"; $("#msg").textContent = "Memutar: " + name; })
    .catch(e => { if (e.name !== "AbortError") $("#msg").textContent = `File ${src} belum ada`; });
}

stage.addEventListener("click", e => {
  if (modal.classList.contains("gallery-lightbox") &&
      (e.target === modal || e.target.classList.contains("lightbox-view"))) {
    closeModal();
    return;
  }
  const t = e.target.closest("button"); if (!t) return;
  const d = t.dataset;
  if (t === closeBtn) show("menu");
  else if (d.go) {
    if (stage.dataset.scene === "start" && d.go === "loading") startBackgroundMusic(backgroundSongStart, true);
    show(d.go);
  }
  else if (d.stats) show("stats", +d.stats);
  else if (d.story) show("story", +d.story);
  else if (d.folder) openFolder(+d.folder);
  else if ("gallerySrc" in d) openGalleryImage(d.gallerySrc, t);
  else if (d.song) play(+d.song, t);
  else if ("close" in d) closeModal();
});

addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

const fit = () => stage.style.setProperty("--scale", Math.min(innerWidth / 960, innerHeight / 540));
addEventListener("resize", fit); fit(); show("start");
