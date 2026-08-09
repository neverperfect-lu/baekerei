/* <bakery-map> — Leaflet map of the Stamm Bäckerei locations in and around Bingen am Rhein. */
(function () {
  const FILIALEN = [
    { name: 'Stammhaus & Backstube', adr: 'Mainzer Straße 228, 55411 Bingen am Rhein', ll: [49.96890, 7.93652], main: true },
    { name: 'Bingen Innenstadt', adr: 'Basilikastraße 12, 55411 Bingen am Rhein', ll: [49.96745, 7.89412] },
    { name: 'Bingen-Büdesheim', adr: 'Koblenzer Straße 45, 55411 Bingen am Rhein', ll: [49.94978, 7.91225] },
    { name: 'Bingen-Gaulsheim', adr: 'Rheinstraße 8, 55411 Bingen am Rhein', ll: [49.96613, 7.95807] },
    { name: 'Ingelheim am Rhein', adr: 'Bahnhofstraße 21, 55218 Ingelheim', ll: [49.97382, 8.05496] },
    { name: 'Gensingen', adr: 'Naheweinstraße 3, 55457 Gensingen', ll: [49.89629, 7.92583] }
  ];

  function ready(cb) {
    if (window.L) return cb();
    const t = setInterval(() => { if (window.L) { clearInterval(t); cb(); } }, 60);
  }

  class BakeryMap extends HTMLElement {
    connectedCallback() {
      if (this._done) return;
      this._done = true;
      this.style.display = 'block';
      const host = document.createElement('div');
      host.style.cssText = 'position:absolute;inset:0;';
      this.appendChild(host);
      ready(() => this.build(host));
    }
    build(host) {
      const L = window.L;
      const map = L.map(host, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors', maxZoom: 18
      }).addTo(map);

      const bounds = [];
      FILIALEN.forEach((f) => {
        bounds.push(f.ll);
        const size = f.main ? 34 : 24;
        const icon = L.divIcon({
          className: '',
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
          html:
            '<div style="width:' + size + 'px;height:' + size + 'px;border-radius:50%;background:' +
            (f.main ? '#B4522E' : '#F7F1E7') + ';border:2.5px solid ' + (f.main ? '#F7F1E7' : '#B4522E') +
            ';box-shadow:0 4px 14px rgba(46,31,22,.32);display:flex;align-items:center;justify-content:center;' +
            'color:' + (f.main ? '#F7F1E7' : '#B4522E') + ';font:600 ' + (f.main ? 13 : 11) +
            'px/1 Karla,system-ui,sans-serif;letter-spacing:.02em;">' + (f.main ? '★' : '') + '</div>'
        });
        L.marker(f.ll, { icon, title: f.name }).addTo(map).bindPopup(
          '<div style="font:600 15px/1.3 Karla,system-ui,sans-serif;color:#2E1F16;margin-bottom:4px">' + f.name +
          '</div><div style="font:400 13px/1.5 Karla,system-ui,sans-serif;color:#6B5545">' + f.adr + '</div>'
        );
      });

      map.fitBounds(bounds, { padding: [50, 50] });
      this._map = map;
      setTimeout(() => map.invalidateSize(), 250);
      window.addEventListener('resize', () => map.invalidateSize());
    }
  }
  if (!customElements.get('bakery-map')) customElements.define('bakery-map', BakeryMap);
})();
