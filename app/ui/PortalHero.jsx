import Model from "./Model";

export default function PortalHero({
  title,
  lead,
  model,
  eyebrow,
  children,
  compact = false,
  photo,
  alt,
}) {
  const length = title.length;
  return (
    <section
      className={"portal-hero" + (compact ? " portal-compact" : "")}
      data-art={model}
    >
      <div className="portal-intro">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1
          className={
            length > 60 ? "portal-long" : length > 33 ? "portal-middle" : ""
          }
        >
          {title}
        </h1>
        {lead && <p>{lead}</p>}
        {children && <div className="portal-actions">{children}</div>}
      </div>
      {photo ? (
        <figure className="portal-visual portal-photo">
          <img src={photo} alt={alt || ""} fetchPriority="high" />
        </figure>
      ) : (
        <Model key={model} id={model} />
      )}
    </section>
  );
}
