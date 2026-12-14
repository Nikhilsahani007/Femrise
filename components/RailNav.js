"use client";
// Prev/next buttons for a horizontal rail (desktop); touch users swipe.
export default function RailNav({ target }) {
  const go = (dir) => {
    const rail = document.getElementById(target);
    if (rail) rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <div className="rail-nav">
      <button type="button" onClick={() => go(-1)} aria-label="Previous sports" aria-controls={target}>←</button>
      <button type="button" onClick={() => go(1)} aria-label="More sports" aria-controls={target}>→</button>
    </div>
  );
}
