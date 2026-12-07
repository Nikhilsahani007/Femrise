"use client";
import {useEffect} from "react";
import {usePathname,useSearchParams} from "next/navigation";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
export default function Reveal(){
 const path=usePathname();const search=useSearchParams().toString();
 useEffect(()=>{
  const main=document.querySelector("#main");if(!main)return;
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   const hero=main.querySelector(".campaign-hero");
   if(hero && window.scrollY<100){
    const copy=hero.querySelector(".campaign-copy");
    const targets=copy ? Array.from(copy.children) : [];
    const media=hero.querySelector("[data-motion-hero] > .photo");
    const tl=gsap.timeline({defaults:{ease:"power3.out"}});
    if(targets.length)tl.from(targets,{y:22,opacity:0,duration:.8,stagger:.085,clearProps:"opacity,transform"},0);
    if(media)tl.from(media,{clipPath:"inset(0 0 0 12%)",opacity:.65,duration:1.15,clearProps:"clipPath,opacity"},0);
   }
   main.querySelectorAll(".reveal, .head, .home-program, .home-gallery > a, .editorial-intro").forEach(el=>{
    if(el.closest(".campaign-hero") || el.getBoundingClientRect().top<window.innerHeight+25)return;
    gsap.from(el,{y:24,opacity:0,duration:.7,ease:"power2.out",clearProps:"opacity,transform",scrollTrigger:{trigger:el,start:"top 94%",once:true}});
   });
  },main);
  mm.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)",()=>{
   const media=main.querySelector(".campaign-media > .photo > img");
   if(media)gsap.fromTo(media,{scale:1.08,yPercent:-2},{scale:1.08,yPercent:2,ease:"none",scrollTrigger:{trigger:media.closest(".campaign-hero"),start:"top top",end:"bottom top",scrub:.6}});
  },main);
  let frame = 0;
  const refresh = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; ScrollTrigger.refresh(); });
  };
  main.addEventListener("load",refresh,true);
  return()=>{main.removeEventListener("load",refresh,true);cancelAnimationFrame(frame);mm.revert();};
 },[path,search]);
 return null;
}
