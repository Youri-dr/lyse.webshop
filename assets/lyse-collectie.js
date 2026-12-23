// lyse studio: filterknoppen per geurfamilie op de collectiepagina.
if (!customElements.get('lyse-collectie')) {
  customElements.define(
    'lyse-collectie',
    class LyseCollectie extends HTMLElement {
      connectedCallback() {
        this.balk = this.querySelector('.lyse-collectie__filters');
        if (!this.balk) return;
        this.knoppen = [...this.balk.querySelectorAll('button')];
        // 'Alles' plus één familie filtert niets
        if (this.knoppen.length < 3) return;
        this.kaarten = [...this.querySelectorAll('[data-familie]')];
        this.balk.hidden = false;
        this.balk.addEventListener('click', (event) => {
          const knop = event.target.closest('button');
          if (knop) this.filter(knop.dataset.filter);
        });
      }

      filter(familie) {
        this.knoppen.forEach((knop) => knop.setAttribute('aria-pressed', String(knop.dataset.filter === familie)));
        let aantal = 0;
        this.kaarten.forEach((kaart) => {
          kaart.hidden = familie !== '' && kaart.dataset.familie !== familie;
          if (!kaart.hidden) aantal += 1;
        });
        this.querySelector('[data-status]').textContent = aantal === 1 ? '1 geur' : `${aantal} geuren`;
      }
    }
  );
}
