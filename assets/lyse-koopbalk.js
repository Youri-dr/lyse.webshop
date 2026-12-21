// lyse studio: koopbalk onderin het scherm.
// Verschijnt als de gewone koopknop boven het scherm is verdwenen, en klikt die knop aan.
if (!customElements.get('lyse-koopbalk')) {
  customElements.define(
    'lyse-koopbalk',
    class LyseKoopbalk extends HTMLElement {
      connectedCallback() {
        this.hoofdknop = document.getElementById(this.dataset.knop);
        if (!this.hoofdknop || !('IntersectionObserver' in window)) return;

        this.knop = this.querySelector('.lyse-koopbalk__knop');
        this.prijs = this.querySelector('[data-koopbalk-prijs]');

        this.knop.addEventListener('click', () => {
          if (this.hoofdknop.disabled) {
            this.hoofdknop.scrollIntoView({ block: 'center' });
            return;
          }
          this.hoofdknop.click();
        });

        this.observer = new IntersectionObserver(([entry]) => {
          const voorbij = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          if (voorbij) this.bijwerken();
          this.hidden = !voorbij;
          document.body.classList.toggle('lyse-koopbalk-open', voorbij);
        });
        this.observer.observe(this.hoofdknop);
      }

      disconnectedCallback() {
        if (this.observer) this.observer.disconnect();
        document.body.classList.remove('lyse-koopbalk-open');
      }

      // Neem de actuele prijs en beschikbaarheid over van de koopknop en het prijsblok.
      bijwerken() {
        const prijsBlok = document.getElementById(this.dataset.prijs);
        const korting = prijsBlok && prijsBlok.querySelector('.price--on-sale');
        const prijs =
          prijsBlok &&
          prijsBlok.querySelector(korting ? '.price__sale .price-item--sale' : '.price__regular .price-item--regular');
        if (prijs && this.prijs) this.prijs.textContent = prijs.textContent.trim();
        const tekst = this.hoofdknop.querySelector('span');
        if (tekst) this.knop.textContent = tekst.textContent.trim();
        this.knop.toggleAttribute('aria-disabled', this.hoofdknop.disabled);
      }
    }
  );
}
