'use client';
import { storeLinkCopy, storeNames } from '@/content/site';
import Icon from './Icon';
import {track} from '@/lib/siteConfig';
export default function StoreLink({kind,role,href}:{kind:'apple'|'android';role:'customer'|'vendor';href:string}){const store=storeNames[kind];return <a href={href} aria-label={storeLinkCopy.download+role+storeLinkCopy.appOn+store} className="store-link" target="_blank" rel="noopener noreferrer" onClick={()=>track(role+'_app_download_click',kind)}><Icon name={kind} size={23}/><span><small>{role==='vendor'?storeLinkCopy.vendorApp:storeLinkCopy.customerApp}</small>{store}</span></a>}
