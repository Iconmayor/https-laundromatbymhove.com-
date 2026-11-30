import { phoneVisualDescriptions as descriptions, customerAppScreens as screens, phoneScreensCopy } from '@/content/site';
import Image from 'next/image';

type Variant=keyof typeof descriptions;
export default function PhoneVisual({variant='overview',caption,priority=false}:{variant?:Variant;caption?:string;priority?:boolean}){
 return <figure className={'phone-visual'+(caption?' has-caption':'')}><Image className="phone-visual-image" src={'/images/app/mockup-'+variant+'.png'} width={1122} height={1402} alt={descriptions[variant]} sizes="(min-width:1200px) 600px, (min-width:768px) 48vw, 92vw" priority={priority}/>{caption&&<figcaption>{caption}</figcaption>}</figure>;
}

export function AppScreenGallery(){
 return <section className="section theme-pearl app-screen-gallery"><div className="shell"><span className="eyebrow"><i/>{phoneScreensCopy.insideTheCustomerApp}</span><h2>{phoneScreensCopy.seeTheApp}<em>{phoneScreensCopy.inAction}</em></h2><p className="lead">{phoneScreensCopy.exploreTheActualLaundromatCustomer}</p><div className="app-screen-track" tabIndex={0} aria-label={phoneScreensCopy.scrollToExploreTheSeven}>{screens.map(([key,label])=><figure key={key} className="app-screen-card"><div className="app-screen-frame"><Image src={'/images/app/'+key+'.png'} alt={label+phoneScreensCopy.screenAltSuffix} width={314} height={683} sizes="(min-width:768px) 230px, 48vw"/></div><figcaption>{label}</figcaption></figure>)}</div></div></section>;
}
