export function Moment() {
  return (
    <section className="moment section">
      <h2 className="section__title">Øyeblikket</h2>
      <figure className="moment__figure">
        {/* Feil 13: bildet mangler bevisst width/height/aspect-ratio -> layout shift (CLS) */}
        <img
          className="moment__photo"
          src="/images/haaland_scoring.jpeg"
          alt="Haaland setter inn 1–0 mot Brasil"
        />
        <figcaption className="moment__caption">
          Haaland setter inn 1–0 mot Brasil etter 55 minutter.
        </figcaption>
      </figure>
    </section>
  );
}
