'use client';

import { Search, SearchIcon  } from 'lucide-react';
import { useSearchParams, usePathname, useRouter } from 'next/navigation'
// const { replace } = useRouter();
import { useDebouncedCallback } from 'use-debounce'

export default function SearchPage({ placeholder }: { placeholder: string }) {
  // get the current path name
  const pathname = usePathname()
  const { replace } = useRouter();
  // will return the queries of URL/page
  const searchParams = useSearchParams()


  // We will have params name term
  // add the deboucning hook cause we don't want send request to server
  // for every key stroke... related to event object in onChange function
  //   



  const debounced = useDebouncedCallback(
    // you can't store function inside the function 
    // so use short hand 
    (term: string) => {
      console.log("TERM :", term);

      const params = new URLSearchParams(searchParams)
      // in the page we set the query: page=1
      params.set('page', '1');

      // if I get any text from searchInput then 
      if (term) {
        // for modifying params it the URL key:query and value:term 
        params.set('query', term)
      } else {
        // for removing key and by that value will remove
        params.delete('query')
      }
      // Now we are replacing(from /footbar to /footbar?query=term btw we don't remove the URL then add the URL )
      //  the URL so, that we can adding the query too 
      // get the currentpath name then add query that's it: 'dashboard/invoice'
      // saved inside the param.set() then replace with old URL(without any query): query=term
      // This is how you replace URL with reloading the page called client side navigation
      // the serach.tsx goal is to update the url of invoices page with queries without reloading

      // btw why used params.toString ? cause searchParams props are hidden so, have to use  params.toString() to get both key + value 
      //  cause params.get('query-key') are just use get value from query-key
      replace(`${pathname}?${params.toString()}`);



    }
    ,
    1000,

  )




  return (
    <div className="relative flex flex-1 shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        className=" text-black peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
        placeholder={placeholder}
        // Let me explain you lil bit: 
        // 1. input is speical field in which you can write text
        // 2. Whatever we write in input changes as you type 
        // 3. so, have to use onChange function that takes params e
        // 4. e params contains all the event happening with input tag
        // 4. by e.target.value we can access the value input field 

        // btw add debouncing affect cause you don't want trigger 
        // event again and again.. it will lead to browser load

        // btw on what basis we are serching aka filtering the item ? 
        // for that yu have to see in tabl.tsx in which we have fetchFilteredInvoices functiont that filters 
        // on the basis of name, amount status etc see in data.ts fetchFilteredInvoices       
        onChange={(e) => debounced(e.target.value)}
        // for saving the value... I think in React we used to useState
        // If you're using state to manage the value of an input,
        //  you'd use the value att
        // by using defalut value this means the native input
        //  will manage its own state

        defaultValue={searchParams.get('query')?.toString()}
      />
      <Search className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
      
    </div>
  );
}