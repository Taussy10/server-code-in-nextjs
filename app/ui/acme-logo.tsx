import { lusitana } from './font';
import {Globe} from 'lucide-react'
export default function AcmeLogo() {
  return (
    <div
      className={` flex flex-row items-center leading-none text-white`}
    >
        <Globe  className='rotate-15' size={30}   />
      <p className={`${lusitana.className} h-12 w-12  text-[44px]`}>Acme</p>
    </div>
  );
}