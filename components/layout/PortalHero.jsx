import Model from "@/components/ui/Model";
import Blueprint from "@/components/ui/Blueprint";

export default function PortalHero({
  title,
  lead,
  model,
  eyebrow,
  children,
  compact = false,
  photo,
  alt,
  visual,
}) {
  const length = typeof title === "string" ? title.length : 0;
  const type = visual ? "map" : photo ? "photo" : "technical";
  return (
    <section
      className={"portal-hero" + (compact ? " portal-compact" : "")}
      data-style={type}
      data-art={model}
    >
      {photo && (
        <figure key={photo} className="v2-photo">
          <img src={photo} alt={alt || ""} fetchPriority="high" />
        </figure>
      )}
      {model === "admission" && photo && (
        <div className="v2-watermark" aria-hidden="true">
          <Blueprint />
        </div>
      )}
      <div className="portal-intro">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1
          className={
            length > 60
              ? "portal-long"
              : length > 33
                ? "portal-middle"
                : undefined
          }
        >
          {title}
        </h1>
        {lead && <p>{lead}</p>}
        {children && <div className="portal-actions">{children}</div>}
      </div>
      {visual || (!photo && <Model id={model} />)}
    </section>
  );
}
