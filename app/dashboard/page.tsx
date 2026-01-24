import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/font';
import { fetchCardData, fetchCustomers, fetchFilteredCustomers, fetchInvoiceById, fetchInvoicesPages, fetchLatestInvoices, fetchRevenue } from '../lib/data';

 
export default async function DashboardPage() {
  // You might that it works fine we are fetching everything
  // but problem is that we are fetching one by one - you know naa JS 
  // code executes line by line so, each request blocks the next one -till
  const revenue = await fetchRevenue()
  const latestInvoices = await fetchLatestInvoices()
  // whatever value will be returned I did destrcuture them to use each value one by one
  // otherwise had to cardData.numberOfCustomers

  const {totalPaidInvoices, numberOfCustomers, numberOfInvoices, totalPendingInvoices} = await fetchCardData()
  const invoicesPages = await fetchInvoicesPages('')
  // const invoicebyId = await fetchInvoiceById()
  const customers = await fetchCustomers()
  const filteredCustomers = await fetchFilteredCustomers('')

  // console.log("Card-Data :", cardData)
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* <Card title="Collected" value={totalPaidInvoices} type="collected" /> */}
        <Card title="Collected" value={totalPaidInvoices} type="collected" />
        <Card title="Pending" value={totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
        <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <RevenueChart revenue={revenue}  />
        <LatestInvoices latestInvoices={latestInvoices} />
      </div>
    </main>
  );
}