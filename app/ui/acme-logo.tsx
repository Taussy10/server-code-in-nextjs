import { Globe2Icon } from 'lucide-react';
// import { lusitana } from '@/app/ui/fonts';

export default function AcmeLogo() {
  return (
    <div
    // ${lusitana.className}
      className={` flex flex-row items-center leading-none text-white`}
    >
      <Globe2Icon className="h-12 w-12 rotate-[15deg]" />
      <p className="text-[44px]">Acme</p>
    </div>
  );
}