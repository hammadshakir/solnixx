// The navy and orange curve from the Solnixx brochure.
export default function Swoosh() {
  return (
    <svg className="swoosh" viewBox="0 0 800 800" preserveAspectRatio="none" aria-hidden="true">
      <path className="o1" d="M150 0C-40 300 330 420 60 800H800V0Z" />
      <path className="o2" d="M185 0C-10 300 350 440 105 800H800V0Z" />
      <path className="n" d="M215 0C50 290 370 450 135 800H800V0Z" />
    </svg>
  );
}
