// Shows an uploaded photo, or a branded red/black duotone placeholder with an athlete silhouette.
const POSES = {
  run: '<circle cx="62" cy="22" r="9"/><path d="M58 32 L46 60 L30 66 L33 71 L52 66 L56 56 L64 72 L56 96 L62 98 L74 72 L66 52 L70 40 L84 50 L88 45 L70 30Z"/><path d="M60 24 q-14 2 -22 -6 q10 -1 20 -4z"/>',
  swim: '<circle cx="40" cy="58" r="8"/><path d="M46 56 L92 50 L94 58 L50 66Z"/><path d="M48 54 Q64 22 90 30 L88 36 Q66 32 54 58Z"/><path d="M0 70 q12 -6 25 0 t25 0 t25 0 t25 0 v30 h-100z" opacity=".55"/>',
  ride: '<path d="M18 62 Q30 44 60 46 L74 34 L82 36 L80 44 L86 52 L80 54 L74 50 L70 60 L74 92 L68 92 L62 66 L40 68 L32 92 L26 92 L28 70 Q20 70 18 62Z"/><circle cx="50" cy="20" r="6"/><path d="M46 27 L56 27 L58 46 L44 46Z"/>',
  racket: '<circle cx="44" cy="20" r="8"/><path d="M40 30 L52 30 L56 58 L64 94 L57 95 L48 66 L40 95 L33 94 L38 58Z"/><path d="M52 34 L74 22 L76 26 L56 40Z"/><ellipse cx="82" cy="14" rx="9" ry="11"/>',
  aim: '<circle cx="40" cy="22" r="8"/><path d="M34 32 L48 32 L50 60 L54 95 L47 95 L42 66 L37 95 L30 95 L33 60Z"/><path d="M44 34 L92 30 L92 35 L48 42Z"/>',
  bat: '<circle cx="50" cy="20" r="8"/><path d="M44 30 L58 30 L60 60 L66 94 L59 95 L52 66 L45 95 L38 94 L42 60Z"/><path d="M56 34 L80 8 L85 12 L62 40Z"/>',
  kick: '<circle cx="36" cy="18" r="8"/><path d="M30 28 L44 28 L48 54 L92 40 L94 47 L50 64 L40 95 L33 94 L36 60 L30 40 L16 50 L12 45Z"/>',
};
export const poseNames = Object.keys(POSES);
let n = 0;
export default function Photo({ src, pose = "run", alt = "", dark = false, className = "", style, children, priority }) {
  if (src)
    return (
      <div className={`photo ${className}`} style={style}>
        <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} />
        {children}
      </div>
    );
  const id = `p${n++}`;
  const svg = `<defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${dark ? "#1a0606" : "#9a1a1a"}"/><stop offset="1" stop-color="#5E0C0C"/></linearGradient><pattern id="h${id}" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".35" fill="#000" opacity=".25"/></pattern></defs><rect width="100" height="100" fill="url(#g${id})"/><rect width="100" height="100" fill="url(#h${id})"/><g fill="#0B0B0B" opacity=".9" transform="translate(6 6) scale(.9)">${POSES[pose] || POSES.run}</g>`;
  return (
    <div className={`photo ${className}`} style={style}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" role="img" aria-label={alt} dangerouslySetInnerHTML={{ __html: svg }} />
      {children}
    </div>
  );
}
