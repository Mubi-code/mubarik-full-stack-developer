export default function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading reveal">
      <div>
        <p className="eyebrow"><span className="eyebrow-mark" />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}
