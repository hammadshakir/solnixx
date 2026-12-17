const areas = [
  ['Software development', 'Custom systems built around your requirements.'],
  ['Web development', 'Websites and web applications for every screen.'],
  ['Modern technology solutions', 'Databases, automation and tools that fit together.'],
  ['Practical IT training', 'Five courses, taught through hands-on projects.'],
];

export default function WhatWeDo() {
  return (
    <dl className="does">
      {areas.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
    </dl>
  );
}
