import React, { useEffect } from 'react'
import DashboradLayout from '../layout/DashboradLayout'
import { useAuth } from '@clerk/clerk-react'

function Dashboard() {
  const{getToken}=useAuth();
  useEffect(()=>{
    const displayToken=async()=>{
      const token=await getToken();
      console.log(token);
    }
    displayToken();
  },[])
  return (
   <>
      <DashboradLayout activemenu="Dashboard">
      <div>
        Dashboard Content
      </div>
    </DashboradLayout>
   </>
  )
}

export default Dashboard