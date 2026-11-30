import { appShowcaseCopy } from '@/content/site';
import Link from 'next/link';
import PhoneVisual, {AppScreenGallery} from '../ui/PhoneVisual';
import StoreLink from '../ui/StoreLink';
import {site} from '@/lib/siteConfig';

export function AppLinks({vendor=false}:{vendor?:boolean}){return <div className="store-links"><StoreLink kind="apple" role={vendor?'vendor':'customer'} href={vendor?site.vendorIOS:site.customerIOS}/><StoreLink kind="android" role={vendor?'vendor':'customer'} href={vendor?site.vendorAndroid:site.customerAndroid}/></div>}
export function AppShowcase({vendor=false,qr=false}:{vendor?:boolean;qr?:boolean}){return <><section className={'section app-showcase theme-'+(vendor?'ice':'navy')} data-theme={vendor?'ice':'navy'}><div className="shell feature-layout">
 <div className="feature-art phone-art"><div className="art-orbit"/><PhoneVisual variant={vendor?'welcome':'overview'} caption={vendor?appShowcaseCopy.vendorPreviewCaption:undefined}/></div>
 <div className="feature-copy" data-reveal><span className="eyebrow"><i/>{vendor?appShowcaseCopy.vendorApp:appShowcaseCopy.customerApp}</span><h2>{vendor?appShowcaseCopy.careForYourBusiness:appShowcaseCopy.careAtYour} <em>{vendor?appShowcaseCopy.reachMoreCustomers:appShowcaseCopy.fingertips}</em></h2><p className="lead">{vendor?appShowcaseCopy.useTheVendorAppTo:appShowcaseCopy.discoverAvailableServicesAndView}</p><AppLinks vendor={vendor}/>{qr?<div className="qr-row"><img src={'/brand/'+(vendor?'vendor':'customer')+'-qr.png'} width="91" height="91" loading="lazy" alt={appShowcaseCopy.scanToOpenThe+(vendor?appShowcaseCopy.vendor:appShowcaseCopy.customer)+appShowcaseCopy.iphoneListing}/><p>{appShowcaseCopy.scanWithAnIphoneTo}</p></div>:<Link className="text-link" href={vendor?'/become-a-partner':'/download'}>{vendor?appShowcaseCopy.becomeAPartner:appShowcaseCopy.exploreTheApps}</Link>}</div>
 </div></section>{qr&&!vendor&&<AppScreenGallery/>}</>}
