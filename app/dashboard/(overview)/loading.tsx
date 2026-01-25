import DashboardSkeleton from "../../ui/dashboard/skeleton"
// loading.tsx is special file that allows you to create suspense page

// but why does SideNav didn't hide ? cause it is in a layout,
//  and layouts are not replaced by loading.tsx
// why ? It's a feature of NextJS.
//  whatever you write in layout it won't get replace by loading.tsx

const Loading = () => {
  return (
    <div>
        {/* There is one problem? what's that ?
        Dashboard skeleton will apply on customers and invoices pages too
        , but we want to apply it only on dashboard pages so, what to do ?
        use RouteGroups? create an (overview) folder and add page.tsx + loading.tsx
        then it will work on page.tsx(of dashboard folder)
        // now you can say page is in (overview) so, won't it lead to /overview page
        // naah, cause RouteGroups are for developers, helps developers organizing the code base,
        //  it won't affect on site(URL)
        */}
        <DashboardSkeleton />
        {/* <p className=" text-black textbold">Loading...</p> */}
        </div>
  )
}

export default Loading