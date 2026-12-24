// lyse studio: draaiend plateau bovenaan de homepage.
//
// Zo blijft het beeld scherp tijdens het draaien:
// - Wand, tafel en gordijn komen altijd uit de grote rustbeelden. Alleen het stuk met het plateau wordt per stap
//   ververst, met beelden die net zo scherp zijn als het rustbeeld.
// - Er wordt nooit tussen twee stappen gemengd, dus geen dubbele randen.
// - Beelden worden vooraf uitgepakt. Is een stap niet op tijd klaar, dan blijft de vorige even staan.
//
// Zonder draaibeelden (trage verbinding, databesparing, 'minder beweging') wisselt het beeld met een zachte fade.
if (!customElements.get('lyse-plateau')) {
  const PER_GEUR = 40; // stappen per kwartslag
  const RONDE = PER_GEUR * 4;
  const DEEL = { x: 0.43, y: 0.15, b: 0.57, h: 0.85 }; // het draaiende stuk, als deel van het hele beeld
  const TAK = { x: 0.24, y: 0, b: 0.46, h: 0.36 }; // het stuk waar de schaduw van de takken beweegt
  const VERHOUDING = 2560 / 1067;
  // plek van de flessen in het beeld: vooraan, links, achteraan, rechts (x, y, breedte, hoogte)
  const PLEK = [
    [0.632, 0.24, 0.121, 0.63],
    [0.525, 0.21, 0.11, 0.56],
    [0.725, 0.2, 0.094, 0.53],
    [0.84, 0.23, 0.117, 0.6],
  ];
  const rest = (a, n) => ((a % n) + n) % n;
  const zacht = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
  const klaar = (img) => img && img.complete && img.naturalWidth > 0;

  customElements.define(
    'lyse-plateau',
    class LysePlateau extends HTMLElement {
      connectedCallback() {
        if (this.canvas) return;
        this.vlak = this.querySelector('.lyse-plateau__beeld');
        this.canvas = this.querySelector('canvas');
        this.doek = this.canvas.getContext('2d');
        this.knoppen = [...this.querySelectorAll('.lyse-plateau__geur')];
        this.pauzeknop = this.querySelector('.lyse-plateau__pauze');
        this.breed = window.matchMedia('(min-width: 990px)');
        this.stil = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.pos = 0; // stand van het plateau in stappen
        this.nu = 0; // gekozen geur
        this.draai = null; // lopende beweging
        this.sleep = null;
        this.bestanden = []; // draaibeelden zoals gedownload
        this.uitgepakt = new Map(); // draaibeelden klaar om te tekenen
        this.wind = [];
        this.uitslag = 0; // hoe sterk de takken wiegen, 0 tot 1
        this.aangeraakt = this.stil;
        this.gepauzeerd = false;
        this.zichtbaar = true;

        this.rust = this.dataset.rust.split('|').map((srcset, i) => {
          if (i === 0) return this.querySelector('img');
          const img = new Image();
          img.decoding = 'async';
          img.sizes = this.dataset.maten;
          img.dataset.srcset = srcset.trim();
          return img;
        });

        this.maakFlessen();
        this.koppel();
        this.maat();
        if (!klaar(this.rust[0])) this.rust[0].addEventListener('load', () => this.vraagTeken(), { once: true });
        if (document.readyState === 'complete') this.laadRest();
        else window.addEventListener('load', () => this.laadRest(), { once: true, signal: this.af.signal });
      }

      disconnectedCallback() {
        this.af?.abort();
        this.kijker?.disconnect();
        this.meter?.disconnect();
        clearTimeout(this.vanzelf);
        cancelAnimationFrame(this.beeld);
        this.uitgepakt.forEach((b) => b?.close?.());
        this.uitgepakt.clear();
        this.weg = true;
      }

      /* ---------- Bediening ---------- */
      koppel() {
        this.af = new AbortController();
        const opt = { signal: this.af.signal };
        this.knoppen.forEach((knop, i) => knop.addEventListener('click', () => this.kies(i, true), opt));
        this.vlak.addEventListener('pointerdown', (e) => this.pak(e), opt);
        this.vlak.addEventListener('dragstart', (e) => e.preventDefault(), opt);
        window.addEventListener('pointermove', (e) => this.trek(e), opt);
        window.addEventListener('pointerup', () => this.los(), opt);
        window.addEventListener('pointercancel', () => this.los(), opt);
        // een bewegende muis is iemand die kijkt of kiest; een muis die stilligt telt niet
        this.addEventListener('pointermove', () => (this.bewogen = performance.now()), opt);
        this.pauzeknop.addEventListener(
          'click',
          () => {
            this.gepauzeerd = !this.gepauzeerd;
            this.aangeraakt = true;
            this.pauzeknop.setAttribute('aria-pressed', this.gepauzeerd);
            this.start();
          },
          opt
        );
        this.kijker = new IntersectionObserver((items) => {
          this.zichtbaar = items[items.length - 1].isIntersecting;
          if (this.zichtbaar) this.start();
        });
        this.kijker.observe(this.vlak);
        this.meter = new ResizeObserver(() => this.maat());
        this.meter.observe(this.vlak);
      }

      // Klikvlakken over de flessen. De keuzeknoppen doen hetzelfde voor toetsenbord en voorleessoftware.
      maakFlessen() {
        this.flessen = PLEK.map((_, plek) => {
          const el = document.createElement(plek ? 'button' : 'a');
          if (plek) el.type = 'button';
          el.className = 'lyse-plateau__fles';
          el.tabIndex = -1;
          el.setAttribute('aria-hidden', 'true');
          el.append(document.createElement('span'));
          if (plek) el.addEventListener('click', () => this.kies((this.nu + plek) % 4, true));
          return el;
        });
        // voorste fles als laatste, zodat die bovenop ligt
        this.vlak.append(...this.flessen.slice(1), this.flessen[0]);
      }

      pak(e) {
        if (e.button) return;
        this.aangeraakt = true;
        if (!this.kanDraaien()) return;
        this.sleep = { x: e.clientX, van: this.pos, vorige: e.clientX, tijd: e.timeStamp, vaart: 0, weg: 0 };
      }

      trek(e) {
        const s = this.sleep;
        if (!s) return;
        const weg = e.clientX - s.x;
        s.weg = Math.max(s.weg, Math.abs(weg));
        if (s.weg < 6) return;
        if (!s.bezig) {
          s.bezig = true;
          this.draai = null;
          s.van = this.pos;
          this.onthoud();
          this.vlak.classList.add('is-gepakt', 'is-draaiend');
        }
        const kwart = this.vlak.offsetWidth * (this.breed.matches ? 0.22 : 0.5);
        this.pos = s.van + (weg / kwart) * PER_GEUR;
        const dt = Math.max(1, e.timeStamp - s.tijd);
        s.vaart = 0.6 * s.vaart + (0.4 * (e.clientX - s.vorige)) / dt;
        s.vorige = e.clientX;
        s.tijd = e.timeStamp;
        this.start();
      }

      los() {
        const s = this.sleep;
        this.sleep = null;
        if (!s?.bezig) return;
        this.vlak.classList.remove('is-gepakt');
        // slepen is geen klik op een fles
        const stop = (e) => {
          e.stopPropagation();
          e.preventDefault();
        };
        window.addEventListener('click', stop, true);
        setTimeout(() => window.removeEventListener('click', stop, true), 60);
        const thuis = Math.round(s.van / PER_GEUR);
        const naar = Math.round((this.pos + s.vaart * 18) / PER_GEUR);
        this.gaNaar(Math.min(thuis + 2, Math.max(thuis - 2, naar)) * PER_GEUR, true);
      }

      kies(geur, zelf) {
        if (zelf) this.aangeraakt = true;
        if (geur === this.nu) return;
        let weg = geur * PER_GEUR - rest(this.pos, RONDE);
        if (weg > RONDE / 2) weg -= RONDE;
        if (weg < -RONDE / 2) weg += RONDE;
        this.gaNaar(Math.round((this.pos + weg) / PER_GEUR) * PER_GEUR, zelf);
      }

      gaNaar(doel, zelf) {
        const geur = rest(Math.round(doel / PER_GEUR), 4);
        const van = this.pos;
        if (doel !== van) {
          this.laadRust(geur);
          if (!this.oud) this.onthoud();
          const draaien = this.kanDraaien(van, doel);
          const nu = performance.now();
          this.draai = { van, doel, start: nu, duur: draaien ? Math.min(1900, 520 + Math.abs(doel - van) * 17) : this.stil ? 1 : 500, fade: !draaien };
          this.vlak.classList.add('is-draaiend');
        }
        this.zetTekst(geur, zelf);
        this.start();
      }

      zetTekst(geur, zelf) {
        if (geur === this.nu) return;
        this.nu = geur;
        const { naam, zin, link, regel } = this.knoppen[geur].dataset;
        this.knoppen.forEach((k, i) => k.setAttribute('aria-pressed', i === geur));
        this.zetFlessen();
        this.classList.add('is-wissel');
        clearTimeout(this.wissel);
        this.wissel = setTimeout(
          () => {
            const doel = (n) => this.querySelector(`[data-doel="${n}"]`);
            doel('zin').textContent = zin;
            doel('regel').textContent = regel;
            doel('knop').textContent = `${doel('knop').dataset.voor} ${naam}`.trim();
            doel('knop').href = link;
            if (zelf) doel('melding').textContent = `${naam}. ${regel}`;
            this.classList.remove('is-wissel');
          },
          this.stil ? 0 : 280
        );
      }

      /* ---------- Laden ---------- */
      pad(basis, naam) {
        return this.dataset[basis].replace(/lyse-plateau-[fw]\d+/, `lyse-plateau-${naam}`);
      }

      laadRust(i) {
        const img = this.rust[i];
        if (!img.dataset.srcset) return;
        img.addEventListener('load', () => this.vraagTeken(), { once: true });
        img.srcset = img.dataset.srcset;
        delete img.dataset.srcset;
      }

      async laadRest() {
        const spaar = navigator.connection?.saveData || /(^|-)[23]g$/.test(navigator.connection?.effectiveType || '');
        this.rust.forEach((_, i) => this.laadRust(i));
        if (this.stil || spaar || !window.createImageBitmap) return;
        await new Promise((ok) => (window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 1500 }) : setTimeout(ok, 300)));

        // Eerst de kwartslagen naast de openingsgeur. Op een breed scherm daarna de rest; op een telefoon pas als
        // iemand verder draait, dat scheelt data.
        await this.laadKwarten([0, 3]);
        if (this.weg) return;
        this.pakUit();
        this.start();
        if (this.hasAttribute('data-vanzelf')) this.vanzelf = setTimeout(() => this.draaiVanzelf(), 2500);
        if (!this.breed.matches) return;
        this.laadWind();
        this.laadKwarten([1, 2]);
      }

      // Kwart k loopt van geur k naar geur k + 1.
      async laadKwarten(kwarten) {
        this.gevraagd = this.gevraagd || new Set();
        const rij = kwarten
          .filter((k) => !this.gevraagd.has(k) && this.gevraagd.add(k))
          .flatMap((k) => Array.from({ length: PER_GEUR - 1 }, (_, n) => k * PER_GEUR + n + 1));
        const haal = async () => {
          while (rij.length && !this.weg) {
            const n = rij.shift();
            try {
              const antwoord = await fetch(this.pad('draai', `f${String(n).padStart(3, '0')}`));
              if (antwoord.ok) this.bestanden[n] = await antwoord.blob();
            } catch {
              return; // geen netwerk: dan blijft het bij de fade
            }
          }
        };
        await Promise.all(Array.from({ length: 6 }, haal));
      }

      laadWind() {
        for (let i = 0; i < 4; i++) {
          this.wind[i] = [0, 1, 2, 3].map((n) => {
            const img = new Image();
            img.decoding = 'async';
            img.src = this.pad('wind', `w${i}${n}`);
            img.onload = () => this.start();
            return img;
          });
        }
        this.pauzeknop.hidden = false;
      }

      draaiVanzelf() {
        if (this.aangeraakt || this.weg) return;
        if (performance.now() - (this.bewogen ?? -Infinity) < 2000 || !this.zichtbaar || this.contains(document.activeElement) || !this.kanDraaien(0, PER_GEUR)) {
          this.vanzelf = setTimeout(() => this.draaiVanzelf(), 1500);
          return;
        }
        this.aangeraakt = true;
        this.kies(1, false);
      }

      // zijn alle stappen op deze weg binnen?
      kanDraaien(van = this.pos - PER_GEUR, doel = this.pos + PER_GEUR) {
        if (this.stil) return false;
        for (let n = Math.ceil(Math.min(van, doel)); n <= Math.max(van, doel); n++) {
          const k = rest(n, RONDE);
          if (k % PER_GEUR && !this.bestanden[k]) return false;
        }
        return true;
      }

      // Pak de stappen uit die eraan komen en ruim de rest op.
      pakUit() {
        const p = Math.round(this.pos);
        const kant = this.draai ? Math.sign(this.draai.doel - this.draai.van) : 0;
        const [min, max] = kant > 0 ? [-2, 14] : kant < 0 ? [-14, 2] : [-8, 8];
        const nodig = new Set();
        for (let d = 0; d <= 14; d++) for (const n of d ? [d, -d] : [0]) if (n >= min && n <= max) nodig.add(rest(p + n, RONDE));
        this.uitgepakt.forEach((b, n) => {
          if (nodig.has(n) || !b) return;
          b.close();
          this.uitgepakt.delete(n);
        });
        nodig.forEach((n) => {
          if (!this.bestanden[n] || this.uitgepakt.has(n)) return;
          this.uitgepakt.set(n, null); // onderweg
          createImageBitmap(this.bestanden[n]).then(
            (b) => (this.weg ? b.close() : this.uitgepakt.set(n, b)),
            () => this.uitgepakt.delete(n)
          );
        });
      }

      /* ---------- Tekenen ---------- */
      maat() {
        const k = Math.min(2, window.devicePixelRatio || 1);
        const b = Math.round(this.vlak.offsetWidth * k);
        const h = Math.round(this.vlak.offsetHeight * k);
        if (!b || !h) return;
        if (this.canvas.width !== b || this.canvas.height !== h) {
          this.canvas.width = b;
          this.canvas.height = h;
          this.oud = null;
        }
        // zelfde uitsnede als object-fit: cover en object-position van de <img>
        const schaal = Math.max(b / VERHOUDING / h, 1) * h;
        const [px, py] = this.breed.matches ? [1, 0.75] : [0.964, 1];
        this.kader = { b: schaal * VERHOUDING, h: schaal };
        this.kader.x = (b - this.kader.b) * px;
        this.kader.y = (h - this.kader.h) * py;
        this.zetFlessen();
        this.teken();
      }

      zetFlessen() {
        const { kader: k, canvas } = this;
        if (!k) return;
        this.flessen.forEach((el, plek) => {
          const [x, y, b, h] = PLEK[plek];
          const { naam, link } = this.knoppen[(this.nu + plek) % 4].dataset;
          el.style.left = `${((k.x + x * k.b) / canvas.width) * 100}%`;
          el.style.top = `${((k.y + y * k.h) / canvas.height) * 100}%`;
          el.style.width = `${((b * k.b) / canvas.width) * 100}%`;
          el.style.height = `${((h * k.h) / canvas.height) * 100}%`;
          el.firstChild.textContent = naam;
          if (!plek) el.href = link;
        });
      }

      plak(beeld, alfa = 1, deel = { x: 0, y: 0, b: 1, h: 1 }) {
        const { kader: k, doek } = this;
        doek.globalAlpha = alfa;
        doek.drawImage(beeld, k.x + deel.x * k.b, k.y + deel.y * k.h, deel.b * k.b, deel.h * k.h);
        doek.globalAlpha = 1;
      }

      // Bewaar het beeld met de wiegende takken, zodat die bij het wegdraaien niet verspringen.
      onthoud() {
        this.oud = null;
        if (this.uitslag < 0.05 || !this.kader) return;
        const kopie = document.createElement('canvas');
        kopie.width = this.canvas.width;
        kopie.height = this.canvas.height;
        kopie.getContext('2d').drawImage(this.canvas, 0, 0);
        this.oud = { kopie, start: performance.now() };
        this.uitslag = 0;
      }

      teken() {
        const { rust, doek, draai } = this;
        if (!this.kader || !klaar(rust[0])) return;
        doek.imageSmoothingQuality = 'high';
        const p = rest(this.pos, RONDE);
        const stap = rest(Math.round(p), RONDE);

        if (draai?.fade) {
          const van = rest(Math.round(draai.van / PER_GEUR), 4);
          const doel = rest(Math.round(draai.doel / PER_GEUR), 4);
          if (klaar(rust[van])) this.plak(rust[van]);
          if (klaar(rust[doel])) this.plak(rust[doel], (this.pos - draai.van) / (draai.doel - draai.van));
        } else if (stap % PER_GEUR === 0) {
          const i = stap / PER_GEUR;
          if (!klaar(rust[i])) return;
          this.plak(rust[i]);
          if (!draai && !this.sleep?.bezig) this.tekenWind(i);
        } else {
          const beeld = this.uitgepakt.get(stap);
          const i = Math.floor(p / PER_GEUR);
          const volgende = rust[(i + 1) % 4];
          if (!beeld || !klaar(rust[i]) || !klaar(volgende)) return; // vorige stap blijft staan
          this.plak(rust[i]);
          this.plak(volgende, p / PER_GEUR - i);
          this.plak(beeld, 1, DEEL);
        }

        if (this.oud) {
          const a = 1 - (performance.now() - this.oud.start) / 350;
          if (a <= 0) this.oud = null;
          else {
            const { x, y, b, h } = this.kader;
            doek.save();
            doek.beginPath();
            doek.rect(x, y, b * 0.5, h);
            doek.rect(x, y, b, h * 0.18);
            doek.clip();
            doek.globalAlpha = a;
            doek.drawImage(this.oud.kopie, 0, 0);
            doek.restore();
          }
        }
        this.canvas.classList.add('is-klaar');
      }

      tekenWind(i) {
        const w = this.wind[i];
        if (!w || !this.uitslag || !w.every(klaar)) return;
        // vijf standen van -1 tot 1; de middelste is het rustbeeld zelf
        const q = Math.sin(this.golf / 2100) * this.uitslag;
        const standen = [-1, -0.5, 0, 0.5, 1];
        const beelden = [w[0], w[1], null, w[2], w[3]];
        const n = Math.min(3, Math.floor((q + 1) * 2));
        const d = zacht((q - standen[n]) * 2);
        // beide beelden zijn doorzichtig waar niets beweegt, dus de flessen blijven scherp
        if (beelden[n]) this.plak(beelden[n], beelden[n + 1] ? 1 : 1 - d, TAK);
        if (beelden[n + 1]) this.plak(beelden[n + 1], d, TAK);
      }

      vraagTeken() {
        if (!this.beeld) this.teken();
      }

      start() {
        if (this.beeld || this.weg) return;
        this.laatst = performance.now();
        this.beeld = requestAnimationFrame((t) => this.lus(t));
      }

      lus(tijd) {
        this.beeld = null;
        const dt = Math.min(50, tijd - this.laatst);
        const { draai } = this;
        const actief = draai || this.sleep?.bezig || this.oud;
        const wiegen = !this.stil && this.breed.matches && this.wind.length > 0;

        if (draai && !this.sleep?.bezig) {
          const u = Math.max(0, Math.min(1, (tijd - draai.start) / draai.duur));
          this.pos = u === 1 ? draai.doel : draai.van + (draai.doel - draai.van) * (draai.fade ? u : zacht(u));
          if (u === 1) {
            this.pos = rest(this.pos, RONDE);
            this.draai = null;
            this.golf = 0;
            this.vlak.classList.remove('is-draaiend');
            if (this.gevraagd) this.laadKwarten([this.nu, rest(this.nu - 1, 4)]);
          }
        } else if (wiegen && !this.sleep?.bezig) {
          this.golf = (this.golf || 0) + dt;
          this.uitslag = Math.max(0, Math.min(1, this.uitslag + (this.gepauzeerd ? -dt / 700 : dt / 1400)));
        }

        // wiegen hoeft maar 30 keer per seconde
        if (actief || tijd - (this.getekend || 0) > 30) {
          this.getekend = tijd;
          this.teken();
          if (this.bestanden.length) this.pakUit();
        }
        const verder = this.draai || this.sleep?.bezig || this.oud || (wiegen && (!this.gepauzeerd || this.uitslag > 0));
        this.laatst = tijd;
        if (verder && this.zichtbaar) this.beeld = requestAnimationFrame((t) => this.lus(t));
      }
    }
  );
}
