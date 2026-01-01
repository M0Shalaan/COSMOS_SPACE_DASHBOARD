// Get section elements
const launches = document.getElementById("launches");
const todayInSpace = document.getElementById("today-in-space");
const planets = document.getElementById("planets");

// All nav links with data-section attribute
const navLinks = document.querySelectorAll("[data-section]");

// Function to hide all sections
function hideAllSections() {
  launches.classList.add("hidden");
  todayInSpace.classList.add("hidden");
  planets.classList.add("hidden");
}

// Add click event to each nav link
navLinks.forEach((btn) => {
  btn.addEventListener("click", function (event) {
    event.preventDefault(); // Prevent page reload

    // Hide all sections first
    hideAllSections();

    // Get the section ID from data-section attribute
    const sectionId = btn.getAttribute("data-section");
    const sectionToShow = document.getElementById(sectionId);

    // Show the selected section
    if (sectionToShow) {
      sectionToShow.classList.remove("hidden");
    }
  });
});

// ======================================================
// PLANETS – FULL DATA UPDATE 
// ======================================================

const planetCards = document.querySelectorAll("#planets-grid [data-planet-id]");

const PLANETS_API_URL =
  "https://solar-system-opendata-proxy.vercel.app/api/planets";

// ======================================================
// CACHE HTML ELEMENTS
// ======================================================
const el = {
  image: document.getElementById("planet-detail-image"),
  name: document.getElementById("planet-detail-name"),
  description: document.getElementById("planet-detail-description"),

  distance: document.getElementById("planet-distance"),
  radius: document.getElementById("planet-radius"),
  mass: document.getElementById("planet-mass"),
  density: document.getElementById("planet-density"),
  orbitalPeriod: document.getElementById("planet-orbital-period"),
  rotationPeriod: document.getElementById("planet-rotation"),
  moons: document.getElementById("planet-moons"),
  gravity: document.getElementById("planet-gravity"),

  // Discovery Info
  discoveredBy: document.getElementById("planet-discovered-by"),
  discoveryDate: document.getElementById("planet-discovery-date"),
  bodyType: document.getElementById("planet-body-type"),
  volume: document.getElementById("planet-volume"),

  // Orbital Characteristics
  perihelion: document.getElementById("planet-perihelion"),
  aphelion: document.getElementById("planet-aphelion"),
  eccentricity: document.getElementById("planet-eccentricity"),
  inclination: document.getElementById("planet-inclination"),
  axialTilt: document.getElementById("planet-axial-tilt"),
  avgTemp: document.getElementById("planet-avg-temp"),
  escapeVelocity: document.getElementById("planet-escape-velocity"),
};

// ======================================================
const planetDetails = {};
const normalize = (v) => v.toLowerCase().trim();

// ======================================================
// FORMATTERS
// ======================================================
const format = (v, unit = "") => (v || v === 0 ? `${v}${unit}` : "N/A");

const formatMass = (m) =>
  m?.massValue ? `${m.massValue} × 10${m.massExponent} kg` : "N/A";

// ======================================================
// MAP API DATA
// ======================================================
function mapPlanetData(p) {
  const id = normalize(p.englishName);

  return {
    id,
    name: p.englishName,
    image: `./assets/images/${id}.png`,
    description: p.description || "No detailed description available.",

    // Basic
    distance: format(p.semimajorAxis?.toFixed(2), " AU"),
    radius: format(p.meanRadius?.toLocaleString(), " km"),
    mass: formatMass(p.mass),
    density: format(p.density, " g/cm³"),
    orbitalPeriod: format((p.sideralOrbit * 365.25)?.toFixed(1), " days"),
    rotationPeriod: format((p.sideralRotation * 24)?.toFixed(1), " hours"),
    moons: p.moons?.length ?? 0,
    gravity: format(p.gravity, " m/s²"),

    // Discovery
    discoveredBy: p.discoveredBy || "Known since antiquity",
    discoveryDate: p.discoveryDate || "Ancient",
    bodyType: p.bodyType || "Planet",
    volume: p.vol?.volValue
      ? `${p.vol.volValue} × 10${p.vol.volExponent} km³`
      : "N/A",

    // Orbital
    perihelion: format(
      p.perihelion ? (p.perihelion / 1_000_000).toFixed(1) : null,
      "M km"
    ),
    aphelion: format(
      p.aphelion ? (p.aphelion / 1_000_000).toFixed(1) : null,
      "M km"
    ),
    eccentricity: format(p.eccentricity),
    inclination: format(p.inclination, "°"),
    axialTilt: format(p.axialTilt, "°"),
    avgTemp: format(p.avgTemp, "°C"),
    escapeVelocity: format(p.escapeVelocity, " km/s"),
  };
}

// ======================================================
// UPDATE UI
// ======================================================
function updatePlanetDetail(idFromHtml) {
  const planet = planetDetails[normalize(idFromHtml)];
  if (!planet) return;

  Object.keys(el).forEach((key) => {
    if (!el[key]) return;

    if (key === "image") {
      el.image.src = planet.image;
      el.image.alt = planet.name;
    } else if (planet[key] !== undefined) {
      el[key].textContent = planet[key];
    }
  });
}

// ======================================================
// EVENTS
// ======================================================
function bindPlanetCards() {
  planetCards.forEach((card) => {
    card.addEventListener("click", () => {
      updatePlanetDetail(card.dataset.planetId);
    });
  });
}

// ======================================================
// INIT
// ======================================================
async function initPlanets() {
  const res = await fetch(PLANETS_API_URL);
  const { bodies } = await res.json();

  bodies
    .filter((b) => b.isPlanet)
    .forEach((planet) => {
      const mapped = mapPlanetData(planet);
      planetDetails[mapped.id] = mapped;
    });

  bindPlanetCards();

  // DEFAULT
  updatePlanetDetail("earth");
}

initPlanets();
