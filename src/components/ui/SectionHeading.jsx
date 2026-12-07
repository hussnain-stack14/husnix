export default function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return (
    <div style={centered ? { textAlign: "center", marginInline: "auto" } : undefined}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="section-title">{title}</h2>}
      {copy && <p className="section-copy" style={centered ? { marginInline: "auto" } : undefined}>{copy}</p>}
    </div>
  );
}
