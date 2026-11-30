'use client';
import { enquiryFormCopy, conditionalCopy } from '@/content/site';
import {useState} from 'react';
import Link from 'next/link';
import Icon from '../ui/Icon';
import {services,site,track,whatsappLink} from '@/lib/siteConfig';

export type EnquiryKind=typeof conditionalCopy.enquiry.subjects[number];
export default function EnquiryForm({kind}:{kind:EnquiryKind}){
 const [draft,setDraft]=useState<{email:string;whatsapp:string}|null>(null);
 const extra=kind!=='Support';
 const partner=kind==='Partner enquiry';
 function send(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  const fields=new FormData(e.currentTarget);
  const body=Array.from(fields.entries()).filter(([,value])=>String(value).trim()).map(([k,v])=>k+': '+String(v).trim()).join('\n');
  const email='mailto:'+site.email+'?subject='+encodeURIComponent(kind)+'&body='+encodeURIComponent(body);
  setDraft({email,whatsapp:whatsappLink(conditionalCopy.enquiry.message+kind.toLowerCase()+conditionalCopy.enquiry.ending+'\n\n'+body)});track('enquiry_draft',kind);
  window.location.assign(email);
 }
 return <form className="conversion-form" onSubmit={send}>
     <div className="form-grid">
     <label>{enquiryFormCopy.fullName}<input name="Name" autoComplete="name" required maxLength={100}/></label>
     <label>{enquiryFormCopy.emailAddress}<input name="Email" type="email" autoComplete="email" required maxLength={150}/></label>
     {extra&&<><label>{enquiryFormCopy.businessName}<input name="Business" autoComplete="organization" required maxLength={140}/></label><label>{enquiryFormCopy.phoneNumber}<input name="Phone" type="tel" autoComplete="tel" required maxLength={26}/></label></>}
     {partner&&<><label>{enquiryFormCopy.state}<input name="State" required maxLength={80}/></label><label>{enquiryFormCopy.city}<input name="City" required maxLength={80}/></label><label className="full">{enquiryFormCopy.businessAddress}<input name="Business address" autoComplete="street-address" required maxLength={200}/></label><label>{enquiryFormCopy.yearsInBusiness}<input name="Years in business" type="number" min={0} max={120}/></label></>}
     {kind==='Business quote'&&<><label>{enquiryFormCopy.propertyLocation}<input name="Location" required maxLength={180}/></label><label>{enquiryFormCopy.cleaningFrequency}<select name="Frequency"><option>{enquiryFormCopy.oneTime}</option><option>{enquiryFormCopy.weekly}</option><option>{enquiryFormCopy.monthly}</option><option>{enquiryFormCopy.other}</option></select></label></>}
     <label>{enquiryFormCopy.service}<select name="Service"><option>{enquiryFormCopy.generalEnquiry}</option>{services.map(s=><option key={s.slug}>{s.name}</option>)}</select></label>
     {!extra&&<label>{enquiryFormCopy.bookingReference}<small>{enquiryFormCopy.optional}</small><input name="Booking reference" maxLength={40}/></label>}
     <label className="full">{enquiryFormCopy.message}<textarea name="Message" rows={4} required maxLength={800}/></label>
     </div>
     <label className="save-option"><input type="checkbox" required/>{enquiryFormCopy.iAgreeToUseMy}<Link href="/privacy">{enquiryFormCopy.privacyPolicy}</Link></label>
     <button className="button ink" type="submit"><Icon name="mail" size={17}/>{enquiryFormCopy.openEmailDraft}</button>
     <p className="form-helper">{enquiryFormCopy.yourEmailAppOpensWith}</p>
     {draft&&<div className="form-ready" role="status"><strong>{enquiryFormCopy.draftPrepared}</strong><p><a href={draft.email}>{enquiryFormCopy.openEmailAgain}</a>{enquiryFormCopy.or}<a href={draft.whatsapp} target="_blank" rel="noopener noreferrer">{enquiryFormCopy.continueInWhatsapp}</a>{enquiryFormCopy.separator}</p></div>}
 </form>
}
