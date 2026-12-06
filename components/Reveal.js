"use client";
import {useEffect} from "react";
import {usePathname,useSearchParams} from "next/navigation";
export default function Reveal(){
 const path=usePathname();const search=useSearchParams().toString();
 useEffect(()=>{
  if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const els=[...document.querySelectorAll("main .reveal:not(.in)")];
  const io=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}}),{rootMargin:"0px 0px -3% 0px"});
  els.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add("reveal-ready");io.observe(el);}else el.classList.add("in");});
  return()=>{io.disconnect();els.forEach(el=>el.classList.remove("reveal-ready"));};
 },[path,search]);
 return null;
}
