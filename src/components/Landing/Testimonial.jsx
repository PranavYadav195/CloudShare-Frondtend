import React from 'react'
import { assets } from '../../assets/assets'

function Testimonial() {
  const Testimonial=[
    {
      name:"John Doe",
      image:assets.JohnDoe,
      feedback:"CloudShare has transformed the way I manage and share my files. The intuitive interface and robust security features give me peace of mind knowing my data is safe. Highly recommended!"
    },
    {
      name:"Jane Smith",
      image:assets.JohnDoe,
      feedback:"As a freelancer, CloudShare has been a game-changer. I can easily share large files with clients without worrying about email limitations. The collaboration tools have also improved my workflow significantly."   
    },{
      name:"Michael Johnson",
      image:assets.JohnDoe,
      feedback:"CloudShare's seamless integration with my devices allows me to access my files anytime, anywhere. The user-friendly design and reliable performance make it my go-to file-sharing solution."
    }
  ]
  return (
          <div className='py-20 bg-white overflow-hidden'>
                 <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className='relative'>
                          <div className='text-center'>
                            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                                 Trusted By Professional world wide
                            </h2>
                            <p className='mt-4 max-w-3xl mx-auto text-xl text-gray-500'> See What our users have to say about cloudhsare</p>
                          </div>
                          <div className='mt-16 grid gap-8 lg:grid-cols-3'>
                            {
                              Testimonial.map((user,items)=>{
                                   return(
                                      <div >
                                          <img src={user.image} alt="" />
                                      </div>
                                   )
                              })
                            }
                          </div>
                     </div>
                 </div>
          </div>
  )
}

export default Testimonial