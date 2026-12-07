"use client";
import { useState } from "react";

export default function EventPhotoFields() {
  const [cover, setCover] = useState(false);
  const [photos, setPhotos] = useState(false);
  const types = "image/jpeg,image/png,image/webp,image/avif";
  return <>
    <div className="two">
      <label>Cover image<input type="file" name="cover" accept={types} onChange={e => setCover(Boolean(e.target.files.length))} /></label>
      <label>Add gallery photos<input type="file" name="photos" accept={types} multiple onChange={e => setPhotos(Boolean(e.target.files.length))} /></label>
    </div>
    {(cover || photos) && <label className="check"><input type="checkbox" name="photoApproval" required /> I have approval to publish the selected images.</label>}
  </>;
}
