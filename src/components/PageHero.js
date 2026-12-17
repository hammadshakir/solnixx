import Swoosh from './Swoosh';

export default function PageHero({ title, children }) {
  return (
    <section className="page-hero">
      <Swoosh />
      <img className="page-hero-mark" src="/images/mark-light.webp" width="640" height="533" alt="" />
      <div className="wrap">
        <div className="page-hero-copy">
          <h1>{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}
