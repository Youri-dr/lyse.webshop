// lyse studio: winkelmand. Keuze proefflesje opslaan en aanvullingen met één klik toevoegen.
(function () {
  const root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
  const post = (url, body) =>
    fetch(root + url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });

  /* Ververs de uitschuifbare winkelmand (Dawn) of, op de winkelmandpagina, de hele pagina */
  const verversen = () => {
    const drawer = document.querySelector('cart-drawer');
    if (drawer && !document.getElementById('main-cart-items') && typeof drawer.renderContents === 'function') {
      return fetch(`${window.location.pathname}?sections=cart-drawer,cart-icon-bubble`)
        .then((r) => r.json())
        .then((sections) => drawer.renderContents({ sections }));
    }
    window.location.reload();
  };

  if (!customElements.get('lyse-proefflesje')) {
    customElements.define(
      'lyse-proefflesje',
      class extends HTMLElement {
        connectedCallback() {
          this.addEventListener('change', (e) => {
            if (e.target.type !== 'radio') return;
            /* Niet doorgeven aan <cart-items>: Dawn ziet elke 'change' als een aantal-wijziging
               en toont dan 'alleen toevoegen in stappen van'. */
            e.stopPropagation();
            /* Laat de keuze meteen zien bij het totaal */
            const keuze = e.target.value === 'Verras me' ? 'verrassing' : e.target.value;
            document.querySelectorAll('[data-lyse-proefkeuze]').forEach((el) => {
              el.textContent = keuze;
            });
            post('cart/update.js', { attributes: { Proefflesje: e.target.value } }).catch(() => {});
          });
        }
      }
    );
  }

  if (!customElements.get('lyse-winkelmand-actie')) {
    customElements.define(
      'lyse-winkelmand-actie',
      class extends HTMLElement {
        connectedCallback() {
          const knop = this.querySelector('button');
          if (!knop) return;
          knop.addEventListener('click', () => {
            const { verwijder, toevoegen, aantal } = knop.dataset;
            knop.disabled = true;
            knop.setAttribute('aria-busy', 'true');
            /* Eerst toevoegen, dan pas de oude maat weghalen: gaat het toevoegen mis, dan blijft de fles in de mand */
            post('cart/add.js', { items: [{ id: Number(toevoegen), quantity: Number(aantal) || 1 }] })
              .then(() => (verwijder ? post('cart/change.js', { id: verwijder, quantity: 0 }) : null))
              .then(verversen)
              .catch(() => {
                knop.disabled = false;
                knop.removeAttribute('aria-busy');
                window.location.reload();
              });
          });
        }
      }
    );
  }
})();
