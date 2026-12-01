import { pageMetadata as pages, informationCopy, partnerSteps, conditionalCopy } from '@/content/site';
import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Intro,HowSteps,Coverage,ServicePhoto} from '@/components/sections/Editorial';
import FaqList from '@/components/sections/FaqList';
import EnquiryForm,{type EnquiryKind} from '@/components/sections/EnquiryForm';
import {AppShowcase,AppLinks} from '@/components/sections/Apps';
import {site,services,whatsappLink} from '@/lib/siteConfig';
import {faqGroups} from '@/content/site';
import Icon from '@/components/ui/Icon';
import BookAppLink from '@/components/ui/BookAppLink';
import JsonLd from '@/components/ui/JsonLd';
import { terms, privacy } from '@/content/site';


type PageKey=keyof typeof pages;
type Props={params:Promise<{page:string}>};
export function generateStaticParams(){return Object.keys(pages).map(page=>({page}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const key=(await params).page as PageKey;if(!Object.hasOwn(pages,key))return {};const [title,description]=pages[key];return{title,description,alternates:{canonical:site.url+'/'+key}}}

function ContactPanel({kind}:{kind:EnquiryKind}){return <section className="section theme-pearl"><div className="shell enquiry-layout"><div data-reveal><span className="eyebrow"><i/>{informationCopy.contactOurTeam}</span><h2>{kind==='Support'?informationCopy.tellUsWhat:informationCopy.shareYour} <em>{kind==='Support'?informationCopy.youNeed:informationCopy.requirements}</em></h2><p className="lead">{informationCopy.addTheServiceAndA}</p><div className="contact-list"><a href={'mailto:'+site.email}><Icon name="mail"/>{site.email}</a><a href={whatsappLink(conditionalCopy.enquiry.message+kind.toLowerCase()+conditionalCopy.enquiry.ending)} target="_blank" rel="noopener noreferrer"><Icon name="chat"/>{site.displayPhone}</a><Link href="/faq">{informationCopy.frequentlyAskedQuestions}<Icon name="forward" size={16}/></Link></div></div><EnquiryForm kind={kind}/></div></section>}
function Legal({doc}:{doc:typeof terms|typeof privacy}){return <><Intro title={doc.title} accent="" text={informationCopy.lastUpdated+doc.updated} eyebrow={informationCopy.laundromatLegal}/><section className="section theme-pearl"><article className="shell legal">{doc.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2>{s.blocks.map((b,i)=>b.type==='p'?<p key={i}>{b.text}</p>:<ul key={i}>{b.items?.map(item=><li key={item}>{item}</li>)}</ul>)}</section>)}<a className="text-link" href={doc.source}>{informationCopy.viewPublishedPolicy}<Icon name="forward" size={17}/></a></article></section></>}
function Route({name}:{name:PageKey}){
 switch(name){
  case 'how-it-works':return <><Intro title={informationCopy.careThatFits} accent={informationCopy.yourDay} text={informationCopy.fromFindingAServiceTo} eyebrow={informationCopy.howItWorks} model="customer-phone" actions={<BookAppLink className="button ink">{informationCopy.bookAPickup}</BookAppLink>}/><HowSteps/><AppShowcase/></>;
  case 'download':return <><Intro title={informationCopy.laundromat} accent={informationCopy.onYourPhone} text={informationCopy.chooseTheCustomerAppTo} eyebrow={informationCopy.officialApps} actions={<><Link className="button ink" href="#customer-app">{informationCopy.customerApp}</Link><Link className="button secondary" href="#vendor-app">{informationCopy.vendorApp}</Link></>}/><div id="customer-app"><AppShowcase qr/></div><div id="vendor-app"><AppShowcase vendor qr/></div></>;
  case 'vendors':return <><Intro title={informationCopy.youBringTheExpertise} accent={informationCopy.weHelpYouConnect} text={informationCopy.growYourLaundryCleaningOr} eyebrow={informationCopy.forServiceProviders} model="vendor-phone" actions={<><Link className="button ink" href="/become-a-partner">{informationCopy.becomeAPartner}</Link><Link className="button secondary" href="#vendor-app">{informationCopy.downloadVendorApp}</Link></>}/><section className="section theme-pearl"><div className="shell"><div className="editorial-head"><div><span className="eyebrow"><i/>{informationCopy.gettingStarted}</span><h2>{informationCopy.setUp}<em>{informationCopy.yourBusiness}</em></h2></div><p className="lead">{informationCopy.registerThroughTheVendorApp}</p></div><div className="steps partner-steps">{partnerSteps.map(([t,d],i)=><div key={t}><span>{String(i+1).padStart(2,'0')}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section><div id="vendor-app"><AppShowcase vendor/></div></>;
  case 'become-a-partner':return <><Intro title={informationCopy.bringYourBusiness} accent={informationCopy.toLaundromat} text={informationCopy.tellUsAboutYourServices} eyebrow={informationCopy.partnerOnboarding} model="vendor-phone" actions={<AppLinks vendor/>}/><ContactPanel kind={conditionalCopy.enquiry.subjects[2]}/></>;
  case 'businesses':return <><Intro title={informationCopy.cleanerSpaces} accent={informationCopy.betterBusiness} text={informationCopy.arrangeOfficeCleaningAndFacility} eyebrow={informationCopy.commercialCleaning} model="scrubber" theme="navy" actions={<Link className="button primary" href="#quote">{informationCopy.requestABusinessQuote}</Link>}/><div id="quote"><ContactPanel kind={conditionalCopy.enquiry.subjects[1]}/></div></>;
  case 'about':return <><Intro title={informationCopy.cleanMade} accent={informationCopy.effortless} text={informationCopy.laundromatByMhoveIsA} eyebrow={informationCopy.aboutLaundromat} model="mop" actions={<Link className="button ink" href="/services">{informationCopy.exploreServices}</Link>}/><section className="section theme-pearl"><div className="shell feature-layout"><div className="detail-photo"><ServicePhoto service={services[1]}/></div><div className="feature-copy" data-reveal><h2>{informationCopy.moreTimeFor}<em>{informationCopy.yourDay}</em></h2><p className="lead">{informationCopy.fromLaundryAndUpholsteryTo}</p></div></div></section><Coverage/></>;
  case 'faq':return <><Intro title={informationCopy.frequentlyAsked} accent={informationCopy.questions} text={informationCopy.findPracticalAnswersAboutServices} eyebrow={informationCopy.helpCentre}/><section className="section theme-pearl"><div className="shell"><FaqList/><div className="doc-actions"><Link href="/support" className="button ink">{informationCopy.contactSupport}</Link></div></div></section><JsonLd data={{'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqGroups.flatMap(g=>g.items).map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}}/></>;
  case 'support':return <><Intro title={informationCopy.howCan} accent={informationCopy.weHelp} text={informationCopy.contactUsAboutOrdersServices} eyebrow={informationCopy.customerAndPartnerSupport} model="tracking-phone" actions={<Link className="button secondary" href="/faq">{informationCopy.browseFaqs}</Link>}/><ContactPanel kind={conditionalCopy.enquiry.subjects[0]}/></>;
  case 'terms':return <Legal doc={terms}/>;
  case 'privacy':return <Legal doc={privacy}/>;
 }
}
export default async function Page({params}:Props){const key=(await params).page as PageKey;if(!Object.hasOwn(pages,key))notFound();return <Route name={key}/>;}
