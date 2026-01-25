// import React, { Children } from "react"
import SideNav from "../ui/dashboard/sidenav"
import React from "react"

// Render all the cotnent inside dashboard folder and share UIs in all under the /dashboard page 
// for creating shared layout among many pages 
const DashboardLayout = ({children}: {children: React.ReactNode}) => {
    return(
        <div className="flex h-screen bg-white flex-col md:flex-row md:overflow-hidden">
        <div className="w-full flex-none md:w-64">
          <SideNav />
        </div>
        <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
      </div>
    )
}

export default DashboardLayout