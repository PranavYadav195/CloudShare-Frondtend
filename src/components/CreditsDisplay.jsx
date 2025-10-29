import { CreditCard } from 'lucide-react'
import React from 'react'

function CreditsDisplay({credits}) {
  return (
       <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full text-blue-500">
         <CreditCard />
         <span className='font-medium'>{credits}</
         span>
         <span className='texxt-xs'>Credits</span>
       </div>
  )
}

export default CreditsDisplay