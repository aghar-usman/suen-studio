"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dimensions from "./project-image-sizes.json";
import styles from "./project-gallery.module.css";

export default function ProjectGallery({ images, alt }: { images: string[]; alt: string }) {
  const sizes = dimensions as Record<string, { width: number; height: number }>;
  const photos = Array.from(new Set(images));
  const [active,setActive]=useState(0);
  const [opened,setOpened]=useState(false);
  const [imageState,setImageState]=useState<"loading"|"ready"|"error">("loading");
  const viewer=useRef<HTMLDialogElement>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  const overflow=useRef<string|null>(null);
  const move=(direction:number)=>{setImageState("loading");setActive(current=>(current+direction+photos.length)%photos.length);};
  const restore=()=>{setOpened(false);if(overflow.current!==null)document.body.style.overflow=overflow.current;overflow.current=null;opener.current?.focus({preventScroll:true});};
  useEffect(()=>()=>{if(overflow.current!==null)document.body.style.overflow=overflow.current;},[]);
  function show(index:number,button:HTMLButtonElement){setActive(index);setImageState("loading");setOpened(true);opener.current=button;overflow.current=document.body.style.overflow;document.body.style.overflow="hidden";viewer.current?.showModal();}
  return (
    <><p className={styles.galleryNote}>A closer look <span>Select a photograph to explore the details ↗</span></p><div className={styles.gallery}>
      {photos.map((src, index) => {
        const size = sizes[src] ?? { width: 1600, height: 1067 };
        return <button type="button" onClick={e=>show(index,e.currentTarget)} aria-label={`View photograph ${index+1} of ${photos.length}: ${alt}`} key={src} className={`${styles.frame} ${index === 0 || index % 3 === 0 || (index === photos.length - 1 && index % 3 === 1) ? styles.wide : ""}`}>
          <Image src={src} alt={`${alt} — architectural photograph ${index + 1}`} width={size.width} height={size.height} sizes={index === 0 || index % 3 === 0 || (index === photos.length - 1 && index % 3 === 1) ? "(max-width: 1599px) 90vw, 1440px" : "(max-width: 767px) 90vw, 44vw"} loading={index === 0 ? "eager" : "lazy"} className={styles.image} />
          <span className={styles.enlarge} aria-hidden="true">{String(index+1).padStart(2,"0")} <span>View photograph ↗</span></span>
        </button>;
      })}
    </div><dialog ref={viewer} className={styles.viewer} aria-label={`${alt} photo viewer`} onClose={restore} onKeyDown={e=>{if(e.key==="ArrowRight"){e.preventDefault();move(1);}if(e.key==="ArrowLeft"){e.preventDefault();move(-1);}}}>
      <div className={styles.viewerBar}><p>{alt}</p><button type="button" autoFocus onClick={()=>viewer.current?.close()}>Close <span aria-hidden="true">×</span></button></div>
      <div className={styles.viewerImage} aria-busy={imageState==="loading"}>{opened&&photos[active]&&<Image key={photos[active]} src={photos[active]} alt={`${alt} — architectural photograph ${active+1}`} fill sizes="100vw" loading="eager" onLoad={()=>setImageState("ready")} onError={()=>setImageState("error")} className={styles.fullImage}/>}<span className={styles.imageStatus} role="status">{imageState==="loading"?"Loading photograph…":imageState==="error"?"Photograph unavailable. Try the next image.":""}</span></div>
      <div className={styles.viewerControls}><button type="button" onClick={()=>move(-1)} disabled={photos.length<2}>← Previous</button><span role="status" aria-live="polite">{active+1} / {photos.length}</span><button type="button" onClick={()=>move(1)} disabled={photos.length<2}>Next →</button></div>
    </dialog></>
  );
}

