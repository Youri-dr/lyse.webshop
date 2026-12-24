// lyse studio: geurquiz.
// Eén vraag tegelijk. Na de laatste vraag krijgt elk product punten voor elke gekozen tag
// (eerdere vragen wegen zwaarder) en tonen we één beste match en één alternatief.
// Tussen de laatste vraag en de uitslag draait een wasmachine en komen de gekozen antwoorden langs. In die tijd laden de foto's.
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
          if (beste) {
            this.zetWaarom(s);
            this.zetCadeau(s);
          }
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

      // Het gratis proefflesje, onder de prijs van de beste match. Verhuist mee bij een nieuwe uitslag.
      zetCadeau({ product }) {
        const regel = this.querySelector('.lyse-quiz__cadeau');
        const info = product.querySelector('.lyse-kaart__info');
        if (!regel || !info) return;
        info.append(regel);
        regel.hidden = false;
      }

      toonLaden() {
        if (this.rustig()) {
          this.toonUitslag();
          return;
        }
        const antwoorden = this.keuzes.filter(Boolean);
        // kleur van de gevonden geur, gelijk aan de wand in de opening van de homepage
        const kleuren = { ochtend: '#A9C8E6', tuin: '#F0AEBB', bos: '#AFC79B', haard: '#EFB47E' };
        const familie = (this.beste?.product.dataset.tags || '').match(/\|familie:([^|]+)\|/)?.[1];
        this.laden.style.setProperty('--geur', kleuren[familie] || '#8C7BC4');
        this.laden.classList.remove('is-klaar');

        const stukken = this.laden.querySelectorAll('.lyse-quiz__stuk');
        const status = this.laden.querySelector('.lyse-quiz__status');
        const voorlezen = this.laden.querySelector('[role="status"]');
        stukken.forEach((stuk) => stuk.classList.remove('is-erin'));
        status.textContent = '';
        this.stand('laden');
        voorlezen.textContent = voorlezen.dataset.tekst;
        this.laden.focus({ preventScroll: true });
        this.inBeeld();

        // om de 0,8 seconde een antwoord, daarna kleurt de trommel in de gevonden geur
        const stap = (i) => {
          if (i < antwoorden.length) {
            stukken[i]?.classList.add('is-erin');
            status.replaceChildren(Object.assign(document.createElement('span'), { textContent: antwoorden[i].label }));
            this.wacht = setTimeout(() => stap(i + 1), 800);
          } else {
            this.laden.classList.add('is-klaar');
            status.replaceChildren(Object.assign(document.createElement('span'), { textContent: 'Jouw geur is klaar' }));
            this.wacht = setTimeout(() => this.fotosKlaar().then(() => this.vervaag(this.laden, () => this.toonUitslag())), 700);
          }
        };
        this.wacht = setTimeout(() => stap(0), 200);
      }

      // Verandert de inhoud van hoogte, dan groeit of krimpt het vak rustig mee in plaats van te verspringen.
      groeiMee(wijzig) {
        const van = this.offsetHeight;
        this.groei?.cancel();
        wijzig();
        const naar = this.offsetHeight;
        if (this.rustig() || !this.animate || Math.abs(naar - van) < 2) return;
        this.classList.add('is-groeiend');
        const groei = this.animate([{ height: `${van}px` }, { height: `${naar}px` }], { duration: 600, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' });
        this.groei = groei;
        const klaar = () => {
          if (this.groei === groei) this.classList.remove('is-groeiend');
        };
        groei.finished.then(() => setTimeout(klaar, 350), klaar);
      }

      toonUitslag() {
        this.groeiMee(() => this.stand('uitslag'));
        this.uitslag.focus({ preventScroll: true });
        this.inBeeld();
      }

      // Eén scrollbeweging, en alleen als het vak niet al goed in beeld staat.
      inBeeld() {
        const { top, bottom } = this.getBoundingClientRect();
        const smal = window.matchMedia('(max-width: 989px)').matches;
        const goed = smal ? top >= 0 && top < window.innerHeight * 0.25 : top >= 0 && bottom <= window.innerHeight;
        if (goed) return;
        this.scrollIntoView({ block: smal ? 'start' : 'nearest', behavior: this.rustig() ? 'auto' : 'smooth' });
      }

      // Wacht tot de foto's van de uitslag er echt zijn, maar nooit langer dan 1,5 seconde.
      fotosKlaar() {
        const fotos = [...this.lijst.querySelectorAll('li:not([hidden]) img')].map((img) => img.decode().catch(() => {}));
        return Promise.race([Promise.all(fotos), new Promise((klaar) => setTimeout(klaar, 1500))]);
      }

      // Oude inhoud eerst zacht weg, dan pas de nieuwe.
      vervaag(deel, daarna) {
        if (this.rustig() || !deel.animate) {
          daarna();
          return;
        }
        const weg = deel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease', fill: 'forwards' });
        weg.onfinish = () => {
          daarna();
          weg.cancel();
        };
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
        this.vervaag(this.uitslag, () => this.groeiMee(() => this.toon(0)));
      }
    }
  );
}
