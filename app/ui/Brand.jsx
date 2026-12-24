// Original artwork published by the UTH student portal. See LOGOS.md.
export function Brand({ compact = false }) {
  return (
    <img
      className={compact ? "uth-mark" : "uth-logo"}
      src={compact ? "/brand/uth-mark.png" : "/brand/uth.png"}
      width={compact ? 99 : 1000}
      height={compact ? 64 : 190}
      loading={compact ? "lazy" : "eager"}
      alt="UTH"
    />
  );
}
