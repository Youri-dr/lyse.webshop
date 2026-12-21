// lyse studio: slaat de keuze voor het gratis proefflesje op als winkelmand-attribuut.
if (!customElements.get('lyse-proefflesje')) {
  customElements.define(
    'lyse-proefflesje',
    class LyseProefflesje extends HTMLElement {
      connectedCallback() {
        const select = this.querySelector('select');
        if (!select) return;
        select.addEventListener('change', () => {
          fetch(`${window.Shopify?.routes?.root || '/'}cart/update.js`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ attributes: { Proefflesje: select.value } }),
          }).catch(() => {});
        });
      }
    }
  );
}
