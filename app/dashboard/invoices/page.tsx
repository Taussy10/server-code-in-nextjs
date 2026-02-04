import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/invoices/table';
import { CreateInvoice } from '@/app/ui/invoices/buttons';
import { lusitana } from '@/app/ui/font';
import { InvoicesTableSkeleton } from '@/app/ui/skeleton';
import { Suspense } from 'react';
import { fetchInvoicesPages } from '@/app/lib/data';

// You have to write props in curlies then write by color(:) write your types

export default async function InvoicesPage({ searchParams, }: {
  searchParams: Promise<{
    // query is page the thing you search in input 
    query: string;
    // the page number
    page: string;
    // current page is the current page number
  }>
}) 

{
  
  const params = await searchParams;
  const query = params.query || ''
  // if didn't get param.page then will get 1
  const currentPage = Number(params.page) || 1;
// console.log("SearchParams :", params.page);

// console.log("Value from invoices.tsx :", params, query , currentPage)
console.log("QUery: :", query)

// This takes query
const totalPages = await fetchInvoicesPages(query)


  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
      {/* pass the query and current page */}
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}