// lyse studio: geurquiz.
// Eén vraag tegelijk. Na de laatste vraag krijgt elk product punten voor elke gekozen tag
// (eerdere vragen wegen zwaarder) en tonen we één beste match en één alternatief.
if (!customElements.get('lyse-geurquiz')) {
  customElements.define(
    'lyse-geurquiz',
    class LyseGeurquiz extends HTMLElement {
      connectedCallback() {
        this.vragen = Array.from(this.querySelectorAll('.lyse-quiz__vraag'));
        this.uitslag = this.querySelector('.lyse-quiz__uitslag');
        this.producten = Array.from(this.querySelectorAll('.lyse-quiz__product'));
        this.lijst = this.querySelector('.lyse-quiz__producten');
        this.geen = this.querySelector('.lyse-quiz__geen');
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
        this.keuzes[index] = { tag: knop.dataset.tag, gewicht: parseInt(vraag.dataset.gewicht, 10) || 1 };

        if (index + 1 < this.vragen.length) {
          this.toon(index + 1);
        } else {
          this.toonUitslag();
        }
      }

      toon(index) {
        this.uitslag.hidden = true;
        this.vragen.forEach((vraag, i) => (vraag.hidden = i !== index));
        const eerste = this.vragen[index] && this.vragen[index].querySelector('.lyse-quiz__antwoord');
        if (eerste) eerste.focus({ preventScroll: true });
      }

      toonUitslag() {
        const gekozen = this.keuzes.filter((k) => k && k.tag);
        const scores = this.producten.map((product, volgorde) => {
          const tags = product.dataset.tags || '';
          const score = gekozen.reduce((som, k) => (tags.includes(`|${k.tag}|`) ? som + k.gewicht : som), 0);
          return { product, score, volgorde };
        });
        scores.sort((a, b) => b.score - a.score || a.volgorde - b.volgorde);

        const passend = scores.some((s) => s.score > 0);
        if (this.geen) this.geen.hidden = passend;

        this.producten.forEach((p) => (p.hidden = true));
        scores.slice(0, 2).forEach((s, plek) => {
          const beste = plek === 0;
          s.product.hidden = false;
          s.product.classList.toggle('lyse-quiz__product--beste', beste);
          const rang = s.product.querySelector('.lyse-kaart__rang');
          if (rang) rang.textContent = beste ? (passend ? 'Beste match' : 'Goed begin') : 'Alternatief';
          const knop = s.product.querySelector('.lyse-kaart__knop');
          if (knop) knop.classList.toggle('button--secondary', !beste);
          this.lijst.insertBefore(s.product, this.proefset);
        });

        this.vragen.forEach((vraag) => (vraag.hidden = true));
        this.uitslag.hidden = false;
        this.uitslag.focus({ preventScroll: true });
        const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.uitslag.scrollIntoView({ block: 'nearest', behavior: rustig ? 'auto' : 'smooth' });
      }

      opnieuw() {
        this.keuzes = [];
        this.querySelectorAll('.lyse-quiz__antwoord').forEach((k) => k.setAttribute('aria-pressed', 'false'));
        this.toon(0);
      }
    }
  );
}
