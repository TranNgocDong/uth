import { Fragment } from "react";
// Keep Vietnamese phrases together when the line is wide enough.
// The accessible name is one continuous title, regardless of the animation.
export default function StoryTitle({ as: Tag = "h2", lines }) {
  let order = 0;
  return (
    <Tag className="story-title" aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span className="story-line" key={line} aria-hidden="true">
          {i > 0 && " "}
          {line.split(" ").map((word, j) => (
            <Fragment key={j}>
              {j > 0 && " "}
              <span className="story-mask">
                <span className="story-word" style={{ "--order": order++ }}>
                  {word}
                </span>
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
