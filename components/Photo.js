const photos = {
  run: ["/badminton-hero.webp", "A badminton player preparing a shot"],
  racket: ["/badminton-hero.webp", "A badminton player preparing a shot"],
  swim: ["/sport/swimming.webp", "A swimmer training in a pool lane"],
  ride: ["/sport/horse-riding.webp", "A riding lesson in an outdoor arena"],
  kick: ["/sport/martial-arts.webp", "An athlete practicing a high kick"],
  bat: ["/sport/cricket.webp", "A cricket bat and ball beside the stumps"],
  aim: ["/sport/shooting.webp", "A scored target at an outdoor range"],
  pickleball: ["/sport/pickleball.webp", "A player ready with a pickleball paddle"],
};

export const poseNames = Object.keys(photos);

export default function Photo({ src, pose, sport, alt = "", className = "", style, children, priority }) {
  const fallback = photos[sport === "pickleball" ? sport : pose] || photos.run;
  return (
    <div className={`photo ${className}`} style={style}>
      <img src={src || fallback[0]} alt={src || !alt ? alt : fallback[1]}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
      {children}
    </div>
  );
}
