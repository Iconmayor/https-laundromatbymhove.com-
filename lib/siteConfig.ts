import { site } from '@/content/site';
export { brandLogos, journey, packages, services, site, stages, variantOrder, type Service, type Variant } from '@/content/site';

export const whatsappLink = (message: string) => `https://wa.me/${site.displayPhone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
export const track = (name:string,detail?:string)=>{ if(typeof window==='undefined')return; window.dispatchEvent(new CustomEvent('mhove:analytics',{detail:{event:name,service:detail}})); const w=window as Window & {plausible?:(name:string,options?:unknown)=>void}; w.plausible?.(name,detail?{props:{service:detail}}:undefined); };
