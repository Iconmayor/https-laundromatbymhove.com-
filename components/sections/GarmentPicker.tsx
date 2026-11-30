'use client';
import { garments, garmentCopy } from '@/content/site';
import {useState} from 'react';
import Stage from '@/components/three/Stage';

export default function GarmentPicker(){const [current,setCurrent]=useState(0);const [id,label,desc]=garments[current];return <section className="section garment-section theme-ice" data-theme="ice"><div className="shell feature-layout"><div className="feature-art garment-art" data-fabric={id}><div className="art-orbit"/><Stage model={id} label={label+garmentCopy.inTheGarmentStudio}/></div><div className="feature-copy"><span className="eyebrow"><i/>{garmentCopy.garmentStudio}</span><h2>{garmentCopy.careForEvery}<em>{garmentCopy.fabric}</em></h2><p className="lead" aria-live="polite">{desc}</p><div className="garment-options" aria-label={garmentCopy.chooseAGarment}>{garments.map(([file,name],i)=><button type="button" key={file} aria-pressed={i===current} onClick={()=>setCurrent(i)}><img src={'/posters/'+file+'.webp'} alt="" loading="lazy"/><span>{name}</span></button>)}</div></div></div></section>}
