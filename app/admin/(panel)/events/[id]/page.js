import EventPhotoFields from "@/components/EventPhotoFields";
import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { saveEvent, archiveEvent, removePhoto, movePhoto } from "@/lib/actions";
export default async function EditEvent({ params }) {
  const { id } = await params;
  const db = await readDb();
  const isNew = id === "new";
  const e = isNew ? { inclusions: [], gallery: [], published: false, capacity: 20, price: 0 } : db.events.find((x) => x.id === id);
  if (!e) notFound();
  return (
    <>
      <h1>{isNew ? "New event" : `Edit: ${e.title}`}</h1>
      <form action={saveEvent} className="f panel" style={{ maxWidth: 820 }}>
        <input type="hidden" name="id" value={e.id || ""} />
        <label>Title *<input name="title" defaultValue={e.title} required /></label>
        <div className="two">
          <label>Sport<select name="sport" defaultValue={e.sport}>{db.sports.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></label>
          <label>{e.id === "swim-program" ? "Programme date (optional)" : "Date *"}<input type="date" name="date" defaultValue={e.date} required={e.id !== "swim-program"} /></label>
        </div>
        <div className="two"><label>Start time<input type="time" name="start" defaultValue={e.start} /></label><label>End time<input type="time" name="end" defaultValue={e.end} /></label></div>
        <div className="two"><label>Venue<input name="venue" defaultValue={e.venue} /></label><label>Venue map link (optional)<input name="venueLink" type="url" defaultValue={e.venueLink} placeholder="https://" /></label></div>
        <div className="two"><label>Price (₹, 0 = free)<input type="number" min="0" name="price" defaultValue={e.price} /></label><label>Capacity<input type="number" min="1" name="capacity" defaultValue={e.capacity} /></label></div>
        <label>Price note (optional, default "per person")<input name="priceNote" defaultValue={e.priceNote} placeholder="for the complete 1-month programme" /></label>
        <label>Inclusions (one per line, optionally "Title – explanation")<textarea name="inclusions" rows={5} defaultValue={e.inclusions?.join("\n")} /></label>
        <label>Description (first paragraph is the intro; leave a blank line between paragraphs)<textarea name="description" rows={10} defaultValue={e.description} /></label>
        <label>External registration link (optional, replaces the built-in form)<input name="registrationLink" type="url" defaultValue={e.registrationLink} placeholder="https://" /></label>
        <label>Recap (shown after the event)<textarea name="recap" rows={3} defaultValue={e.recap} /></label>
        <EventPhotoFields />
        {e.image && <div className="thumbs"><img src={e.image} alt="Cover" /></div>}
        {e.id === "swim-program" ? <p>Completed programme: displayed on Programs, not as a bookable event. Upload only approved public gallery photos.</p> : e.archived ? <p>Restore this event to a draft before publishing.</p> : <label className="check"><input type="checkbox" name="published" defaultChecked={e.published} /> Published (visible on the website)</label>}
        <div className="row"><button className="btn">Save event</button></div>
      </form>
      {!isNew && e.gallery?.length > 0 && (
        <div className="panel" style={{ maxWidth: 820, marginTop: 20 }}><h3 style={{ marginBottom: 12 }}>Gallery</h3><p>The first photo is the cover on the past event page.</p><div className="thumbs">
          {e.gallery.map((url, i) => <div key={url}>
            <img src={url} alt={`Gallery photo ${i + 1}`} />
            {["earlier", "later", "remove"].filter(action => !(action === "earlier" && i === 0) && !(action === "later" && i === e.gallery.length - 1)).map(action =>
              <form key={action} action={action === "remove" ? removePhoto : movePhoto}>
                <input type="hidden" name="id" value={e.id} />
                <input type="hidden" name="url" value={url} />
                <input type="hidden" name="direction" value={action} />
                <button className="linkbtn">{action === "remove" ? "Remove" : "Move " + action}</button>
              </form>
            )}
          </div>)}
        </div></div>
      )}
      {!isNew && e.id !== "swim-program" && <form action={archiveEvent} style={{ marginTop: 20 }}><input type="hidden" name="id" value={e.id} /><input type="hidden" name="archive" value={e.archived ? "no" : "yes"} /><button className="linkbtn">{e.archived ? "Restore to draft" : "Archive event"}</button></form>}
    </>
  );
}
