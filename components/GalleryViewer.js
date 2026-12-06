"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
export default function GalleryViewer({items}){
 const [index,setIndex]=useState(0);
 const dialog=useRef(null);
 const trigger=useRef(null);
 const item=items[index];
 function open(i,event){trigger.current=event.currentTarget;setIndex(i);dialog.current?.showModal();}
 function close(){dialog.current?.close();}
 function move(delta){setIndex(i=>(i+delta+items.length)%items.length);}
 useEffect(()=>{const d=dialog.current;if(!d)return;const onKey=e=>{if(e.key==="ArrowLeft"){e.preventDefault();move(-1);}if(e.key==="ArrowRight"){e.preventDefault();move(1);}};d.addEventListener("keydown",onKey);return()=>d.removeEventListener("keydown",onKey);},[items.length]);
 return <><div className="gallery editorial-gallery">{items.map((p,i)=><figure key={p.src+"-"+i}><button type="button" className="gallery-open" onClick={e=>open(i,e)} aria-label={"View "+p.alt}><img src={p.src} alt={p.alt} loading="lazy"/><span aria-hidden="true">↗</span></button><figcaption><Link href={p.href}>{p.title}</Link></figcaption></figure>)}</div><dialog ref={dialog} className="gallery-dialog" aria-label="Event photograph viewer" onClose={()=>trigger.current?.focus()}><div className="gallery-dialog-head"><span aria-live="polite">{index+1} / {items.length}</span><button type="button" onClick={close} aria-label="Close photograph">×</button></div>{item && <img src={item.src} alt={item.alt}/>}<div className="gallery-dialog-nav"><button type="button" onClick={()=>move(-1)} disabled={items.length<2}>← Previous</button><Link href={item?.href || "/gallery"} onClick={close}>{item?.title}</Link><button type="button" onClick={()=>move(1)} disabled={items.length<2}>Next →</button></div></dialog></>;
}
