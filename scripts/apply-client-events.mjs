// Targeted metadata update; dry run unless --apply is passed. Run during a quiet period.
import {readFileSync,writeFileSync} from "node:fs";
const url=process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token=process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const key=process.env.KV_KEY || "femrise:db";
if(!url || !token) throw new Error("Redis configuration missing");
async function kv(cmd){const res=await fetch(url,{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(cmd)});const out=await res.json();if(!res.ok || out.error)throw new Error("Redis request failed");return out.result;}
const raw=await kv(["GET",key]);if(!raw)throw new Error("Database missing");
const db=JSON.parse(raw);const seed=JSON.parse(readFileSync(new URL("../data/seed.json",import.meta.url),"utf8"));
for(const id of ["smash-slay","swim-dine","ride-rise","swim-program"]){
 const source=seed.events.find(e=>e.id===id);const current=db.events.find(e=>e.id===id);
 if(!current){db.events.push(source);continue;}
 if(id==="smash-slay"){for(const k of ["start","end","venue","recap"])current[k]=source[k];}
 if(id==="swim-dine"){for(const k of ["date","start","end","price","priceNote","description"])current[k]=source[k];if(!current.recap)current.recap=source.recap;}
 if(id==="swim-program"){current.published=false;current.description=source.description;}
 if(id==="ride-rise"){for(const k of ["date","start","end","venue","venueLink","description","inclusions"])current[k]=source[k];if(!current.image)current.image=source.image;}
}
console.log("Targeted event update prepared. Existing registrations, enquiries, images and unrelated events retained.");
if(!process.argv.includes("--apply")){console.log("Dry run only. Pass --apply to write.");process.exit(0);}
writeFileSync("data/backup-"+Date.now()+".json",raw,{mode:0o600});
const ok=await kv(["EVAL","if redis.call('GET',KEYS[1]) == ARGV[1] then redis.call('SET',KEYS[1],ARGV[2]); return 1 else return 0 end",1,key,raw,JSON.stringify(db)]);
if(ok!==1)throw new Error("Database changed during preparation; retry after checking current data");
console.log("Event metadata updated.");
