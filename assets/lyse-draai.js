// lyse studio: draaiende fles op een productkaart en op de eerste productfoto.
// Bij hoveren (muis) of toetsenbordfocus draait de fles één keer rond. Daarna staat het stilstaande beeld er weer.
// Op aanraakschermen draait alleen de eerste productfoto (data-vanzelf): één keer, zodra hij in beeld is.
// Productkaarten staan daar stil. Bij 'minder beweging' gebeurt er niets en wordt de video niet geladen.
if (!customElements.get('lyse-draai')) {
  customElements.define(
    'lyse-draai',
    class LyseDraai extends HTMLElement {
      connectedCallback() {
        this.video = this.querySelector('video');
        if (!this.video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        this.kaart = this.closest('.lyse-kaart, .card-wrapper, .product-media-container') || this;
        this.video.muted = true;

        this.start = (event) => {
          if (event.type === 'pointerenter' && event.pointerType !== 'mouse') return;
          if (event.type === 'focusin' && !event.target.matches(':focus-visible')) return;
          if (this.bezig) return;
          this.bezig = true;
          this.video.currentTime = 0;
          this.video.play().catch(() => this.stop());
        };
        this.stop = () => {
          this.bezig = false;
          this.classList.remove('is-draaiend');
        };

        this.kaart.addEventListener('pointerenter', this.start);
        this.kaart.addEventListener('focusin', this.start);
        this.video.addEventListener('playing', () => this.classList.add('is-draaiend'));
        // 'pause' komt ook vóór 'ended', en als het thema alle video's stilzet
        this.video.addEventListener('pause', this.stop);
        this.video.addEventListener('error', this.stop);

        if (this.hasAttribute('data-vanzelf') && window.matchMedia('(hover: none)').matches) {
          this.kijker = new IntersectionObserver(
            (items) => {
              if (!items.some((item) => item.isIntersecting)) return;
              this.kijker.disconnect();
              this.wacht = setTimeout(() => this.start({ type: 'vanzelf' }), 600);
            },
            { threshold: 0.6 }
          );
          this.kijker.observe(this);
        }
      }

      disconnectedCallback() {
        this.kijker?.disconnect();
        clearTimeout(this.wacht);
        if (!this.kaart || !this.start) return;
        this.kaart.removeEventListener('pointerenter', this.start);
        this.kaart.removeEventListener('focusin', this.start);
      }
    }
  );
}
