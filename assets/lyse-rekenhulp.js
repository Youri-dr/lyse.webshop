// lyse studio: rekenhulp. Inhoud fles / (ml per was x wassen per week) = aantal weken.
if (!customElements.get('lyse-rekenhulp')) {
  customElements.define(
    'lyse-rekenhulp',
    class LyseRekenhulp extends HTMLElement {
      connectedCallback() {
        this.fles = parseFloat(this.dataset.fles) || 250;
        this.schuif = this.querySelector('input[type="range"]');
        this.wassen = this.querySelector('[data-wassen]');
        this.weken = this.querySelector('[data-weken]');
        this.woord = this.querySelector('[data-weken-woord]');
        this.addEventListener('input', () => this.reken());
        this.addEventListener('change', () => this.reken());
        this.reken();
      }

      reken() {
        const wassen = parseInt(this.schuif.value, 10) || 1;
        const gekozen = this.querySelector('input[type="radio"]:checked');
        const ml = gekozen ? parseFloat(gekozen.value) : 15;
        const weken = Math.max(1, Math.floor(this.fles / (ml * wassen)));
        this.wassen.textContent = wassen;
        this.weken.textContent = weken;
        this.woord.textContent = weken === 1 ? 'week' : 'weken';
      }
    }
  );
}
