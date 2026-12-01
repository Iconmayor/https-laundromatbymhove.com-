import { notFoundCopy } from '@/content/site';
import Link from 'next/link';
import {Intro} from '@/components/sections/Editorial';
export default function NotFound(){return <Intro eyebrow={notFoundCopy.pageNotFound} title={notFoundCopy.thisPageIs} accent={notFoundCopy.inTheWash} text={notFoundCopy.returnHomeOrExploreOur} model="white-shirt" actions={<Link className="button ink" href="/">{notFoundCopy.returnHome}</Link>}/>}
