import { servicesPageCopy, metadataCopy } from '@/content/site';
import type {Metadata} from 'next';
import Link from 'next/link';
import {Intro,ServicePhoto,FeaturedPhoto} from '@/components/sections/Editorial';
import {services,site} from '@/lib/siteConfig';
import Icon from '@/components/ui/Icon';
import BookAppLink from '@/components/ui/BookAppLink';
export const metadata:Metadata={...metadataCopy.services,alternates:{canonical:site.url+'/services'}};
export default function Services(){return <><Intro title={servicesPageCopy.professionalCare} accent={servicesPageCopy.atYourService} text={servicesPageCopy.sixWaysToCareFor} eyebrow={servicesPageCopy.laundromatServices} model="washer" actions={<BookAppLink className="button ink">{servicesPageCopy.arrangeAService}<Icon name="bag" size={18}/></BookAppLink>}/><section className="section theme-pearl"><div className="shell service-gallery">{services.map(s=><article className="gallery-card" key={s.slug} data-tilt><Link href={'/services/'+s.slug} className="card-photo"><ServicePhoto service={s}/><FeaturedPhoto service={s} preview/><img className="card-object" src={'/posters/'+s.model+'.webp'} alt="" loading="lazy"/></Link><div><h2><Link href={'/services/'+s.slug}>{s.name}</Link></h2><p>{s.summary}</p><Link className="text-link" href={'/services/'+s.slug}>{servicesPageCopy.explore}{s.short.toLowerCase()} <Icon name="forward" size={17}/></Link></div></article>)}</div></section></>}
