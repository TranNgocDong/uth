import CampusTour from "@/features/campuses/CampusTour";
import StoryTitle from "./StoryTitle";

// Keep the image and copy as siblings. The scroll scene transforms them independently.
function ChapterPhoto({ src, alt, mobile, campuses, backdrop }) {
  if (backdrop) {
    return (
      <div className="story-photo story-extra" aria-hidden="true">
        <img src={src} alt="" loading="lazy" decoding="async" />
      </div>
    );
  }
  const wrapper = mobile
    ? "story-photo contents"
    : campuses
      ? "story-photo col-span-12"
      : "story-photo col-span-12 lg:col-span-7";
  return (
    <div className={wrapper}>
      <img
        alt={alt}
        className={
          mobile
            ? "w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
            : "w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
        }
        decoding="async"
        loading="lazy"
        src={src}
      />
    </div>
  );
}

export function StoryChapter({ story, mobile = false, campuses = false }) {
  const { id, label, lines, summary, src, alt, backdrop } = mobile
    ? { ...story, ...story.mobile }
    : story;
  const copyFirst = !mobile && story.copyFirst;
  const photo = (
    <ChapterPhoto
      src={src}
      alt={alt}
      mobile={mobile}
      campuses={campuses}
      backdrop={backdrop}
    />
  );
  const caption = (
    <>
      <span className="story-label">{label}</span>
      <StoryTitle lines={lines} />
      <p>{summary}</p>
    </>
  );
  const copyClass = mobile
    ? "story-copy contents"
    : campuses || backdrop
      ? "story-copy col-span-12 flex flex-col gap-gutter-sm"
      : "story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm";
  const chapterClass = !mobile
    ? "exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
    : backdrop
      ? "flex flex-col gap-gutter-xs"
      : "flex flex-col gap-gutter-sm";

  return (
    <article className={chapterClass} id={mobile ? "m-" + id : id}>
      {!copyFirst && photo}
      <div className={copyClass}>
        {campuses && !mobile ? (
          <div className="campus-caption">{caption}</div>
        ) : (
          caption
        )}
        {campuses && <CampusTour />}
      </div>
      {copyFirst && photo}
    </article>
  );
}
