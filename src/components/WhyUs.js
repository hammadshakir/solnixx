import Icon from './Icon';

const reasons = [
  { icon: 'hammer', title: 'Practical learning', text: 'You learn each topic by using it, not only by listening to it.' },
  { icon: 'folder-kanban', title: 'Real-world projects', text: 'Exercises are modelled on the kind of work software teams do.' },
  { icon: 'briefcase', title: 'Industry-relevant skills', text: 'Courses cover skills that employers and clients ask for.' },
  { icon: 'compass', title: 'Personal guidance', text: 'Ask questions and get feedback on your own work as you go.' },
  { icon: 'award', title: 'Professional experience', text: 'Learn from people who build software for clients as well as teach it.' },
  { icon: 'layout-template', title: 'Project-based training', text: 'Finish with work you can show, along with your certificate.' },
];

export default function WhyUs() {
  return (
    <section className="section">
      <div className="wrap why">
        <h2>Why students choose to learn with a software house</h2>
        <ul>
          {reasons.map((r) => (
            <li key={r.title}>
              <Icon name={r.icon} />
              <div><h3>{r.title}</h3><p>{r.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
