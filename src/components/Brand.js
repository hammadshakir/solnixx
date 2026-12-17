import Link from 'next/link';

export default function Brand({ light = false }) {
  const tone = light ? 'light' : 'navy';
  return (
    <Link className="brand" href="/" aria-label="Solnixx Solutions, home">
      <img src={`/images/mark-${tone}.webp`} width="160" height="133" alt="" />
      <img className="word" src={`/images/wordmark-${tone}.webp`} width="360" height="64" alt="Solnixx" />
    </Link>
  );
}
