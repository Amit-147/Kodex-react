import { useState } from "react"
import { Outlet } from "react-router"
import Sidebar from "../general/sidebar"
import Navbar from "../navbar/navbar"

const Layout = () => {
  const [toggleSidebar, setToggleSidebar] = useState(true)
  return (
    <div className='flex'>
      {toggleSidebar && <Sidebar />}
      <div className='w-full'>
        <Navbar setToggleSidebar={setToggleSidebar} />
        <div className='bg-[#ccced5] min-h-[calc(100vh-4rem)] p-12 text-2xl'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout
