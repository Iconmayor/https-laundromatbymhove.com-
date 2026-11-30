import {z} from 'zod';
import { services, bookingValidation, bookingFormCopy, conditionalCopy } from '@/content/site';
export function localDate(){const parts=new Intl.DateTimeFormat('en',{timeZone:'Africa/Lagos',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(name=>parts.find(part=>part.type===name)?.value).join('-');}
export const bookingSchema = z.object({
  name:z.string().trim().min(2,bookingValidation.name).max(100),
  phone:z.string().trim().min(7,bookingValidation.contactNumber).max(26).regex(/^\+?[\d\s()\-]{7,26}$/,bookingValidation.phone),
  service:z.string().refine(s=>services.some(v=>v.slug===s),bookingValidation.service),
  address:z.string().trim().min(5,bookingValidation.address).max(300),
  date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/,bookingValidation.date).refine(s=>{const value=new Date(s+'T00:00:00Z');return Number.isFinite(value.getTime())&&value.toISOString().slice(0,10)===s},conditionalCopy.booking.invalidDate).refine(s=>s>=localDate(),bookingValidation.futureDate),
  time:z.enum([bookingFormCopy.morning,bookingFormCopy.afternoon,bookingFormCopy.evening,bookingFormCopy.flexible]),
  notes:z.string().trim().max(600,bookingValidation.notes).optional()
});
export type Booking = z.infer<typeof bookingSchema>;
export function bookingSummary(booking: Booking) {
  const message = conditionalCopy.booking.message;
  const service = services.find(item => item.slug === booking.service)?.name;
  return [
    message.opening + service + '.',
    message.name + booking.name,
    message.phone + booking.phone,
    message.address + booking.address,
    message.preferred + booking.date + ' (' + booking.time + message.timezone,
    booking.notes ? message.notes + booking.notes : '',
  ].filter(Boolean).join('\n');
}
