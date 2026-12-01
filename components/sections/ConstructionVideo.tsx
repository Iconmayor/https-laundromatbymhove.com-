'use client';
import { constructionCopy } from '@/content/site';
import {useState} from 'react';
import Icon from '../ui/Icon';
import {constructionVideo} from '@/content/site';

export default function ConstructionVideo(){
 const [playing,setPlaying]=useState(false);
 return <section id="cleanup-video" className="section construction-video theme-ice"><div className="shell feature-layout">
   <div className="feature-copy" data-reveal><span className="eyebrow"><i/>{constructionCopy.cleaningVideo}</span><h2>{constructionCopy.seeCleanup}<em>{constructionCopy.inAction}</em></h2><p className="lead">{constructionCopy.aCleaningClipFromPinterest}</p><a href={constructionVideo.pin} target="_blank" rel="noopener noreferrer" className="text-link">{constructionCopy.watchOnPinterest}<Icon name="forward" size={17}/></a></div>
   <div className="clip-frame">
     {playing?<iframe title={constructionCopy.cleaningVideoFromPinterest} src={constructionVideo.embed} allowFullScreen allow="fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin"/>:<button className="clip-cover" type="button" onClick={()=>setPlaying(true)}><img src="/images/construction.webp" alt="" loading="lazy"/><span><Icon name="play" size={23}/>{constructionCopy.playCleaningVideo}</span></button>}
   </div>
 </div></section>
}
