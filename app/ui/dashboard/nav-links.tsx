'use client'
// cause usePathname() is React Hook that works on client(browser)
import {
  // UserGroupIcon,
  GroupIcon,
  HomeIcon,
  // DocumentDuplicateIcon,
  CopyIcon
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  {
    name: 'Invoices',
    href: '/dashboard/invoices',
    icon: CopyIcon,
  },
  { name: 'Customers', href: '/dashboard/customers', icon: GroupIcon },
];

export default function NavLinks() {
  // return the current path: /dashboard
  // gonna use it for telling user that you are on this page: basically toggling so gonna use clsx library
  const pathname = usePathname()
  // console.log("Pathname :", pathname);

  return (
    <>
      {links.map((link) => {
        // console.log("link :", link)
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3"
          >
            <LinkIcon className="w-6 " color='black' />
            <p className={
              // if pathname is truthy value actually it will return string and is always true
              // so, know the href value of this site then compare with pathname(that will return current pathname)
              ` ${pathname === link.href ? 'text-blue-500 font-bold' : ' text-gray-300  font-semibold'} hidden md:block text-black`


            }>{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}