// lyse studio: geurquiz.
// Eén vraag tegelijk. Na de laatste vraag krijgt elk product punten voor elke gekozen tag
// (eerdere vragen wegen zwaarder) en tonen we één beste match en één alternatief.
// Tussen de laatste vraag en de uitslag vult een fles zich met de gekozen antwoorden. In die tijd laden de foto's.
if (!customElements.get('lyse-geurquiz')) {
  customElements.define(
    'lyse-geurquiz',
    class LyseGeurquiz extends HTMLElement {
      connectedCallback() {
        this.vragen = Array.from(this.querySelectorAll('.lyse-quiz__vraag'));
        this.uitslag = this.querySelector('.lyse-quiz__uitslag');
        this.producten = Array.from(this.querySelectorAll('.lyse-quiz__product'));
        this.lijst = this.querySelector('.lyse-quiz__producten');
        this.laden = this.querySelector('.lyse-quiz__laden');
        this.proefset = this.querySelector('.lyse-quiz__proefset');
        this.keuzes = [];

        this.vragen.forEach((vraag, index) => {
          vraag.querySelectorAll('.lyse-quiz__antwoord').forEach((knop) =>
            knop.addEventListener('click', () => this.kies(index, knop))
          );
          const terug = vraag.querySelector('.lyse-quiz__terug');
          if (terug) terug.addEventListener('click', () => this.toon(index - 1));
        });

        const opnieuw = this.querySelector('.lyse-quiz__opnieuw');
        if (opnieuw) opnieuw.addEventListener('click', () => this.opnieuw());
      }

      kies(index, knop) {
        const vraag = this.vragen[index];
        vraag.querySelectorAll('.lyse-quiz__antwoord').forEach((k) => k.setAttribute('aria-pressed', 'false'));
        knop.setAttribute('aria-pressed', 'true');
        const label = knop.querySelector('.lyse-quiz__antwoord-label').textContent.trim();
        this.keuzes[index] = { tag: knop.dataset.tag, label, gewicht: parseInt(vraag.dataset.gewicht, 10) || 1 };

        if (index + 1 < this.vragen.length) {
          this.toon(index + 1);
        } else {
          this.bereken();
          this.toonLaden();
        }
      }

      toon(index) {
        this.stand('vraag');
        this.vragen.forEach((vraag, i) => (vraag.hidden = i !== index));
        const eerste = this.vragen[index] && this.vragen[index].querySelector('.lyse-quiz__antwoord');
        if (eerste) eerste.focus({ preventScroll: true });
      }

      // De titel hoort bij de vragen; bij het laden en de uitslag is hij weg.
      stand(naam) {
        clearTimeout(this.wacht);
        this.classList.toggle('is-laden', naam === 'laden');
        this.classList.toggle('is-uitslag', naam === 'uitslag');
        this.laden.hidden = naam !== 'laden';
        this.uitslag.hidden = naam !== 'uitslag';
        if (naam !== 'vraag') this.vragen.forEach((vraag) => (vraag.hidden = true));
      }

      bereken() {
        const gekozen = this.keuzes.filter((k) => k && k.tag);
        const scores = this.producten.map((product, volgorde) => {
          const tags = product.dataset.tags || '';
          const raak = gekozen.filter((k) => tags.includes(`|${k.tag}|`));
          return { product, raak, score: raak.reduce((som, k) => som + k.gewicht, 0), volgorde };
        });
        scores.sort((a, b) => b.score - a.score || a.volgorde - b.volgorde);
        this.beste = scores[0];
        const passend = this.beste?.score > 0;

        this.producten.forEach((p) => (p.hidden = true));
        this.querySelectorAll('.lyse-quiz__waarom').forEach((p) => p.remove());
        scores.slice(0, 2).forEach((s, plek) => {
          const beste = plek === 0;
          s.product.hidden = false;
          s.product.classList.toggle('lyse-quiz__product--beste', beste);
          const rang = s.product.querySelector('.lyse-kaart__rang');
          if (rang) rang.textContent = beste ? (passend ? 'Beste match' : 'Goed begin') : 'Alternatief';
          const knop = s.product.querySelector('.lyse-kaart__knop');
          if (knop) knop.classList.toggle('button--secondary', !beste);
          this.lijst.insertBefore(s.product, this.proefset);
          if (beste) this.zetWaarom(s);
        });
        this.lijst.querySelectorAll('li:not([hidden]) img').forEach((img) => (img.loading = 'eager'));
      }

      // Alleen antwoorden die echt bij deze geur horen.
      zetWaarom({ product, raak }) {
        const naam = product.querySelector('.lyse-kaart__naam');
        if (!naam) return;
        const zin = document.createElement('p');
        zin.className = 'lyse-quiz__waarom';
        zin.textContent = raak.length
          ? `Past bij jouw ${raak.length > 1 ? 'keuzes' : 'keuze'}: ${raak.map((k) => k.label.toLowerCase()).join(', ')}.`
          : 'Geen geur past precies. Dit is een goed begin.';
        (product.querySelector('.lyse-kaart__sfeer') || naam).after(zin);
      }

      toonLaden() {
        if (this.rustig()) {
          this.toonUitslag();
          return;
        }
        const antwoorden = this.keuzes.filter(Boolean);
        const n = antwoorden.length;
        const hoogte = 108 / n; // de vulling loopt van y = 190 tot y = 82
        const svg = (html) => new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${html}</svg>`, 'image/svg+xml').documentElement.childNodes;

        // bovenste laag eerst, zodat elke nieuwe laag achter de vorige omhoogkomt
        const lagen = antwoorden.map((_, i) => {
          const top = 190 - hoogte * (i + 1);
          return `<g class="lyse-quiz__laag" style="--i:${i};--h:${hoogte + 8}px"><path d="M-60 ${top}q15 -5 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V200H-60Z"/></g>`;
        });
        this.querySelector('.lyse-quiz__lagen').replaceChildren(...svg(lagen.reverse().join('')));
        this.querySelector('.lyse-quiz__druppels').replaceChildren(
          ...svg(antwoorden.map((_, i) => `<path class="lyse-quiz__druppel" style="--i:${i};--val:${190 - hoogte * i}px" d="M60 -14c4 6 6 8.5 6 11.500a6 6 0 0 1-12 0c0-3 2-5.5 6-11.500z"/>`).join(''))
        );
        this.querySelector('.lyse-quiz__mix').replaceChildren(
          ...antwoorden.map(({ label }, i) => {
            const li = document.createElement('li');
            li.style.setProperty('--i', i);
            li.textContent = label;
            return li;
          })
        );

        // kleur van de gevonden geur, gelijk aan de wand in de opening van de homepage
        const kleuren = { ochtend: '#A9C8E6', tuin: '#F0AEBB', bos: '#AFC79B', haard: '#EFB47E' };
        const familie = (this.beste?.product.dataset.tags || '').match(/\|familie:([^|]+)\|/)?.[1];
        this.laden.style.setProperty('--geur', kleuren[familie] || '#8C7BC4');
        this.laden.classList.remove('is-klaar');

        const status = this.querySelector('.lyse-quiz__status');
        this.stand('laden');
        status.textContent = status.dataset.begin;
        this.laden.focus({ preventScroll: true });
        this.laden.scrollIntoView({ block: 'center', behavior: 'smooth' });

        const gevuld = 300 + n * 700;
        this.wacht = setTimeout(() => {
          this.laden.classList.add('is-klaar');
          status.textContent = status.dataset.eind;
          this.wacht = setTimeout(() => this.toonUitslag(), 1100);
        }, gevuld);
      }

      toonUitslag() {
        this.stand('uitslag');
        this.uitslag.focus({ preventScroll: true });
        const smal = window.matchMedia('(max-width: 989px)').matches;
        this.uitslag.scrollIntoView({ block: smal ? 'start' : 'nearest', behavior: this.rustig() ? 'auto' : 'smooth' });
      }

      rustig() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      }

      disconnectedCallback() {
        clearTimeout(this.wacht);
      }

      opnieuw() {
        this.keuzes = [];
        this.querySelectorAll('.lyse-quiz__antwoord').forEach((k) => k.setAttribute('aria-pressed', 'false'));
        this.toon(0);
      }
    }
  );
}
