import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { saveSport, deleteSport } from "@/lib/actions";
import { poseNames } from "@/components/Photo";
export default async function EditSport({ params }) {
  const { slug } = await params;
  const db = await readDb();
  const isNew = slug === "new";
  const s = isNew ? { active: true, pose: "run" } : db.sports.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <h1>{isNew ? "Add sport" : `Edit: ${s.name}`}</h1>
      <form action={saveSport} className="f panel" style={{ maxWidth: 720 }}>
        <input type="hidden" name="slug" value={s.slug || ""} />
        <label>Name *<input name="name" defaultValue={s.name} required /></label>
        <label>Short description<textarea name="blurb" rows={3} defaultValue={s.blurb} /></label>
        <div className="two">
          <label>Photo<input type="file" name="image" accept="image/*" /></label>
          <label>Placeholder figure (used until a photo is uploaded)<select name="pose" defaultValue={s.pose}>{poseNames.map((p) => <option key={p}>{p}</option>)}</select></label>
        </div>
        {s.image && <div className="thumbs"><img src={s.image} alt="" /></div>}
        <label className="check"><input type="checkbox" name="active" defaultChecked={s.active} /> Active (untick to show as "Coming soon")</label>
        <div><button className="btn">Save sport</button></div>
      </form>
      {!isNew && <form action={deleteSport} style={{ marginTop: 20 }}><input type="hidden" name="slug" value={s.slug} /><button className="linkbtn">Delete this sport</button></form>}
    </>
  );
}
