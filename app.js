// Laksh landing — minimal, dependency-free. Builds the mission theatre gallery
// from the eight highlighted seeds and stamps the footer year. Data is embedded
// (mirrors assets/manifest.json) so the page renders identically over http or
// file://. No network, no auth, no live API key — this is a marketing page.

const MISSIONS = [
  {
    file: "operation-sindoor-kashmir.jpg",
    code: "OP SINDOOR",
    label: "Kashmir High Recon",
    brief: "ISR sweep of the high passes; cue ground teams onto infiltration routes.",
    pov: "3rd-person chase",
    flagship: true,
  },
  {
    file: "mission-uri-loc-night.jpg",
    code: "URI 2016",
    label: "LoC Night Recon",
    brief: "Mark infiltration routes and launch-pad clusters along the ridge.",
    pov: "high loiter",
  },
  {
    file: "mission-balakot-jaba-dawn.jpg",
    code: "BALAKOT 2019",
    label: "Jaba Top BDA",
    brief: "Pre-strike target ID and post-strike battle-damage assessment.",
    pov: "high loiter",
  },
  {
    file: "mission-border-fence-dusk.jpg",
    code: "SENTINEL LINE",
    label: "Border Interdiction",
    brief: "Detect and track illegal crossings and tunnelling along the fence line.",
    pov: "mid-altitude",
  },
  {
    file: "mission-fob-overwatch.jpg",
    code: "IRON BASTION",
    label: "FOB Overwatch",
    brief: "Maintain overwatch of the FOB perimeter and screen approach roads.",
    pov: "high loiter",
  },
  {
    file: "mission-naval-interdiction.jpg",
    code: "TRIDENT WATCH",
    label: "Naval Interdiction",
    brief: "Shadow and identify the surface contact; enforce the exclusion zone.",
    pov: "mid-altitude",
  },
  {
    file: "mission-urban-ct-night.jpg",
    code: "NIGHT TALON",
    label: "Urban CT",
    brief: "Top cover for the cordon-and-search; track squirters off the objective.",
    pov: "high loiter",
  },
  {
    file: "mission-convoy-escort.jpg",
    code: "DUST CARAVAN",
    label: "Convoy Escort",
    brief: "Escort the convoy; screen the route ahead for ambush and IEDs.",
    pov: "low / fast chase",
  },
];

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function buildGallery() {
  const root = document.getElementById("gallery");
  if (!root) return;
  root.innerHTML = MISSIONS.map((m, i) => {
    const seq = String(i + 1).padStart(2, "0");
    return `
      <article class="tcard${m.flagship ? " tcard--flagship" : ""}">
        <img class="tcard__img" src="assets/${m.file}" alt="${escapeHtml(m.code)} — ${escapeHtml(m.label)} generated training theatre" loading="${m.flagship ? "eager" : "lazy"}" decoding="async" />
        <div class="tcard__scrim"></div>
        <div class="tcard__top">
          <span class="tcard__seq">THTR-${seq}</span>
          <span class="tcard__pov">${escapeHtml(m.pov)}</span>
        </div>
        <div class="tcard__body">
          <span class="tcard__code">${escapeHtml(m.code)}</span>
          <span class="tcard__label">${escapeHtml(m.label)}</span>
          <p class="tcard__brief">${escapeHtml(m.brief)}</p>
        </div>
        <span class="tcard__edge"></span>
      </article>`;
  }).join("");
}

function stampYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
}

buildGallery();
stampYear();
