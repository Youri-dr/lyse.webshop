// lyse studio: wisselt tussen eenmalig en abonnement op de productpagina.
// Bij 'eenmalig' wordt het selling_plan-veld uitgeschakeld, zodat het niet meegaat in het formulier.
if (!customElements.get('lyse-aankoopkeuze')) {
  customElements.define(
    'lyse-aankoopkeuze',
    class LyseAankoopkeuze extends HTMLElement {
      connectedCallback() {
        this.plannen = this.querySelector('.lyse-aankoop__plannen');
        this.select = this.querySelector('select[name="selling_plan"]');
        this.querySelectorAll('input[type="radio"]').forEach((radio) =>
          radio.addEventListener('change', () => this.update())
        );
        this.update();
      }

      update() {
        const gekozen = this.querySelector('input[type="radio"]:checked');
        const abonnement = gekozen && gekozen.value === 'abonnement';
        if (this.plannen) this.plannen.hidden = !abonnement;
        if (this.select) this.select.disabled = !abonnement;
      }
    }
  );
}
