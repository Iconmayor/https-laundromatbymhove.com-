import { bookPageCopy, metadataCopy } from '@/content/site';
import type {Metadata} from 'next';
import {site} from '@/lib/siteConfig';
import BookingPageForm from '@/components/sections/BookingPageForm';
import {Intro} from '@/components/sections/Editorial';

export const metadata:Metadata={...metadataCopy.booking,alternates:{canonical:site.url+'/book'}};
export default function Book(){return <>
  <Intro title={bookPageCopy.bookA} accent={bookPageCopy.pickup} text={bookPageCopy.arrangeLaundryPickupOrAsk} eyebrow={bookPageCopy.arrangeAService} model="bucket"/>
  <section className="section theme-pearl"><div className="shell booking-layout"><div data-reveal><h2>{bookPageCopy.tellUsWhat}<em>{bookPageCopy.needsCare}</em></h2><p className="lead">{bookPageCopy.fillInYourAddressAnd}</p></div><BookingPageForm saveEnabled={!!(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY)}/></div></section>
 </>}
