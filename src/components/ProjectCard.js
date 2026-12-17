import Icon from './Icon';

export default function ProjectCard({ project }) {
  if (!project) {
    return (
      <li className="project empty">
        <div className="thumb"><Icon name="image" /></div>
        <div className="project-body">
          <h2 className="h3">Project details coming soon</h2>
          <p>The description, technologies and key features will appear here.</p>
        </div>
      </li>
    );
  }
  const { name, description, image, technologies = [], features = [], demo } = project;
  return (
    <li className="project">
      {image && <img className="thumb" src={image} alt={`Screenshot of ${name}`} loading="lazy" />}
      <div className="project-body">
        <h2 className="h3">{name}</h2>
        <p>{description}</p>
        {technologies.length > 0 && <p className="tech">{technologies.join(', ')}</p>}
        {features.length > 0 && (
          <ul className="ticks">
            {features.map((f) => <li key={f}><Icon name="check" />{f}</li>)}
          </ul>
        )}
        {demo && (
          <a className="btn btn-orange" href={demo} target="_blank" rel="noopener" aria-label={`View live demo of ${name}`}>
            View live demo
          </a>
        )}
      </div>
    </li>
  );
}
