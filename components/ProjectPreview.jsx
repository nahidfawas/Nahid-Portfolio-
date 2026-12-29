// Decorative, original interface mockup used as a screenshot placeholder.
export default function ProjectPreview({ project, detail = false }) {
  return <div className={`project-preview ${detail ? 'preview-detail' : ''}`} style={{ '--preview-color': project.color }} aria-hidden="true">
    <div className="mock-window"><div className="mock-bar"><i/><i/><i/><span>workspace</span></div>
      <div className="mock-body"><div className="mock-side"><b/><b/><b/><b/></div>
        <div className="mock-content"><strong>{detail ? 'Activity detail' : project.name}</strong><div className="mock-stat"><small>{project.metric}</small><b>{project.value}</b></div>
          <div className="mock-chart">{[35,55,43,70,59,82,66,91,77,100].map((height, i) => <i key={i} style={{height: `${height}%`}}/>)}</div>
        </div>
      </div>
    </div>
  </div>;
}
