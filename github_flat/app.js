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
    shellHelp: "Commands: help, whoami, about, ls, stack, skills, contact, clear, lang",
    shellSkills: "Skills:\n- Nmap: Network discovery and port scanning\n- Wireshark: Packet analysis and HTTP/HTTPS inspection\n- Linux (Arch/Bash): System administration and Dotfiles\n- Python / Bash: Network scanning and automation tools",
    shellContact: "Contact:\n- GitHub: https://github.com/stsse\n- Location: Turkey",
    shellNotFound: "zsh: command not found: ",
    shellHint: "type",
    shellHintEnd: "for commands",
    nowPlayingHeading: "NOW PLAYING",
    spotifyOpen: "My Profile ↗",
    subtitle: "cybersecurity · network · web"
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
    shellHelp: "Komutlar: help, whoami, about, ls, stack, skills, contact, clear, lang",
    shellSkills: "Beceriler:\n- Nmap: Ağ keşfi ve port tarama\n- Wireshark: Paket analizi ve HTTP/HTTPS incelemesi\n- Linux (Arch/Bash): Sistem yönetimi ve Dotfiles\n- Python / Bash: Ağ tarama ve otomasyon araçları",
    shellContact: "İletişim:\n- GitHub: https://github.com/stsse\n- Konum: Türkiye",
    shellNotFound: "zsh: command not found: ",
    shellHint: "komutlar için",
    shellHintEnd: "yaz",
    nowPlayingHeading: "ŞU AN DİNLİYORUM",
    spotifyOpen: "Spotify'da aç ↗",
    subtitle: "siber güvenlik · network · web"
  }
};

let currentLang = "en";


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
  if (langBtnText) langBtnText.textContent = currentLang === "en" ? "TR" : "EN";

  const shellHint = document.getElementById("shell-hint-text");
  if (shellHint) shellHint.remove();

  const npHeading = document.getElementById("now-playing-heading-text");
  if (npHeading) npHeading.textContent = t.nowPlayingHeading;

  const npLink = document.getElementById("now-playing-link-text");
  if (npLink) npLink.textContent = t.spotifyOpen;
}

function toggleLanguage() {
  currentLang = currentLang === "en" ? "tr" : "en";
  renderPortfolio();
  loadGitHubProjects();
}

async function loadGitHubProjects() {
  const t = TRANSLATIONS[currentLang];
  const grid = document.getElementById("projects-grid");
  const quick = document.getElementById("hero-quick-projects");
  if (!grid) return;

  grid.innerHTML = `<p class="muted">${escapeHTML(t.projectsLoading)}</p>`;
  try {
    const response = await fetch("https://api.github.com/users/stsse/repos?sort=updated&per_page=100", {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error(`GitHub API: ${response.status}`);

    const repos = await response.json();
    const filtered = repos.filter(repo => {
      const name = String(repo.name || "").toLowerCase();
      const homepage = String(repo.homepage || "").toLowerCase();
      const isPagesRepo = Boolean(repo.has_pages) || name.endsWith(".github.io") || homepage.includes("github.io");
      return !repo.fork && !repo.archived && !isPagesRepo;
    });

    filtered.forEach(repo => {
      if (String(repo.name || "").toLowerCase() === "arch-hyprland-dotfiles") {
        repo.description = currentLang === "en"
          ? "Arch Linux configuration with Hyprland window manager, Waybar, Zsh, and terminal-oriented daily use setups."
          : "Arch Linux üzerinde Hyprland pencere yöneticisi, Waybar, Zsh ve terminal odaklı günlük kullanım yapılandırmaları.";
      }
    });

    const manualProjects = [
      { name: "clean~53cv", description: currentLang === "en" ? "Terminal-inspired clean personal portfolio." : "Terminal esintili sade kişisel portfolyo.", language: "JavaScript", stargazers_count: 1, html_url: "https://github.com/stsse/clean-cv" },
      { name: "arch-hyprland-dotfiles", description: currentLang === "en" ? "Arch Linux configuration with Hyprland window manager." : "Hyprland pencere yöneticisi ile Arch Linux yapılandırması.", language: "Shell", stargazers_count: 2, html_url: "https://github.com/stsse/arch-hyprland-dotfiles" }
    ];

    if (!filtered.length) {
      filtered = manualProjects;
    }

    grid.innerHTML = filtered.map(repo => {
      const safeUrl = /^https:\/\/github\.com\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+\/?$/.test(repo.html_url || "")
        ? repo.html_url
        : "https://github.com/stsse";
      return `<a class="project-card" href="${safeUrl}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="project-top"><div class="project-repo"><span class="prompt">$</span>${escapeHTML(repo.name)}</div><span class="project-open">↗</span></div>
          <p class="project-desc">${escapeHTML(repo.description || (currentLang === "en" ? "No description provided." : "Açıklama henüz eklenmemiş."))}</p>
        </div>
        <div class="project-footer"><div class="chips">
          ${repo.language ? `<span class="chip">${escapeHTML(repo.language)}</span>` : ""}
          <span class="chip">★ ${Number(repo.stargazers_count) || 0}</span>
        </div></div>
      </a>`;
    }).join("");

    if (quick) {
      quick.innerHTML = filtered.slice(0, 4).map(repo =>
        `<a href="#projects">${escapeHTML(repo.name)}/</a>`
      ).join("");
    }
  } catch (error) {
    const manualProjects = [
      { name: "clean~53cv", description: currentLang === "en" ? "Terminal-inspired clean personal portfolio." : "Terminal esintili sade kişisel portfolyo.", language: "JavaScript", stargazers_count: 1, html_url: "https://github.com/stsse/clean-cv" },
      { name: "arch-hyprland-dotfiles", description: currentLang === "en" ? "Arch Linux configuration with Hyprland window manager." : "Hyprland pencere yöneticisi ile Arch Linux yapılandırması.", language: "Shell", stargazers_count: 2, html_url: "https://github.com/stsse/arch-hyprland-dotfiles" }
    ];

    grid.innerHTML = manualProjects.map(repo => {
      const safeUrl = repo.html_url;
      return `<a class="project-card" href="${safeUrl}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="project-top"><div class="project-repo"><span class="prompt">$</span>${escapeHTML(repo.name)}</div><span class="project-open">↗</span></div>
          <p class="project-desc">${escapeHTML(repo.description)}</p>
        </div>
        <div class="project-footer"><div class="chips">
          ${repo.language ? `<span class="chip">${escapeHTML(repo.language)}</span>` : ""}
          <span class="chip">★ ${Number(repo.stargazers_count) || 0}</span>
        </div></div>
      </a>`;
    }).join("");

    if (quick) {
      quick.innerHTML = manualProjects.slice(0, 4).map(repo =>
        `<a href="#projects">${escapeHTML(repo.name)}/</a>`
      ).join("");
    }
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

  // setupPipesControls kaldırıldı, pipes sürekli aktif ve kapatılamaz.

function setupTabs() {
  const sections = document.querySelectorAll(".term-window[data-section]");
  const tabs = document.querySelectorAll(".tmux-tab");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (!visible.length) return;
    const id = visible[0].target.dataset.section;
    tabs.forEach(tab => {
      const active = tab.dataset.tab === id;
      tab.classList.toggle("active", active);
      tab.textContent = tab.textContent.replace(/\*$/, "") + (active ? "*" : "");
    });
  }, { rootMargin: "-20% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] });

  sections.forEach(section => observer.observe(section));
}

function setupInteractiveShell() {
  const form = document.getElementById("shell-form");
  const input = document.getElementById("shell-input");
  const output = document.getElementById("shell-output");
  if (!form || !input || !output) return;

  const history = [];
  let historyIndex = -1;
  const print = (text, className = "") => {
    console.log("print execution:", text, className);
    const line = document.createElement("div");
    line.className = `shell-line ${className}`;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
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
      print(currentLang === "en" ? "Projects: Arch-Hyprland-Dotfiles, net-recon-py, sys-net-check" : "Projeler: Arch-Hyprland-Dotfiles, net-recon-py, sys-net-check");
    } else if (command === "stack") {
      t.stack.forEach(group => print(`${group.title}: ${group.items.join(", ")}`));
    } else if (command === "skills") {
      print(t.shellSkills);
    } else if (command === "contact") {
      print(t.shellContact);
    } else if (command === "lang") {
      toggleLanguage();
      print(currentLang === "en" ? "Language switched to English." : "Dil Türkçe olarak değiştirildi.");
    } else if (command === "clear") {
      output.innerHTML = "";
    } else {
      print(`${t.shellNotFound}${trimmed}`, "muted");
    }
  });

  input.addEventListener("keydown", event => {
    if (event.key === "ArrowUp" && historyIndex > 0) {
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

  const t = TRANSLATIONS[currentLang];
  const setIdleState = (trackText = t.spotifyIdle, artistText = t.spotifyIdleArtist) => {
    trackEl.textContent = trackText;
    artistEl.textContent = artistText;
    if (artEl) {
      artEl.removeAttribute("src");
      artEl.hidden = true;
    }
    if (linkEl) {
      linkEl.removeAttribute("href");
      linkEl.hidden = true;
    }
    containerEl?.classList.remove("is-playing");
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

      trackEl.textContent = spotify.song || "Bilinmeyen parça";
      artistEl.textContent = spotify.artist || "Bilinmeyen sanatçı";

      if (artEl && spotify.album_art_url) {
        artEl.src = spotify.album_art_url;
        artEl.alt = spotify.album ? `${spotify.album} kapak görseli` : `${spotify.song || "Parça"} kapak görseli`;
        artEl.hidden = false;
      } else if (artEl) {
        artEl.removeAttribute("src");
        artEl.hidden = true;
      }

      if (linkEl && spotify.track_id) {
        linkEl.href = `https://open.spotify.com/track/${encodeURIComponent(spotify.track_id)}`;
        linkEl.hidden = false;
      } else if (linkEl) {
        linkEl.removeAttribute("href");
        linkEl.hidden = true;
      }

      containerEl?.classList.add("is-playing");
    } catch (error) {
      setIdleState(
        t.spotifyError,
        t.spotifyErrorArtist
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
    document.body.classList.add("booted");
    windows.forEach((windowElement, index) => {
      windowElement.style.transitionDelay = `${Math.min(index * 65, 390)}ms`;
    });
    window.setTimeout(() => windows.forEach(windowElement => {
      windowElement.style.transitionDelay = "0ms";
    }), 900);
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