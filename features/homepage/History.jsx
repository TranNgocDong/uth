import StoryTitle from "./StoryTitle";
import { ArrowRight } from "lucide-react";

import { MILESTONES } from "./storyContent";

export function History({ mobile = false }) {
  return (
    <article
      className="history"
      id={mobile ? "m-topic-03" : "topic-03"}
      aria-label="Lịch sử hình thành UTH"
    >
      <div className="story-photo history-stage">
        <div className="history-watermark" aria-hidden="true">
          {MILESTONES[0].year}
        </div>
        <div className="history-wheel">
          {MILESTONES.map(({ year, image, caption }) => (
            <button
              type="button"
              key={year}
              tabIndex={-1}
              className="history-print"
              aria-label={"Xem mốc " + year}
            >
              <img
                src={image}
                alt={caption}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <span>{caption}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="story-copy history-story">
        <h2 className="sr-only">Lịch sử hình thành UTH</h2>
        <div className="history-years" role="group" aria-label="Chọn năm">
          {MILESTONES.map(({ year }, i) => (
            <button key={year} type="button" aria-pressed={i === 0}>
              {year}
            </button>
          ))}
        </div>
        <div className="history-events" aria-live="polite" aria-atomic="true">
          {MILESTONES.map(({ year, title, text, image, caption }) => (
            <div className="history-event" key={year}>
              <figure>
                <img src={image} alt={caption} loading="lazy" />
                <figcaption>{caption}</figcaption>
              </figure>
              <div>
                <time>{year}</time>
                <StoryTitle as="h3" lines={[title]} />
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
        <a className="history-more" href="/lich-su">
          Xem lịch sử trường <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
