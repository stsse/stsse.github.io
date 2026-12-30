const TRANSLATIONS = {
  en: {
    whoami: "Enes — learning cybersecurity, networking, and web development.",
    about: [
      "Hi, I'm Enes. I'm curious about how computers and the internet work behind the scenes. I experiment with Linux, networking technologies, and web development.",
      "I'm still at the beginning of my journey. As I learn new things, I build small projects and try to solve the problems I encounter. This site is my personal space where I keep all my work together."
    ],
    env: [
      { key: "focus", value: "network / cybersecurity" },
      { key: "web", value: "HTML · CSS · JavaScript" },
      { key: "learning", value: "Linux · Git · Python" }
    ],
    stack: [
      { title: "web basics", items: ["HTML", "CSS", "JavaScript"] },
      { title: "programming", items: ["C# (beginner)", "Python (beginner)", "Bash (beginner)"] },
      { title: "system & network", items: ["Linux", "TCP/IP", "DNS", "Nmap", "Wireshark"] },
      { title: "tools", items: ["Git / GitHub", "VS Code", "Terminal"] }
    ],
    projectsLoading: "Loading GitHub repositories...",
    projectsNotFound: "No public repositories found for now.",
    projectsError: "Projects could not be loaded right now. Please check your internet connection and try again.",
    githubError: "Unable to reach GitHub right now.",
    spotifyIdle: "No music playing on Spotify right now",
    spotifyIdleArtist: "Last played track is not shown",
    spotifyError: "Lanyard connection cannot be reached",
    spotifyErrorArtist: "Check Discord Spotify status",
    shellHelp: "Commands: help, whoami, about, ls, stack, skills, contact, neofetch, fastfetch, spotify, uptime, cat, lang, sudo, history, clear\nTip: press Tab to autocomplete commands and arguments.",
    shellSkills: "Skills:\n- Nmap: Network discovery and port scanning\n- Wireshark: Packet analysis and HTTP/HTTPS inspection\n- Linux (Arch/Bash): System administration and Dotfiles\n- Python / Bash: Network scanning and automation tools",
    shellContact: "Contact:\n- GitHub: https://github.com/stsse\n- Discord: misery.wic\n- Location: Turkey",
    shellContactTitle: "Contact:",
    shellContactLocation: "Turkey",
    shellCopied: "copied",
    shellNotFound: "zsh: command not found: ",
    shellHint: "type",
    shellHintEnd: "for commands",
    shellFilterAll: "All",
    shellFilterAria: "Filter projects by language",
    shellNoFilterMatches: "No repositories found for this filter.",
    shellLangUsage: "Usage: lang [en|tr|ru]",
    shellLangSwitched: "Language switched to English.",
    shellUptimePrefix: "Session uptime:",
    shellCatMissing: "cat: missing file operand (try: cat about.txt, cat privacy.txt)",
    shellCatNotFound: "cat: {file}: No such file or directory",
    shellCatPrivacy: [
      "Privacy summary (privacy.html):",
      "- Live Spotify playback is read from the public Lanyard API via Discord status.",
      "- No Spotify tokens, passwords, or logins are stored or requested.",
      "- Only your language preference (portfolio_lang) is stored in localStorage.",
      "- Full page: privacy.html"
    ],
    shellSudoDeny: "enes is not in the sudoers file. This incident will be reported.",
    shellSudoRm: "Nice try. Root filesystem protected.",
    shellSudoPacman: "error: you cannot perform this operation unless you are root (try Arch IRL).",
    shellSudoSu: "Permission denied: staying as guest@portfolio.",
    shellSpotifyPlaying: "Now playing: {song} — {artist}",
    shellSpotifyTrackUrl: "Track: {url}",
    shellHistoryEmpty: "No commands in history yet.",
    nowPlayingHeading: "NOW PLAYING",
    spotifyOpen: "My Profile ↗",
    spotifyPreparing: "Preparing Spotify connection...",
    spotifyLiveInfo: "Live track info",
    spotifyUnknownTrack: "Unknown track",
    spotifyUnknownArtist: "Unknown artist",
    spotifyCoverAlt: "cover art",
    subtitle: "cybersecurity · network · web",
    pageTitle: "clean~53cv",
    metaDescription: "Enes's personal portfolio: Linux, networking, and web development.",
    projectsCmd: "ls ~/projects",
    projectsTitle: "~/projects",
    projectsAction: "$ cd ~/projects",
    shellInitial: "zsh: type 'help' for available commands",
    footerPrivacy: "privacy",
    footerSignature: "enes · 2026"
  },
  tr: {
    whoami: "Enes — siber güvenlik, network ve web geliştirmeyi öğreniyorum.",
    about: [
      "Selam, ben Enes. Bilgisayarların ve internetin arka planda nasıl çalıştığını merak ediyorum. Linux, ağ teknolojileri ve web geliştirme üzerine denemeler yapıyorum.",
      "Henüz yolun başındayım. Yeni şeyler öğrenirken küçük projeler geliştiriyor, karşılaştığım sorunları çözmeye çalışıyorum. Bu site de çalışmalarımı bir arada tuttuğum kişisel alanım."
    ],
    env: [
      { key: "odak", value: "network / siber güvenlik" },
      { key: "web", value: "HTML · CSS · JavaScript" },
      { key: "öğreniyorum", value: "Linux · Git · Python" }
    ],
    stack: [
      { title: "web temelleri", items: ["HTML", "CSS", "JavaScript"] },
      { title: "programlama", items: ["C# (temel)", "Python (temel)", "Bash (temel)"] },
      { title: "sistem ve ağ", items: ["Linux", "TCP/IP", "DNS", "Nmap", "Wireshark"] },
      { title: "araçlar", items: ["Git / GitHub", "VS Code", "Terminal"] }
    ],
    projectsLoading: "GitHub projeleri yükleniyor...",
    projectsNotFound: "Şimdilik gösterilecek herkese açık proje bulunamadı.",
    projectsError: "Projeler şu an yüklenemedi. İnternet bağlantını kontrol edip tekrar deneyebilirsin.",
    githubError: "GitHub'a şu an ulaşılamıyor.",
    spotifyIdle: "Şu an Spotify'da müzik çalmıyor",
    spotifyIdleArtist: "En son dinlenen parça gösterilmiyor",
    spotifyError: "Lanyard bağlantısı şu an alınamıyor",
    spotifyErrorArtist: "Discord Spotify durumunu kontrol et",
    shellHelp: "Komutlar: help, whoami, about, ls, stack, skills, contact, neofetch, fastfetch, spotify, uptime, cat, lang, sudo, history, clear\nİpucu: komut ve argümanları tamamlamak için Tab tuşuna bas.",
    shellSkills: "Beceriler:\n- Nmap: Ağ keşfi ve port tarama\n- Wireshark: Paket analizi ve HTTP/HTTPS incelemesi\n- Linux (Arch/Bash): Sistem yönetimi ve Dotfiles\n- Python / Bash: Ağ tarama ve otomasyon araçları",
    shellContact: "İletişim:\n- GitHub: https://github.com/stsse\n- Discord: misery.wic\n- Konum: Türkiye",
    shellContactTitle: "İletişim:",
    shellContactLocation: "Türkiye",
    shellCopied: "kopyalandı",
    shellNotFound: "zsh: command not found: ",
    shellHint: "komutlar için",
    shellHintEnd: "yaz",
    shellFilterAll: "Tümü",
    shellFilterAria: "Projeleri dile göre filtrele",
    shellNoFilterMatches: "Bu filtreye uygun depo bulunamadı.",
    shellLangUsage: "Kullanım: lang [en|tr|ru]",
    shellLangSwitched: "Dil Türkçe olarak değiştirildi.",
    shellUptimePrefix: "Oturum süresi:",
    shellCatMissing: "cat: dosya adı girilmedi (örnek: cat about.txt, cat privacy.txt)",
    shellCatNotFound: "cat: {file}: Böyle bir dosya veya dizin yok",
    shellCatPrivacy: [
      "Gizlilik özeti (privacy.html):",
      "- Canlı Spotify bilgisi Discord durumu üzerinden herkese açık Lanyard API ile alınır.",
      "- Hiçbir Spotify token'ı, parola veya hesap girişi tutulmaz ya da istenmez.",
      "- Yalnızca seçilen dil tercihi (portfolio_lang) tarayıcıdaki localStorage'da saklanır.",
      "- Tam sayfa: privacy.html"
    ],
    shellSudoDeny: "enes sudoers dosyasında değil. Bu olay raporlanacak.",
    shellSudoRm: "Güzel deneme. Kök dizin koruma altında.",
    shellSudoPacman: "hata: bu işlemi yalnızca root yapabilir (gerçek Arch'ta dene).",
    shellSudoSu: "Erişim reddedildi: guest@portfolio olarak devam ediliyor.",
    shellSpotifyPlaying: "Şu an çalıyor: {song} — {artist}",
    shellSpotifyTrackUrl: "Parça: {url}",
    shellHistoryEmpty: "Henüz komut geçmişi yok.",
    nowPlayingHeading: "ŞU AN DİNLİYORUM",
    spotifyOpen: "Profilim ↗",
    spotifyPreparing: "Spotify bağlantısı hazırlanıyor...",
    spotifyLiveInfo: "Canlı parça bilgisi",
    spotifyUnknownTrack: "Bilinmeyen parça",
    spotifyUnknownArtist: "Bilinmeyen sanatçı",
    spotifyCoverAlt: "kapak görseli",
    subtitle: "siber güvenlik · network · web",
    pageTitle: "clean~53cv",
    metaDescription: "Enes'in kişisel portfolyosu: Linux, ağ teknolojileri ve web geliştirme.",
    projectsCmd: "ls ~/projeler",
    projectsTitle: "~/projeler",
    projectsAction: "$ cd ~/projeler",
    shellInitial: "zsh: kullanılabilir komutlar için 'help' yaz",
    footerPrivacy: "gizlilik",
    footerSignature: "enes · 2026"
  },
  ru: {
    whoami: "Энес — изучаю кибербезопасность, сети и веб-разработку.",
    about: [
      "Привет, я Энес. Мне интересно, как компьютеры и интернет работают изнутри. Я экспериментирую с Linux, сетевыми технологиями и веб-разработкой.",
      "Я еще в начале своего пути. По мере изучения нового я создаю небольшие проекты и стараюсь решать возникающие проблемы. Этот сайт — мое личное пространство, где я храню все свои работы."
    ],
    env: [
      { key: "фокус", value: "сети / кибербезопасность" },
      { key: "веб", value: "HTML · CSS · JavaScript" },
      { key: "изучаю", value: "Linux · Git · Python" }
    ],
    stack: [
      { title: "веб-основы", items: ["HTML", "CSS", "JavaScript"] },
      { title: "программирование", items: ["C# (начинающий)", "Python (начинающий)", "Bash (начинающий)"] },
      { title: "системы и сети", items: ["Linux", "TCP/IP", "DNS", "Nmap", "Wireshark"] },
      { title: "инструменты", items: ["Git / GitHub", "VS Code", "Terminal"] }
    ],
    projectsLoading: "Загрузка репозиториев GitHub...",
    projectsNotFound: "Публичные репозитории пока не найдены.",
    projectsError: "Не удалось загрузить проекты. Проверьте интернет-соединение.",
    githubError: "Не удается связаться с GitHub.",
    spotifyIdle: "Сейчас в Spotify ничего не играет",
    spotifyIdleArtist: "Последний трек не отображается",
    spotifyError: "Не удается подключиться к Lanyard",
    spotifyErrorArtist: "Проверьте статус Spotify в Discord",
    shellHelp: "Команды: help, whoami, about, ls, stack, skills, contact, neofetch, fastfetch, spotify, uptime, cat, lang, sudo, history, clear\nПодсказка: нажмите Tab для автодополнения команд и аргументов.",
    shellSkills: "Навыки:\n- Nmap: Сетевое обнаружение и сканирование портов\n- Wireshark: Анализ пакетов и инспекция HTTP/HTTPS\n- Linux (Arch/Bash): Системное администрирование и Dotfiles\n- Python / Bash: Инструменты сетевого сканирования и автоматизации",
    shellContact: "Контакты:\n- GitHub: https://github.com/stsse\n- Discord: misery.wic\n- Локация: Турция",
    shellContactTitle: "Контакты:",
    shellContactLocation: "Турция",
    shellCopied: "скопировано",
    shellNotFound: "zsh: команда не найдена: ",
    shellHint: "введите",
    shellHintEnd: "для команд",
    shellFilterAll: "Все",
    shellFilterAria: "Фильтровать проекты по языку",
    shellNoFilterMatches: "Репозитории для этого фильтра не найдены.",
    shellLangUsage: "Использование: lang [en|tr|ru]",
    shellLangSwitched: "Язык переключен на русский.",
    shellUptimePrefix: "Время сессии:",
    shellCatMissing: "cat: не указан файл (пример: cat about.txt, cat privacy.txt)",
    shellCatNotFound: "cat: {file}: Нет такого файла или каталога",
    shellCatPrivacy: [
      "Краткая информация о конфиденциальности (privacy.html):",
      "- Текущий трек Spotify загружается через публичный Lanyard API из статуса Discord.",
      "- Токены Spotify, пароли или вход в аккаунт не хранятся и не запрашиваются.",
      "- В localStorage сохраняется только выбранный язык (portfolio_lang).",
      "- Полная страница: privacy.html"
    ],
    shellSudoDeny: "enes отсутствует в файле sudoers. Об этом инциденте будет сообщено.",
    shellSudoRm: "Хорошая попытка. Корневая файловая система защищена.",
    shellSudoPacman: "ошибка: для этой операции нужны права root (попробуйте в настоящем Arch).",
    shellSudoSu: "Доступ запрещен: продолжаем как guest@portfolio.",
    shellSpotifyPlaying: "Сейчас играет: {song} — {artist}",
    shellSpotifyTrackUrl: "Трек: {url}",
    shellHistoryEmpty: "История команд пока пуста.",
    nowPlayingHeading: "СЕЙЧАС ИГРАЕТ",
    spotifyOpen: "Мой профиль ↗",
    spotifyPreparing: "Подготовка подключения к Spotify...",
    spotifyLiveInfo: "Информация о текущем треке",
    spotifyUnknownTrack: "Неизвестный трек",
    spotifyUnknownArtist: "Неизвестный исполнитель",
    spotifyCoverAlt: "обложка",
    subtitle: "кибербезопасность · сети · веб",
    pageTitle: "clean~53cv",
    metaDescription: "Личное портфолио Энеса: Linux, сети и веб-разработка.",
    projectsCmd: "ls ~/проекты",
    projectsTitle: "~/проекты",
    projectsAction: "$ cd ~/проекты",
    shellInitial: "zsh: введите 'help' для списка команд",
    footerPrivacy: "конфиденциальность",
    footerSignature: "энес · 2026"
  }
};

const LANGUAGES = ["en", "tr", "ru"];

function getInitialLanguage() {
  const saved = localStorage.getItem("portfolio_lang");
  if (saved && LANGUAGES.includes(saved)) return saved;

  const navLang = (navigator.language || navigator.userLanguage || "").toLowerCase();
  if (navLang.startsWith("ru")) return "ru";
  if (navLang.startsWith("tr")) return "tr";
  return "en";
}

let currentLang = getInitialLanguage();
const SESSION_START = Date.now();
const DISCORD_TAG = "misery.wic";

let cachedRepos = [];
let activeProjectFilter = "all";
let latestSpotifyState = { status: "preparing", song: "", artist: "", album: "", url: "" };

function updateIslandSpotifyBadge() {
  const badge = document.getElementById("island-spotify");
  if (!badge) return;
  const shouldShow = latestSpotifyState.status === "playing";
  badge.hidden = !shouldShow;
  if (shouldShow) {
    const label = `${latestSpotifyState.song} — ${latestSpotifyState.artist}`;
    badge.title = label;
    badge.setAttribute("aria-label", label);
  }
}

function formatUptime(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}


const LANYARD_USER_ID = "433991586079178753";
const LANYARD_ENDPOINT = `https://api.lanyard.rest/v1/users/${LANYARD_USER_ID}`;

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function renderPortfolio() {
  const t = TRANSLATIONS[currentLang];

  const who = document.getElementById("hero-whoami");
  if (who) who.textContent = t.whoami;

  const subtitle = document.getElementById("hero-subtitle");
  if (subtitle) subtitle.textContent = t.subtitle;

  const about = document.getElementById("about-copy");
  if (about) about.innerHTML = t.about.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("");

  const stats = document.getElementById("stats-grid");
  if (stats) {
    stats.innerHTML = t.env.map(item =>
      `<span><b>${escapeHTML(item.key)}:</b> ${escapeHTML(item.value)}</span>`
    ).join("");
  }

  const stack = document.getElementById("stack-grid");
  if (stack) {
    stack.innerHTML = t.stack.map(group =>
      `<div class="stack-card"><h3 class="stack-title">${escapeHTML(group.title)}</h3><ul class="stack-list">${
        group.items.map(item => `<li>${escapeHTML(item)}</li>`).join("")
      }</ul></div>`
    ).join("");
  }

  const langBtnText = document.getElementById("lang-btn-text");
  if (langBtnText) langBtnText.textContent = currentLang.toUpperCase();

  const shellHint = document.getElementById("shell-hint-text");
  if (shellHint) shellHint.remove();

  const npHeading = document.getElementById("now-playing-heading-text");
  if (npHeading) npHeading.textContent = t.nowPlayingHeading;

  const npLink = document.getElementById("now-playing-link-text");
  if (npLink) npLink.textContent = t.spotifyOpen;

  document.documentElement.lang = currentLang;
  document.title = t.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t.metaDescription);

  const heroLsCmd = document.getElementById("hero-ls-cmd");
  if (heroLsCmd) heroLsCmd.textContent = t.projectsCmd;

  const heroCdBtn = document.getElementById("hero-cd-btn");
  if (heroCdBtn) heroCdBtn.textContent = t.projectsAction;

  const projectsTitle = document.getElementById("projects-title");
  if (projectsTitle) projectsTitle.textContent = t.projectsTitle;

  const shellInitial = document.getElementById("shell-initial-line");
  if (shellInitial) shellInitial.textContent = t.shellInitial;

  const footerPrivacy = document.getElementById("footer-privacy-link");
  if (footerPrivacy) footerPrivacy.textContent = t.footerPrivacy;

  const footerSignature = document.getElementById("footer-signature");
  if (footerSignature) footerSignature.textContent = t.footerSignature;

  const npContainer = document.getElementById("now-playing");
  const npTrack = document.getElementById("now-playing-track");
  const npArtist = document.getElementById("now-playing-artist");
  const npArt = document.getElementById("now-playing-art");
  if (npContainer && npTrack && npArtist) {
    if (!npContainer.dataset.state || npContainer.dataset.state === "preparing") {
      npTrack.textContent = t.spotifyPreparing;
      npArtist.textContent = t.spotifyLiveInfo;
    } else if (npContainer.dataset.state === "idle") {
      npTrack.textContent = t.spotifyIdle;
      npArtist.textContent = t.spotifyIdleArtist;
    } else if (npContainer.dataset.state === "error") {
      npTrack.textContent = t.spotifyError;
      npArtist.textContent = t.spotifyErrorArtist;
    } else if (npContainer.dataset.state === "playing" && npArt && latestSpotifyState.status === "playing") {
      npArt.alt = latestSpotifyState.album
        ? `${latestSpotifyState.album} ${t.spotifyCoverAlt}`
        : `${latestSpotifyState.song} ${t.spotifyCoverAlt}`;
    }
  }

  const tabsNav = document.getElementById("tmux-tabs");
  if (tabsNav) {
    tabsNav.setAttribute(
      "aria-label",
      currentLang === "tr" ? "Bölümler" : currentLang === "ru" ? "Разделы" : "Sections"
    );
  }
}

function setLanguage(lang) {
  if (!LANGUAGES.includes(lang)) return false;
  currentLang = lang;
  localStorage.setItem("portfolio_lang", currentLang);
  renderPortfolio();
  renderProjects();
  return true;
}

function toggleLanguage() {
  const currentIndex = LANGUAGES.indexOf(currentLang);
  setLanguage(LANGUAGES[(currentIndex + 1) % LANGUAGES.length]);
}

function getManualProjects() {
  return [
    {
      name: "clean~53cv",
      description: currentLang === "en"
        ? "Terminal-inspired clean personal portfolio."
        : currentLang === "tr"
        ? "Terminal esintili sade kişisel portfolyo."
        : "Чистое личное портфолио в стиле терминала.",
      language: "JavaScript",
      stargazers_count: 1,
      html_url: "https://github.com/stsse/clean-cv"
    },
    {
      name: "arch-hyprland-dotfiles",
      description: currentLang === "en"
        ? "Arch Linux configuration with Hyprland window manager."
        : currentLang === "tr"
        ? "Hyprland pencere yöneticisi ile Arch Linux yapılandırması."
        : "Конфигурация Arch Linux с оконным менеджером Hyprland.",
      language: "Shell",
      stargazers_count: 2,
      html_url: "https://github.com/stsse/arch-hyprland-dotfiles"
    }
  ];
}

function getLocalizedRepoDescription(repo) {
  if (String(repo.name || "").toLowerCase() === "arch-hyprland-dotfiles") {
    return currentLang === "en"
      ? "Arch Linux configuration with Hyprland window manager, Waybar, Zsh, and terminal-oriented daily use setups."
      : currentLang === "tr"
      ? "Arch Linux üzerinde Hyprland pencere yöneticisi, Waybar, Zsh ve terminal odaklı günlük kullanım yapılandırmaları."
      : "Конфигурация Arch Linux с оконным менеджером Hyprland, Waybar, Zsh и настройками для повседневного использования.";
  }
  if (repo._isManualFallback && String(repo.name || "").toLowerCase() === "clean~53cv") {
    return currentLang === "en"
      ? "Terminal-inspired clean personal portfolio."
      : currentLang === "tr"
      ? "Terminal esintili sade kişisel portfolyo."
      : "Чистое личное портфолио в стиле терминала.";
  }
  return repo.description || (currentLang === "en"
    ? "No description provided."
    : currentLang === "tr"
    ? "Açıklama henüz eklenmemiş."
    : "Описание не указано.");
}

function renderProjectFilters() {
  const filtersEl = document.getElementById("project-filters");
  if (!filtersEl) return;
  const t = TRANSLATIONS[currentLang];
  filtersEl.setAttribute("aria-label", t.shellFilterAria);

  const langCounts = new Map();
  cachedRepos.forEach(repo => {
    const lang = String(repo.language || "").trim();
    if (!lang) return;
    const key = lang.toLowerCase();
    const existing = langCounts.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      langCounts.set(key, { key, label: lang, count: 1 });
    }
  });

  if (activeProjectFilter !== "all" && !langCounts.has(activeProjectFilter)) {
    activeProjectFilter = "all";
  }

  const sortedLangs = Array.from(langCounts.values()).sort((a, b) =>
    b.count - a.count || a.label.localeCompare(b.label)
  );

  const chips = [
    { key: "all", label: t.shellFilterAll, count: cachedRepos.length },
    ...sortedLangs
  ];

  if (chips.length <= 2) {
    filtersEl.innerHTML = "";
    filtersEl.hidden = true;
    return;
  }

  filtersEl.hidden = false;
  filtersEl.innerHTML = chips.map(chip =>
    `<button type="button" class="filter-chip${chip.key === activeProjectFilter ? " active" : ""}" data-filter="${escapeHTML(chip.key)}" aria-pressed="${chip.key === activeProjectFilter}">${escapeHTML(chip.label)} <span class="filter-count">${chip.count}</span></button>`
  ).join("");

  filtersEl.querySelectorAll(".filter-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      activeProjectFilter = btn.dataset.filter || "all";
      renderProjects();
    });
  });
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const quick = document.getElementById("hero-quick-projects");
  if (!grid || !cachedRepos.length) return;
  const t = TRANSLATIONS[currentLang];

  renderProjectFilters();

  const visibleRepos = activeProjectFilter === "all"
    ? cachedRepos
    : cachedRepos.filter(repo => String(repo.language || "").trim().toLowerCase() === activeProjectFilter);

  if (!visibleRepos.length) {
    grid.innerHTML = `<p class="muted" style="padding:14px 16px;margin:0;background:var(--surface);">${escapeHTML(t.shellNoFilterMatches)}</p>`;
  } else {
    grid.innerHTML = visibleRepos.map(repo => {
      const safeUrl = /^https:\/\/github\.com\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+\/?$/.test(repo.html_url || "")
        ? repo.html_url
        : "https://github.com/stsse";
      return `<a class="project-card" href="${safeUrl}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="project-top"><div class="project-repo"><span class="prompt">$</span>${escapeHTML(repo.name)}</div><span class="project-open">↗</span></div>
          <p class="project-desc">${escapeHTML(getLocalizedRepoDescription(repo))}</p>
        </div>
        <div class="project-footer"><div class="chips">
          ${repo.language ? `<span class="chip">${escapeHTML(repo.language)}</span>` : ""}
          <span class="chip">★ ${Number(repo.stargazers_count) || 0}</span>
        </div></div>
      </a>`;
    }).join("");
  }

  if (quick) {
    quick.innerHTML = cachedRepos.slice(0, 4).map(repo =>
      `<a href="#projects">${escapeHTML(repo.name)}/</a>`
    ).join("");
  }
}

async function loadGitHubProjects() {
  const t = TRANSLATIONS[currentLang];
  const grid = document.getElementById("projects-grid");
  const quick = document.getElementById("hero-quick-projects");
  if (!grid) return;

  grid.innerHTML = `<p class="muted">${escapeHTML(t.projectsLoading)}</p>`;
  if (quick) quick.innerHTML = `<span class="muted">${escapeHTML(t.projectsLoading)}</span>`;
  try {
    const response = await fetch("https://api.github.com/users/stsse/repos?sort=updated&per_page=100", {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error(`GitHub API: ${response.status}`);

    const repos = await response.json();
    let filtered = repos.filter(repo => {
      const name = String(repo.name || "").toLowerCase();
      const homepage = String(repo.homepage || "").toLowerCase();
      const isPagesRepo = Boolean(repo.has_pages) || name.endsWith(".github.io") || homepage.includes("github.io");
      return !repo.fork && !repo.archived && !isPagesRepo;
    });

    if (!filtered.length) {
      filtered = getManualProjects().map(repo => ({ ...repo, _isManualFallback: true }));
    }

    cachedRepos = filtered;
    renderProjects();
  } catch (error) {
    cachedRepos = getManualProjects().map(repo => ({ ...repo, _isManualFallback: true }));
    renderProjects();
  }
}

function setupClock() {
  const clock = document.getElementById("tmux-clock");
  if (!clock) return;
  const update = () => {
    clock.textContent = new Date().toLocaleTimeString("tr-TR", { hour12: false });
  };
  update();
  window.setInterval(update, 1000);
}

function setupTabs() {
  const sections = Array.from(document.querySelectorAll(".term-window[data-section]"));
  const tabs = Array.from(document.querySelectorAll(".tmux-tab"));
  const indicator = document.getElementById("tmux-indicator");
  if (!sections.length || !tabs.length) return;

  let activeId = tabs.find(tab => tab.classList.contains("active"))?.dataset.tab || sections[0].dataset.section;
  let scrollLockTimer = 0;
  let isClickScrolling = false;
  let rafId = 0;

  const moveIndicator = (instant = false) => {
    if (!indicator) return;
    const activeTab = tabs.find(tab => tab.dataset.tab === activeId);
    if (!activeTab || activeTab.offsetWidth === 0) return;

    if (instant) indicator.style.transition = "none";
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.transform = `translate3d(${activeTab.offsetLeft}px, 0, 0)`;
    indicator.classList.add("ready");
    if (instant) {
      indicator.getBoundingClientRect();
      indicator.style.transition = "";
    }
  };

  const setActiveTab = (id, instant = false) => {
    if (!id) return;
    const changed = id !== activeId;
    activeId = id;
    tabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.tab === id);
    });
    if (changed || instant) moveIndicator(instant);
  };

  const getCurrentSection = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    if (scrollY <= 40) return sections[0].dataset.section;
    if (scrollY + window.innerHeight >= docHeight - 24) {
      return sections[sections.length - 1].dataset.section;
    }

    const focalLine = Math.min(window.innerHeight * 0.34, 280);
    let current = sections[0].dataset.section;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= focalLine) {
        current = section.dataset.section;
      } else {
        break;
      }
    }
    return current;
  };

  const onScroll = () => {
    if (isClickScrolling) {
      window.clearTimeout(scrollLockTimer);
      scrollLockTimer = window.setTimeout(unlockScrollSpy, 180);
      return;
    }
    if (rafId) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = 0;
      setActiveTab(getCurrentSection());
    });
  };

  const unlockScrollSpy = () => {
    window.clearTimeout(scrollLockTimer);
    isClickScrolling = false;
    setActiveTab(getCurrentSection());
  };

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.tab;
      if (!targetId) return;
      isClickScrolling = true;
      setActiveTab(targetId);
      window.clearTimeout(scrollLockTimer);
      scrollLockTimer = window.setTimeout(unlockScrollSpy, 320);
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("scrollend", () => {
    if (isClickScrolling) unlockScrollSpy();
  }, { passive: true });
  window.addEventListener("resize", () => moveIndicator(true), { passive: true });

  window.refreshTabIndicator = () => moveIndicator(true);
  setActiveTab(getCurrentSection(), true);
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => moveIndicator(true));
  }
}

function setupInteractiveShell() {
  const form = document.getElementById("shell-form");
  const input = document.getElementById("shell-input");
  const output = document.getElementById("shell-output");
  if (!form || !input || !output) return;

  const COMMANDS = [
    "help", "whoami", "about", "ls", "projects", "stack", "skills",
    "contact", "neofetch", "fastfetch", "spotify", "uptime", "cat",
    "lang", "sudo", "history", "clear"
  ];
  const COMMANDS_WITH_ARGS = new Set(["cat", "lang", "sudo"]);
  const ARG_COMPLETIONS = {
    lang: LANGUAGES,
    cat: ["about.txt", "privacy.txt", "whoami", "stack"],
    sudo: ["rm -rf /", "pacman -Syu", "su", "whoami", "neofetch"]
  };

  const ARCH_LOGO = [
    "                  -`",
    "                 .o+`",
    "                `ooo/",
    "               `+oooo:",
    "              `+oooooo:",
    "              -+oooooo+:",
    "            `/:-:++oooo+:",
    "           `/++++/+++++++:",
    "          `/++++++++++++++:",
    "         `/+++ooooooooooooo/`",
    "        ./ooosssso++osssssso+`",
    "       .oossssso-````/ossssss+`",
    "      -osssssso.      :ssssssso.",
    "     :osssssss/        osssso+++.",
    "    /ossssssss/        +ssssooo/-",
    "  `/ossssso+/:-        -:/+osssso+-",
    " `+sso+:-`                 `.-/+oso:",
    "`++:.                           `-/+/",
    ".`                                 `/"
  ].join("\n");

  const NEOFETCH_COLORS = [
    ["#181c2c", "#f38ba8", "#4ade80", "#f0d18a", "#79a0ff", "#b68cff", "#67d4f5", "#b5bad0"],
    ["#3e4663", "#f7a3bc", "#6ef09c", "#f7dfa4", "#98b8ff", "#cbb0ff", "#8ce1fa", "#f5f7ff"]
  ];

  const history = [];
  let historyIndex = -1;
  const print = (text, className = "") => {
    const line = document.createElement("div");
    line.className = `shell-line ${className}`.trim();
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  };

  const renderNeofetch = t => {
    const box = document.createElement("div");
    box.className = "shell-line nf-box";

    const logo = document.createElement("pre");
    logo.className = "nf-logo";
    logo.textContent = ARCH_LOGO;

    const info = document.createElement("div");
    info.className = "nf-info";

    const header = document.createElement("div");
    header.className = "nf-header";
    const userSpan = document.createElement("span");
    userSpan.className = "nf-user";
    userSpan.textContent = "enes";
    const atSpan = document.createElement("span");
    atSpan.className = "nf-at";
    atSpan.textContent = "@";
    const hostSpan = document.createElement("span");
    hostSpan.className = "nf-host";
    hostSpan.textContent = "arch";
    header.append(userSpan, atSpan, hostSpan);

    const sep = document.createElement("div");
    sep.className = "nf-sep";
    sep.textContent = "---------";

    info.append(header, sep);

    const spotifyValue = latestSpotifyState.status === "playing"
      ? `${latestSpotifyState.song} — ${latestSpotifyState.artist}`
      : t.spotifyIdle;

    const rows = [
      ["OS", "Arch Linux x86_64"],
      ["WM", "Hyprland (Wayland)"],
      ["Shell", "zsh (web)"],
      ["Theme", "clean~53cv (dark)"],
      ["Lang", currentLang.toUpperCase()],
      ["Focus", t.env[0].value],
      ["Repos", String(cachedRepos.length)],
      ["Uptime", formatUptime(Date.now() - SESSION_START)],
      ["Resolution", `${window.innerWidth}x${window.innerHeight}`],
      ["Discord", DISCORD_TAG, "is-accent"],
      ["GitHub", "github.com/stsse"],
      ["Spotify", spotifyValue, latestSpotifyState.status === "playing" ? "is-ok" : ""]
    ];

    rows.forEach(([key, value, valClass]) => {
      const row = document.createElement("div");
      row.className = "nf-row";
      const keyEl = document.createElement("span");
      keyEl.className = "nf-key";
      keyEl.textContent = `${key}:`;
      const valEl = document.createElement("span");
      valEl.className = `nf-val ${valClass || ""}`.trim();
      valEl.textContent = value;
      row.append(keyEl, valEl);
      info.appendChild(row);
    });

    const colors = document.createElement("div");
    colors.className = "nf-colors";
    NEOFETCH_COLORS.forEach(palette => {
      const row = document.createElement("div");
      row.className = "nf-color-row";
      palette.forEach(hex => {
        const swatch = document.createElement("span");
        swatch.className = "nf-swatch";
        swatch.style.backgroundColor = hex;
        row.appendChild(swatch);
      });
      colors.appendChild(row);
    });
    info.appendChild(colors);

    box.append(logo, info);
    output.appendChild(box);
    output.scrollTop = output.scrollHeight;
  };

  const renderContact = t => {
    print(t.shellContactTitle, "accent");

    const ghLine = document.createElement("div");
    ghLine.className = "shell-line";
    ghLine.append("- GitHub: ");
    const ghLink = document.createElement("a");
    ghLink.className = "shell-link";
    ghLink.href = "https://github.com/stsse";
    ghLink.target = "_blank";
    ghLink.rel = "noopener noreferrer";
    ghLink.textContent = "https://github.com/stsse";
    ghLine.appendChild(ghLink);
    output.appendChild(ghLine);

    const dcLine = document.createElement("div");
    dcLine.className = "shell-line";
    dcLine.append("- Discord: ");
    const dcBtn = document.createElement("button");
    dcBtn.type = "button";
    dcBtn.className = "shell-copy-btn";
    dcBtn.textContent = DISCORD_TAG;
    const copyText = value => {
      if (navigator.clipboard?.writeText) {
        return navigator.clipboard.writeText(value);
      }
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      return copied ? Promise.resolve() : Promise.reject();
    };

    dcBtn.addEventListener("click", () => {
      copyText(DISCORD_TAG).then(() => {
        dcBtn.textContent = `${DISCORD_TAG} ✓ ${t.shellCopied}`;
        window.setTimeout(() => { dcBtn.textContent = DISCORD_TAG; }, 1600);
      }).catch(() => {});
    });
    dcLine.appendChild(dcBtn);
    output.appendChild(dcLine);

    print(`- ${currentLang === "tr" ? "Konum" : currentLang === "ru" ? "Локация" : "Location"}: ${t.shellContactLocation}`);
    output.scrollTop = output.scrollHeight;
  };

  const longestCommonPrefix = list => {
    if (!list.length) return "";
    let prefix = list[0];
    for (let i = 1; i < list.length; i++) {
      while (!list[i].startsWith(prefix) && prefix.length > 0) {
        prefix = prefix.slice(0, -1);
      }
    }
    return prefix;
  };

  const handleTabComplete = () => {
    const value = input.value;
    const trimmedStart = value.trimStart();
    if (!trimmedStart) {
      print(COMMANDS.join("  "), "muted");
      return;
    }

    const hasSpace = /\s/.test(trimmedStart);
    if (!hasSpace) {
      const prefix = trimmedStart.toLowerCase();
      const matches = COMMANDS.filter(cmd => cmd.startsWith(prefix));
      if (matches.length === 1) {
        const match = matches[0];
        input.value = COMMANDS_WITH_ARGS.has(match) ? `${match} ` : match;
      } else if (matches.length > 1) {
        input.value = longestCommonPrefix(matches);
        print(matches.join("  "), "muted");
      }
      return;
    }

    const parts = trimmedStart.split(/\s+/);
    const trailingSpace = /\s$/.test(value);
    const cmd = parts[0].toLowerCase();

    const options = ARG_COMPLETIONS[cmd];
    if (!options) return;
    const argPrefix = trailingSpace ? "" : parts.slice(1).join(" ").toLowerCase();
    const matches = options.filter(opt => opt.toLowerCase().startsWith(argPrefix));
    if (matches.length === 1) {
      input.value = `${cmd} ${matches[0]}`;
    } else if (matches.length > 1) {
      const lcp = longestCommonPrefix(matches.map(m => m.toLowerCase()));
      if (lcp.length > argPrefix.length) {
        input.value = `${cmd} ${lcp}`;
      }
      print(matches.join("  "), "muted");
    }
  };

  form.addEventListener("submit", event => {
    event.preventDefault();
    const raw = input.value;
    const trimmed = raw.trim();
    input.value = "";
    if (!trimmed) return;
    history.push(trimmed);
    historyIndex = history.length;
    print(`~$ ${trimmed}`);

    const lowerRaw = trimmed.toLowerCase();
    const [command, ...args] = lowerRaw.split(/\s+/);

    const t = TRANSLATIONS[currentLang];

    if (command === "help") {
      print(t.shellHelp, "muted");
    } else if (command === "whoami") {
      print(t.whoami);
    } else if (command === "about") {
      t.about.forEach(paragraph => print(paragraph));
    } else if (command === "ls" || command === "projects") {
      if (!cachedRepos.length) {
        print(t.projectsLoading, "muted");
      } else {
        cachedRepos.forEach(repo => {
          const langTag = repo.language ? ` [${repo.language}]` : "";
          const stars = Number(repo.stargazers_count) || 0;
          print(`drwxr-xr-x  ${repo.name}/${langTag}  ★${stars}`);
        });
      }
    } else if (command === "stack") {
      t.stack.forEach(group => print(`${group.title}: ${group.items.join(", ")}`));
    } else if (command === "skills") {
      print(t.shellSkills);
    } else if (command === "contact") {
      renderContact(t);
    } else if (command === "neofetch" || command === "fastfetch") {
      renderNeofetch(t);
    } else if (command === "spotify") {
      if (latestSpotifyState.status === "playing") {
        print(
          t.shellSpotifyPlaying
            .replace("{song}", latestSpotifyState.song)
            .replace("{artist}", latestSpotifyState.artist),
          "ok"
        );
        if (latestSpotifyState.url) {
          print(t.shellSpotifyTrackUrl.replace("{url}", latestSpotifyState.url), "muted");
        }
      } else if (latestSpotifyState.status === "error") {
        print(`${t.spotifyError} — ${t.spotifyErrorArtist}`, "warn");
      } else if (latestSpotifyState.status === "preparing") {
        print(t.spotifyPreparing, "muted");
      } else {
        print(t.spotifyIdle, "muted");
      }
    } else if (command === "uptime") {
      const now = new Date().toLocaleTimeString("tr-TR", { hour12: false });
      print(`${t.shellUptimePrefix} ${formatUptime(Date.now() - SESSION_START)} · ${now}`);
    } else if (command === "cat") {
      const rawTarget = trimmed.split(/\s+/).slice(1).join(" ").trim();
      const target = rawTarget.toLowerCase().replace(/^~\//, "");
      if (!target) {
        print(t.shellCatMissing, "muted");
      } else if (target === "about.txt" || target === "about") {
        t.about.forEach(paragraph => print(paragraph));
      } else if (target === "privacy.txt" || target === "privacy") {
        t.shellCatPrivacy.forEach(line => print(line));
      } else if (target === "whoami") {
        print(t.whoami);
      } else if (target === "stack") {
        t.stack.forEach(group => print(`${group.title}: ${group.items.join(", ")}`));
      } else {
        print(t.shellCatNotFound.replace("{file}", rawTarget), "warn");
      }
    } else if (command === "sudo") {
      const sub = args.join(" ");
      if (sub.includes("rm -rf") || sub.includes("rm -r /")) {
        print(t.shellSudoRm, "warn");
      } else if (sub.startsWith("pacman")) {
        print(t.shellSudoPacman, "warn");
      } else if (sub === "su" || sub === "-i" || sub === "-s") {
        print(t.shellSudoSu, "warn");
      } else {
        print(t.shellSudoDeny, "warn");
      }
    } else if (command === "lang") {
      const requested = args[0];
      if (!requested) {
        toggleLanguage();
        print(TRANSLATIONS[currentLang].shellLangSwitched, "ok");
      } else if (LANGUAGES.includes(requested)) {
        setLanguage(requested);
        print(TRANSLATIONS[currentLang].shellLangSwitched, "ok");
      } else {
        print(t.shellLangUsage, "muted");
      }
    } else if (command === "history") {
      if (history.length <= 1) {
        print(t.shellHistoryEmpty, "muted");
      } else {
        history.slice(0, -1).forEach((entry, index) => {
          print(`${String(index + 1).padStart(3, " ")}  ${entry}`, "muted");
        });
      }
    } else if (command === "clear") {
      output.innerHTML = "";
    } else {
      print(`${t.shellNotFound}${trimmed}`, "muted");
    }
  });

  const shellWindow = form.closest(".shell-body");
  if (shellWindow) {
    shellWindow.addEventListener("click", event => {
      if (event.target.closest("a, button, input")) return;
      if (window.getSelection()?.toString()) return;
      input.focus();
    });
  }

  input.addEventListener("keydown", event => {
    if (event.key === "Tab") {
      event.preventDefault();
      handleTabComplete();
    } else if (event.key === "ArrowUp" && historyIndex > 0) {
      historyIndex--;
      input.value = history[historyIndex];
      event.preventDefault();
    } else if (event.key === "ArrowDown") {
      if (historyIndex < history.length - 1) {
        historyIndex++;
        input.value = history[historyIndex];
      } else {
        historyIndex = history.length;
        input.value = "";
      }
      event.preventDefault();
    }
  });
}





function setupNowPlaying() {
  const containerEl = document.getElementById("now-playing");
  const trackEl = document.getElementById("now-playing-track");
  const artistEl = document.getElementById("now-playing-artist");
  const artEl = document.getElementById("now-playing-art");
  const linkEl = document.getElementById("now-playing-link");
  if (!trackEl || !artistEl) return;

  const endpoint = window.LANYARD_CONFIG?.endpoint || LANYARD_ENDPOINT;
  let isRequestRunning = false;

  const setIdleState = (trackText, artistText, state = "idle") => {
    const t = TRANSLATIONS[currentLang];
    trackEl.textContent = trackText ?? t.spotifyIdle;
    artistEl.textContent = artistText ?? t.spotifyIdleArtist;
    if (artEl) {
      artEl.removeAttribute("src");
      artEl.hidden = true;
    }
    if (linkEl) {
      linkEl.removeAttribute("href");
      linkEl.hidden = true;
    }
    if (containerEl) {
      containerEl.classList.remove("is-playing");
      containerEl.dataset.state = state;
    }
    latestSpotifyState = { status: state, song: "", artist: "", album: "", url: "" };
    updateIslandSpotifyBadge();
  };

  async function updateNowPlaying() {
    if (isRequestRunning) return;
    isRequestRunning = true;
    try {
      const response = await fetch(endpoint, {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store"
      });
      if (!response.ok) throw new Error(`Lanyard endpoint: ${response.status}`);

      const payload = await response.json();
      const data = payload?.data;
      const spotify = data?.spotify;

      if (!data?.listening_to_spotify || !spotify) {
        setIdleState();
        return;
      }

      const t = TRANSLATIONS[currentLang];
      const songTitle = spotify.song || t.spotifyUnknownTrack;
      const artistName = spotify.artist || t.spotifyUnknownArtist;
      const trackUrl = spotify.track_id
        ? `https://open.spotify.com/track/${encodeURIComponent(spotify.track_id)}`
        : "";
      trackEl.textContent = songTitle;
      artistEl.textContent = artistName;

      if (artEl && spotify.album_art_url) {
        artEl.src = spotify.album_art_url;
        artEl.alt = spotify.album ? `${spotify.album} ${t.spotifyCoverAlt}` : `${songTitle} ${t.spotifyCoverAlt}`;
        artEl.hidden = false;
      } else if (artEl) {
        artEl.removeAttribute("src");
        artEl.hidden = true;
      }

      if (linkEl && trackUrl) {
        linkEl.href = trackUrl;
        linkEl.hidden = false;
      } else if (linkEl) {
        linkEl.removeAttribute("href");
        linkEl.hidden = true;
      }

      if (containerEl) {
        containerEl.classList.add("is-playing");
        containerEl.dataset.state = "playing";
      }
      latestSpotifyState = {
        status: "playing",
        song: songTitle,
        artist: artistName,
        album: spotify.album || "",
        url: trackUrl
      };
      updateIslandSpotifyBadge();
    } catch (error) {
      const t = TRANSLATIONS[currentLang];
      setIdleState(
        t.spotifyError,
        t.spotifyErrorArtist,
        "error"
      );
    } finally {
      isRequestRunning = false;
    }
  }

  updateNowPlaying();
  window.setInterval(updateNowPlaying, 20000);
}

function setupBootAnimation() {
  const overlay = document.getElementById("boot-overlay");
  const windows = document.querySelectorAll(".term-window");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveal = () => {
    windows.forEach((windowElement, index) => {
      windowElement.style.transitionDelay = `${Math.min(index * 65, 390)}ms`;
    });
    window.requestAnimationFrame(() => {
      document.body.classList.add("booted");
    });
    window.setTimeout(() => windows.forEach(windowElement => {
      windowElement.style.transitionDelay = "0ms";
    }), 950);
  };

  if (!overlay || reduced) {
    overlay?.remove();
    reveal();
    return;
  }

  const lines = [1, 2, 3, 4].map(index => document.getElementById(`boot-line-${index}`)).filter(Boolean);
  lines.forEach((line, index) => window.setTimeout(() => line.classList.add("show"), 90 + index * 170));
  window.setTimeout(() => {
    overlay.classList.add("done");
    reveal();
    window.setTimeout(() => overlay.remove(), 460);
  }, 920);
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio();
  loadGitHubProjects();
  setupClock();
  setupTabs();
  setupInteractiveShell();
  setupNowPlaying();
  setupBootAnimation();

  const langBtn = document.getElementById("lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      toggleLanguage();
    });
  }
});