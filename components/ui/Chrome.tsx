'use client';
import { mainNavigation as nav, chromeCopy, mobileNavigationLinks, footerNavigationLinks, contactGreetings } from '@/content/site';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import {brandLogos,site,services,track,whatsappLink} from '@/lib/siteConfig';
import Icon from './Icon';
import BookAppLink from './BookAppLink';
export function Brand({light = false}: {light?: boolean}) {
  return (
    <Link className="brand" href="/" aria-label={chromeCopy.homeLabel}>
      <img src={light ? brandLogos.light : brandLogos.blue} width="38" height="38" alt="" />
      <span>{chromeCopy.laundromat}<small>{chromeCopy.byMhove}</small></span>
    </Link>
  );
}
const MobileNav=dynamic(()=>import('./MobileNav'),{ssr:false});

export function Navigation(){const pathname=usePathname(); const [open,setOpen]=useState(false);const [visited,setVisited]=useState(false);
 useEffect(()=>{setOpen(false);let prev=scrollY; const scroll=()=>{const y=window.scrollY; document.documentElement.classList.toggle('hide-nav',y>125&&y>prev+1);prev=y;};const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);};window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('keydown',escape);return()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('keydown',escape);document.documentElement.classList.remove('hide-nav')}},[pathname]);
 return <><a className="skip" href="#main">{chromeCopy.skipToContent}</a><div className="read-progress" aria-hidden="true"/><header className={'topbar'+(open?' expanded':'')}><div className="nav-glass"><Brand light/><nav className="wide-nav" aria-label={chromeCopy.mainNavigation}>{nav.map(([u,t])=><Link key={u} href={u} aria-current={pathname===u?'page':undefined}>{t}</Link>)}</nav><div className="nav-actions"><BookAppLink className="nav-book">{chromeCopy.bookNow}<Icon name="bag" size={16}/></BookAppLink><button type="button" className="mobile-menu icon-btn" aria-label={open?chromeCopy.closeMenu:chromeCopy.openMenu} aria-expanded={open} aria-controls="mobile-nav" onClick={()=>{setVisited(true);setOpen(!open)}}><Icon name={open?'close':'menu'}/></button></div></div>{visited&&<MobileNav open={open} close={()=>setOpen(false)} links={[...nav,...mobileNavigationLinks]}/> }</header></>}
export function Utilities(){const path=usePathname();return <><a className="chat" href={whatsappLink(contactGreetings.floating)} target="_blank" rel="noopener noreferrer" aria-label={chromeCopy.chatWithLaundromatByMhove} onClick={()=>track('whatsapp_click','chat')}><Icon name="chat" size={24}/></a>{path!=='/book'&&<BookAppLink className="mobile-book"><Icon name="bag" size={17}/>{chromeCopy.bookAPickup}</BookAppLink>}</>}
export function Footer(){return <footer className="footer"><div className="shell"><div className="footer-head"><div><Brand/><h2>{chromeCopy.cleanMade}<em>{chromeCopy.effortless}</em></h2></div><BookAppLink className="button pale">{chromeCopy.bookAPickup2}<Icon name="bag" size={17}/></BookAppLink></div><div className="footer-links"><div><h3>{chromeCopy.ourServices}</h3>{services.map(s=><Link key={s.slug} href={'/services/'+s.slug}>{s.name}</Link>)}</div><div><h3>{chromeCopy.explore}</h3>{footerNavigationLinks.map(([u,t])=><Link key={u} href={u}>{t}</Link>)}</div><div><h3>{chromeCopy.helpContact}</h3><Link href="/faq">{chromeCopy.frequentlyAskedQuestions}</Link><Link href="/support">{chromeCopy.contactSupport}</Link><a href={'mailto:'+site.email}>{site.email}</a><a href={whatsappLink(contactGreetings.footer)} target="_blank" rel="noreferrer">{site.displayPhone}</a><Link href="/terms">{chromeCopy.termsConditions}</Link><Link href="/privacy">{chromeCopy.privacyPolicy}</Link></div></div><div className="footer-base"><span>{chromeCopy.label2026LaundromatByMhove}</span><span>{chromeCopy.credit}<a href={site.agency} target="_blank" rel="noopener noreferrer">{chromeCopy.ableDigital}</a></span></div></div></footer>}
