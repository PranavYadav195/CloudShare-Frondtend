import { useUser } from '@clerk/clerk-react';
import React from 'react'
import Navbar from '../components/Navbar';
import SideMenu from '../components/SideMenu';

function DashboradLayout({children,activemenu}) {

  const {user}=useUser();
  return (
    <div>
      {/* Navbar component goes here */ }
      <Navbar activemenu={activemenu} />
      {
        user && (
           <div className="flex">
             <div className='max-[1080px]:hidden'>
              {/*  sidemenu goes here ?*/}
              <SideMenu activemenu={activemenu} />
             </div>
             <div className='grow mx-5'>{children}</div>
           </div>
        )
      }
    </div>
  )
}

export default DashboradLayout