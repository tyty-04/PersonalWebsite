/* ==========================================================================
   Travel map
   Places are grouped by country. To add a pin, add a line to its country's list:
     place  – name shown on the card and in the list
     region – optional state/province, shown on the card (e.g. "California")
     coords – [latitude, longitude] (right-click a spot in Google Maps to copy it)
     photo  – optional, e.g. "/assets/web/travel/seattle.jpg" (~800px wide works well)
     note   – optional one-liner shown under the title
   Visited countries (and US states) are tinted automatically from the pins.
   ========================================================================== */
const TRIPS = [
  { country: 'United States', places: [
    { place: 'Seattle', region: 'Washington', coords: [47.6062, -122.3321] },
    { place: 'Anchorage', region: 'Alaska', coords: [61.2181, -149.9003] },
    { place: 'Prince William Sound', region: 'Alaska', coords: [60.7739, -148.6836] },
    { place: 'Denali National Park', region: 'Alaska', coords: [63.7290, -148.8910] },
    { place: 'San Francisco', region: 'California', coords: [37.7749, -122.4194] },
    { place: 'San Diego', region: 'California', coords: [32.7157, -117.1611] },
    { place: 'Los Angeles', region: 'California', coords: [34.0522, -118.2437] },
    { place: 'Yosemite National Park', region: 'California', coords: [37.7456, -119.5936] },
    { place: 'Mt. Shasta', region: 'California', coords: [41.4092, -122.1949] },
    { place: 'Phoenix', region: 'Arizona', coords: [33.4484, -112.0740] },
    { place: 'Sedona', region: 'Arizona', coords: [34.8697, -111.7610] },
    { place: 'Denver', region: 'Colorado', coords: [39.7392, -104.9903] },
    { place: 'Rocky Mountain National Park', region: 'Colorado', coords: [40.3428, -105.6836] },
    { place: 'Steamboat Springs', region: 'Colorado', coords: [40.4850, -106.8317] },
    { place: 'Park City', region: 'Utah', coords: [40.6461, -111.4980] },
    { place: 'Houston', region: 'Texas', coords: [29.7604, -95.3698] },
    { place: 'Milwaukee', region: 'Wisconsin', coords: [43.0389, -87.9065] },
    { place: 'Chicago', region: 'Illinois', coords: [41.8781, -87.6298] },
    { place: 'Bloomington', region: 'Indiana', coords: [39.1653, -86.5264] },
    { place: 'Grand Haven', region: 'Michigan', coords: [43.0631, -86.2284] },
    { place: 'Atlanta', region: 'Georgia', coords: [33.7490, -84.3880] },
    { place: 'Orlando', region: 'Florida', coords: [28.5383, -81.3792] },
    { place: 'Myrtle Beach', region: 'South Carolina', coords: [33.6891, -78.8867] },
    { place: 'Charleston', region: 'South Carolina', coords: [32.7765, -79.9311] },
    { place: 'Winston-Salem', region: 'North Carolina', coords: [36.0999, -80.2442], note: 'Home' },
    { place: 'Charlotte', region: 'North Carolina', coords: [35.2271, -80.8431] },
    { place: 'Raleigh', region: 'North Carolina', coords: [35.7796, -78.6382] },
    { place: 'Durham', region: 'North Carolina', coords: [35.9940, -78.8986] },
    { place: 'Chapel Hill', region: 'North Carolina', coords: [35.9132, -79.0558] },
    { place: 'Greensboro', region: 'North Carolina', coords: [36.0726, -79.7920] },
    { place: 'Sugar Mountain', region: 'North Carolina', coords: [36.1276, -81.8657] },
    { place: 'Beech Mountain', region: 'North Carolina', coords: [36.1965, -81.8854] },
    { place: 'Flat Rock', region: 'North Carolina', coords: [35.2712, -82.4418] },
    { place: 'Hendersonville', region: 'North Carolina', coords: [35.3185, -82.4610] },
    { place: 'Great Smoky Mountains National Park', region: 'North Carolina', coords: [35.5131, -83.3069] },
    { place: 'Asheville', region: 'North Carolina', coords: [35.5951, -82.5515] },
    { place: 'Kitty Hawk', region: 'North Carolina', coords: [36.0646, -75.7057] },
    { place: 'Lexington', region: 'North Carolina', coords: [35.8238, -80.2534] },
    { place: 'Charlottesville', region: 'Virginia', coords: [38.0293, -78.4767] },
    { place: 'Falls Church', region: 'Virginia', coords: [38.8823, -77.1711] },
    { place: 'Washington, DC', coords: [38.9072, -77.0369] },
    { place: 'Pittsburgh', region: 'Pennsylvania', coords: [40.4406, -79.9959] },
    { place: 'Bethesda', region: 'Maryland', coords: [38.9847, -77.0947] },
    { place: 'East Brunswick', region: 'New Jersey', coords: [40.4279, -74.4160] },
    { place: 'New York City', region: 'New York', coords: [40.7128, -74.0060] },
  ] },
  { country: 'Canada', places: [
    { place: 'E.C. Manning Provincial Park', region: 'British Columbia', coords: [49.0644, -120.7832] },
    { place: 'Garibaldi Provincial Park', region: 'British Columbia', coords: [49.9350, -123.0280] },
  ] },
  { country: 'Belize', places: [
    { place: 'Belize City', coords: [17.5046, -88.1962] },
  ] },
  { country: 'Costa Rica', places: [
    { place: 'San José', coords: [9.9281, -84.0907] },
  ] },
  { country: 'Puerto Rico', places: [
    { place: 'San Juan', coords: [18.4655, -66.1057] },
  ] },
  { country: 'Dominican Republic', places: [
    { place: 'Punta Cana', coords: [18.5601, -68.3725] },
  ] },
  { country: 'Aruba', places: [
    { place: 'Oranjestad', coords: [12.5240, -70.0270] },
  ] },
  { country: 'The Bahamas', places: [
    { place: 'Atlantis, Paradise Island', coords: [25.0870, -77.3230] },
  ] },
  { country: 'Chile', places: [
    { place: 'Santiago', coords: [-33.4489, -70.6693] },
    { place: 'Torres del Paine National Park', coords: [-50.9423, -73.4068] },
    { place: 'Punta Arenas', coords: [-53.1638, -70.9171] },
  ] },
  { country: 'Portugal', places: [
    { place: 'Lisbon', coords: [38.7223, -9.1393] },
  ] },
  { country: 'United Kingdom', places: [
    { place: 'London', region: 'England', coords: [51.5074, -0.1278] },
    { place: 'Bath', region: 'England', coords: [51.3811, -2.3590] },
    { place: 'Dover', region: 'England', coords: [51.1279, 1.3134] },
  ] },
  { country: 'Iceland', places: [
    { place: 'Reykjavík', coords: [64.1466, -21.9426] },
  ] },
  { country: 'Norway', places: [
    { place: 'Oslo', coords: [59.9139, 10.7522] },
    { place: 'Bergen', coords: [60.3913, 5.3221] },
  ] },
  { country: 'Sweden', places: [
    { place: 'Stockholm', coords: [59.3293, 18.0686] },
  ] },
  { country: 'Denmark', places: [
    { place: 'Copenhagen', coords: [55.6761, 12.5683] },
  ] },
  { country: 'Germany', places: [
    { place: 'Berlin', coords: [52.5200, 13.4050] },
  ] },
  { country: 'Czechia', places: [
    { place: 'Prague', coords: [50.0755, 14.4378] },
  ] },
  { country: 'Luxembourg', places: [
    { place: 'Luxembourg City', coords: [49.6116, 6.1319] },
  ] },
  { country: 'Belgium', places: [
    { place: 'Brussels', coords: [50.8503, 4.3517] },
  ] },
  { country: 'Italy', places: [
    { place: 'Rome', coords: [41.9028, 12.4964] },
    { place: 'Venice', coords: [45.4408, 12.3155] },
    { place: 'Pompeii', coords: [40.7462, 14.4989] },
  ] },
  { country: 'Greece', places: [
    { place: 'Athens', coords: [37.9838, 23.7275] },
  ] },
  { country: 'Israel', places: [
    { place: 'Jerusalem', coords: [31.7683, 35.2137] },
    { place: 'Tel Aviv', coords: [32.0853, 34.7818] },
    { place: 'Haifa', coords: [32.7940, 34.9896] },
    { place: 'Eilat', coords: [29.5577, 34.9519] },
    { place: 'Masada', coords: [31.3156, 35.3536] },
    { place: "Be'er Sheva", coords: [31.2520, 34.7915] },
    { place: 'Bethlehem', coords: [31.7054, 35.2024] },
  ] },
  { country: 'France', places: [
    { place: 'Normandy', coords: [49.3600, -0.8500] },
    { place: 'Paris', coords: [48.8566, 2.3522] },
    { place: 'Versailles', coords: [48.8049, 2.1204] },
  ] },
];

(function () {
  const mapEl = document.getElementById('travel-map');
  if (!mapEl || typeof L === 'undefined') return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const trips = TRIPS.flatMap((g) => g.places.map((p) => ({ ...p, country: g.country })));

  // ---- Stats ---------------------------------------------------------------
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setText('stat-places', trips.length);
  setText('stat-countries', TRIPS.length);
  setText('stat-states', new Set(trips.filter((t) => t.country === 'United States' && t.region).map((t) => t.region)).size);
  // ---- Map -----------------------------------------------------------------
  // No tile service: the world is drawn from a self-hosted country outline file,
  // so there are no API keys and it's styled to match the site.
  const WORLD = L.latLngBounds([[-58, -180], [84, 180]]);
  const map = L.map(mapEl, {
    preferCanvas: true,
    zoomSnap: 0.25,
    maxZoom: 7,
    maxBounds: WORLD.pad(0.05),
    maxBoundsViscosity: 1,
    scrollWheelZoom: false, // don't hijack page scroll until the map is clicked
    attributionControl: false,
  });
  L.control.attribution({ prefix: false })
    .addAttribution('<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>')
    .addTo(map);
  map.on('click focus', () => map.scrollWheelZoom.enable());
  map.on('mouseout blur', () => map.scrollWheelZoom.disable());

  // Smallest zoom = the whole world just fills the frame (recomputed on resize)
  const fitWorld = () => map.setMinZoom(map.getBoundsZoom(WORLD, true));
  map.fitBounds(WORLD);
  fitWorld();
  map.on('resize', fitWorld);

  // Names in the outline file that differ from how you'd naturally write them
  const ALIASES = { 'United States': 'United States of America', USA: 'United States of America', UK: 'United Kingdom', 'Czech Republic': 'Czechia', 'Dominican Republic': 'Dominican Rep.', 'The Bahamas': 'Bahamas' };
  const visited = new Set(trips.map((t) => ALIASES[t.country] || t.country));

  const USA = 'United States of America';
  const VISITED_STYLE = { fillColor: '#3a1517', fillOpacity: 1, color: '#5a2226', weight: 0.8 };
  const LAND_STYLE = { fillColor: '#1f1f22', fillOpacity: 1, color: '#2e2e33', weight: 0.6 };

  // "Unwrap" rings that cross the date line (Russia, Fiji, Alaska's Aleutians)
  // so they don't draw bands across the whole map.
  const unwrap = (ring) => {
    let prev = ring[0][0];
    return ring.map(([lon, lat]) => {
      while (lon - prev > 180) lon -= 360;
      while (prev - lon > 180) lon += 360;
      prev = lon;
      return [lon, lat];
    });
  };
  const polygonsOf = (g) => (!g ? [] : g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []);
  const toFeatures = (topo, key) => {
    const fc = topojson.feature(topo, topo.objects[key]);
    fc.features.forEach(({ geometry: g }) => {
      if (g && g.type === 'Polygon') g.coordinates = g.coordinates.map(unwrap);
      if (g && g.type === 'MultiPolygon') g.coordinates = g.coordinates.map((p) => p.map(unwrap));
    });
    return fc;
  };

  // Point-in-polygon (ray casting), used to work out which state each pin is in
  const inRing = (x, y, ring) => {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  const contains = (f, [lat, lon]) => polygonsOf(f.geometry)
    .some(([outer, ...holes]) => inRing(lon, lat, outer) && !holes.some((h) => inRing(lon, lat, h)));

  const getJSON = (url) => fetch(url).then((r) => r.json());
  Promise.all([
    getJSON('/assets/web/countries-50m.json'),
    getJSON('/assets/web/us-states-10m.json').catch(() => null), // optional: falls back to tinting the whole US
  ])
    .then(([worldTopo, statesTopo]) => {
      const land = toFeatures(worldTopo, 'countries');
      land.features = land.features.filter((f) => f.properties.name !== 'Antarctica'); // off the visible map

      const states = statesTopo && toFeatures(statesTopo, 'states');
      L.geoJSON(land, {
        interactive: false,
        // With state outlines loaded, the US is tinted state by state instead
        style: (f) => (visited.has(f.properties.name) && !(states && f.properties.name === USA) ? VISITED_STYLE : LAND_STYLE),
      }).addTo(map);

      if (states) {
        const visitedStates = new Set(states.features
          .filter((f) => trips.some((t) => contains(f, t.coords)))
          .map((f) => f.properties.name));
        // Draw visited states last so their borders sit on top of their neighbours'
        states.features.sort((a, b) => visitedStates.has(a.properties.name) - visitedStates.has(b.properties.name));
        L.geoJSON(states, {
          interactive: false,
          style: (f) => (visitedStates.has(f.properties.name)
            ? VISITED_STYLE
            : { fillOpacity: 0, color: '#2e2e33', weight: 0.5 }),
        }).addTo(map);
      }
    })
    .catch(() => {}); // pins still work on a blank ocean if the outlines fail to load

  const pinIcon = L.divIcon({
    className: 'pin',
    html: '<span class="pin-head"></span><span class="pin-needle"></span>',
    iconSize: [22, 30],
    iconAnchor: [11, 29],   // needle tip sits on the coordinate
    popupAnchor: [0, -28],
  });

  function card(t) {
    const root = document.createElement('div');
    root.className = 'trip-card';

    // Photo area only when there's a photo; otherwise the card is just the text
    if (t.photo) {
      const media = document.createElement('div');
      media.className = 'trip-card-media';
      const img = document.createElement('img');
      img.src = t.photo;
      img.alt = `${t.place}, ${t.country}`;
      img.loading = 'lazy';
      img.onerror = () => { media.remove(); root.classList.add('trip-card--text'); }; // broken path: drop the frame
      media.append(img);
      root.append(media);
    } else {
      root.classList.add('trip-card--text');
    }

    const body = document.createElement('div');
    body.className = 'trip-card-body';
    const h = document.createElement('h3');
    h.textContent = t.place;
    const meta = document.createElement('p');
    meta.className = 'trip-card-meta';
    meta.textContent = t.region ? `${t.region}, ${t.country}` : t.country;
    body.append(h, meta);
    if (t.note) {
      const note = document.createElement('p');
      note.className = 'trip-card-note';
      note.textContent = t.note;
      body.append(note);
    }
    root.append(body);
    return root;
  }

  // "All places" list, grouped by country in the same order as TRIPS
  const listEl = document.getElementById('travel-list');
  const groupLists = new Map();
  if (listEl) {
    TRIPS.forEach((g) => {
      const section = document.createElement('section');
      section.className = 'travel-group';
      const h = document.createElement('h3');
      h.append(g.country, Object.assign(document.createElement('span'), { className: 'travel-group-count', textContent: g.places.length }));
      const ul = document.createElement('ul');
      ul.className = 'travel-list';
      section.append(h, ul);
      listEl.append(section);
      groupLists.set(g.country, ul);
    });
  }

  const markers = trips.map((t) => {
    const m = L.marker(t.coords, { icon: pinIcon, title: t.place, riseOnHover: true })
      .bindPopup(card(t), { className: 'trip-popup', maxWidth: 260, minWidth: 260, autoPanPadding: [24, 24] })
      .addTo(map);

    const ul = groupLists.get(t.country);
    if (ul) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = '<span class="travel-list-dot" aria-hidden="true"></span>';
      const text = Object.assign(document.createElement('span'), { className: 'travel-list-text' });
      text.append(Object.assign(document.createElement('span'), { className: 'travel-list-place', textContent: t.place }));
      if (t.region) text.append(Object.assign(document.createElement('span'), { className: 'travel-list-region', textContent: t.region }));
      btn.append(text);
      btn.addEventListener('click', () => {
        mapEl.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        const target = Math.max(map.getZoom(), 5);
        const already = map.getZoom() === target && map.getCenter().distanceTo(t.coords) < 1000;
        if (reduceMotion || already) { map.setView(t.coords, target, { animate: false }); m.openPopup(); }
        else { map.once('moveend', () => m.openPopup()); map.flyTo(t.coords, target, { duration: 1.2 }); }
      });
      li.append(btn);
      ul.append(li);
    }
    return m;
  });

  if (markers.length) {
    map.fitBounds(L.featureGroup(markers).getBounds(), { padding: [60, 60], maxZoom: 4 });
  }
})();
