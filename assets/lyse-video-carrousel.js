// lyse studio: video-carrousel.
// Speelt een video stil af zodra hij grotendeels in beeld is, en pauzeert hem daarbuiten.
// Tik op een video om te pauzeren of verder te spelen. Bij 'minder beweging' speelt niets vanzelf.
if (!customElements.get('lyse-video-carrousel')) {
  customElements.define(
    'lyse-video-carrousel',
    class LyseVideoCarrousel extends HTMLElement {
      connectedCallback() {
        this.rij = this.querySelector('.lyse-videos__rij');
        this.videos = Array.from(this.querySelectorAll('video'));
        this.rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.gepauzeerd = new WeakSet();

        this.videos.forEach((video) => {
          video.muted = true;
          video.removeAttribute('controls');
          video.setAttribute('aria-label', 'Video, tik om te pauzeren of af te spelen');
          video.addEventListener('click', () => {
            if (video.paused) {
              this.gepauzeerd.delete(video);
              video.play().catch(() => {});
            } else {
              this.gepauzeerd.add(video);
              video.pause();
            }
          });
        });

        if (!this.rustig && 'IntersectionObserver' in window) {
          this.observer = new IntersectionObserver(
            (entries) =>
              entries.forEach((entry) => {
                const video = entry.target;
                if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
                  if (!this.gepauzeerd.has(video)) video.play().catch(() => {});
                } else {
                  video.pause();
                }
              }),
            { threshold: [0, 0.6] }
          );
          this.videos.forEach((video) => this.observer.observe(video));
        }

        this.querySelectorAll('.lyse-videos__pijl').forEach((pijl) =>
          pijl.addEventListener('click', () => {
            const item = this.rij.querySelector('.lyse-videos__item');
            const stap = item ? item.getBoundingClientRect().width + 16 : 300;
            this.rij.scrollBy({ left: stap * parseInt(pijl.dataset.richting, 10), behavior: this.rustig ? 'auto' : 'smooth' });
          })
        );
      }

      disconnectedCallback() {
        if (this.observer) this.observer.disconnect();
      }
    }
  );
}
