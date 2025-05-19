"use client";

import Image from "next/image";
export default function Membership() {
  const images = [
    "/assets/images/businessimage.png",

  ];

  const data = {
    cardimage:['/assets/img/Frame 1171280303.png','/assets/img/Lead image.png','/assets/img/Frame 1171280303.png'],
    cardHeading:['Earn Rewards','Lead the switch to Aluminium', 'Amplify Your Brand'],
    cardPara:['Every can recycled earns your business valuable points, redeemable for eco friendly essentials that transform the way you operate.',

    
      'Promote the smart, sustainable choice. Aluminum cans are not only infinitely recyclable but also represent forward-thinking practices that speak to today’s eco-savvy consumers.',
      'Connect with like-minded individuals through exclusive events, workshops, and community programs designed to inspire and educate.'
    ],
    cardPara2:['From biodegradable cutlery and reusable cups to sustainable office supplies, these products are crafted to reduce your environmental impact and inspire change at every level',
      'Show your customers that you’re championing a waste-free future',
      'Earn points for participating in these activities and redeem them for exciting goodies from the Recall Store.'
    ]

  }

  return (
    <div className="container_custom mx-auto">
      <div className="flex flex-col gap-10 text-black ">
        <div className="flex gap-[10px] justify-center items-center">
          <div className="w-[184px] border-2 border-black" />
          <Image src="/assets/img/mage_stars-a-fill.svg" alt="mage_stars" width={24} height={24} />
          <span className="font-bold text-[1.5rem] md:text-[2.75rem] text-[#625F5F] whitespace-nowrap">Membership Benefits</span>
          <Image src="/assets/img/mage_stars-fill.svg" alt="mage_stars-fill" width={24} height={24} />

          <div className="w-[184px] border-2 border-black" />
        </div>

        {/* <div className="flex justify-center flex-col md:flex-row gap-6 lg:gap-9 p-4 lg:p-10 bg-[#B0DDF5] rounded-[20px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]">
          <div className="w-full md:max-w-[357px] gap-2">
            <div>
              <Image src="/assets/img/Frame 1171280303.png" alt="Frame 0303" width={397} height={240} className="w-full h-auto" />
            </div>

            <div className=" flex flex-col  w-[360px] rounded-b-[20px] p-5 bg-white">
              <span className="flex justify-center items-center font-bold text-[#625F5F] text-[18px] md:text-[24px]">Earn Rewards</span>
              <p className="font-gotham-book flex justify-center items-center">
                Every can recycled earns your business </p>
                
                <p className="font-gotham-book flex justify-center items-center">valuable points,redeemable for eco friendly </p>
                
                <p className="font-gotham-book flex justify-center items-center"> essentials that transform the way
                you </p>
                <p className="font-gotham-book flex justify-center items-center"> operate.</p>
                
                <p className="font-gotham-book flex justify-center items-center">  From biodegradable cutlery and reusable </p>
                <p className="font-gotham-book flex justify-center items-center">   cups to
                sustainable office supplies, these </p>

               <p className="font-gotham-book flex justify-center items-center">    products are crafted to
                reduce your </p>
                
                <p className="font-gotham-book flex justify-center items-center">    environmental impact and inspire change at </p>
                <p className="font-gotham-book flex justify-center items-center">     every
                level.</p>
           
            </div>
          </div>

          <div className="w-full ">
            <div>
              <Image src="/assets/img/Lead image.png" alt="Lead image" width={397} height={240} className="w-full h-auto" />
            </div>
            <div className="  flex flex-col rounded-b-[20px] p-5 bg-white">
              <div className="">
              <span className="flex justify-center pb-4 items-center font-bold text-[#625F5F] text-[18px] md:text-[24px] whitespace-nowrap">Lead the switch to Aluminium</span>
              <p className="font-gotham-book flex justify-center text-center items-center">
              Promote the smart, sustainable choice.</p>

<p className="font-gotham-book flex justify-center text-center items-center">Aluminum cans are not only infinitely </p>
<p className="font-gotham-book flex justify-center text-center items-center">recyclable but also represent forward-</p>
<p className="font-gotham-book flex justify-center text-center items-center">thinking practices that speak to today’s eco-</p>
<p className="font-gotham-book flex pb-4 justify-center text-center items-center">savvy consumers.</p>

<p className="font-gotham-book flex justify-center text-center items-center">Show your customers that you’re</p>
 <p className="font-gotham-book flex justify-center text-center items-center">championing a waste-free future.</p>
 </div>
            </div>
          </div>

          <div className="w-full md:max-w-[357px]">
            <div>
              <Image src="/assets/img/Frame 1171280303.png" alt="Frame 0303" width={397} height={240} className="w-full h-auto" />
            </div>
            <div className="  flex flex-col gap-4 rounded-b-[20px] p-5 bg-white">
              <span className="flex justify-center items-center text-[#625F5F] font-bold text-[18px] md:text-[24px]">
                Earn Rewards
              </span>
              <p className="font-gotham-book flex justify-center items-center">
                Every can recycled earns your business valuable points,
                redeemable for eco friendly essentials that transform the way
                you operate. From biodegradable cutlery and reusable cups to
                sustainable office supplies, these products are crafted to
                reduce your environmental impact and inspire change at every
                level.
              </p>
            </div>
          </div>
        </div> */}




{/* <div className=' flex-wrap sm:p-10 p-1 flex md:flex-row flex-col gap-y-[29px] justify-between items-center bg-[#B0DDF5] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]'> */}

<div className=' grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3  sm:p-10 p-6 gap-[29px]  items-center bg-[#B0DDF5] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]'>
  {
data.cardimage.map((image, index) => (
        <div key={index} className='w-full max-w-[420px] flex flex-col items-center justify-center mx-auto md:mx-1 my-1 md:my-0'>
          <Image
           src={image}
            alt='img'
            height={288}
            width={420} 
            className='rounded-t-[20px]'
            />
          
            <div className=' flex flex-col p-[20px] max-w-[400px] md:min-h-[320px] bg-white rounded-b-[20px] gap-[16px]'>
                 <p className='sm:text-[1.5rem] text-[1.25rem]  items-center text-center text-[#625F5F] font-[700] '>{data.cardHeading[index]}</p>
          <p className='font-gotham-book text-center  font-[400] text-[0.875rem] md:text-[1rem]'> {data.cardPara[index] } <br /> <br />{data.cardPara2[index] } </p>
            </div>
         
        </div>
      ))}

            </div>

      </div>
    </div>
  );
}






// "use client";

// import React, { useEffect, useState } from 'react'
// import Download from '@/components/smallcomponents/Download';
// import Image from 'next/image';
// import Divider from '@/components/smallcomponents/divider';
// import MembershipBenifitCard from '@/components/smallcomponents/MembershipBenifitCard';


// const images = [
//     "/assets/images/businessimage.png",

//   ];
//   const data = {
//     cardimage:['/assets/images/benefit1.png','/assets/images/benefit2.png','/assets/images/benefit3.png'],
//     cardHeading:['Earn Rewards','Lead the switch to Aluminium', 'Amplify Your Brand'],
//     cardPara:['Every can recycled earns your business valuable points, redeemable for eco friendly essentials that transform the way you operate.',


//       'Promote the smart, sustainable choice. Aluminum cans are not only infinitely recyclable but also represent forward-thinking practices that speak to today’s eco-savvy consumers.',
//       'Connect with like-minded individuals through exclusive events, workshops, and community programs designed to inspire and educate.'
//     ],
//     cardPara2:['From biodegradable cutlery and reusable cups to sustainable office supplies, these products are crafted to reduce your environmental impact and inspire change at every level',
//       'Show your customers that you’re championing a waste-free future',
//       'Earn points for participating in these activities and redeem them for exciting goodies from the Recall Store.'
//     ]

//   }
// const Business = () => {
//     const [currentIndex, setCurrentIndex] = useState(0);
//         const [fade, setFade] = useState(true)
    
//         useEffect(() => {
//             const interval = setInterval(() => {
//               setFade(false)
//               setTimeout(() => {
//                 setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
//                 setFade(true)
//               }, 500);
             
//             }, 3000); 
        
//             return () => clearInterval(interval);
//           }, []);
//   return (
//     <div className="mx-auto max-w-[1440px]   " >
//     <div className=" inset-0  bg-gradient-to-b from-[rgba(247,252,255,0.50)] to-[rgba(118,198,236,0.50)] bg-cover  max-w-[1440px] px-[20px] -mt-[100px]z-0  ">
              
            
//                <div className="max-w-[1327px] flex justify-center mx-auto  -mt-[105px] ">
//                 <div className=" flex md:flex-row  flex-col mt-[150px] max-w-[1327px] justify-center gap-[80px] backdrop-blur-[12px] mb-[46.6px]  ">
                
//                       <div className=" order-3 sm:order-1 max-w-[590px] md:px-[40px] md:py-[20px] px-[20px] py-[24px]  flex flex-col md:gap-[28px] gap-[20px] ">
//                       <h1 className="  md:text-[44px] text-[20px] font-[700] text-[#625F5F]  leading-[120%] shadow-[0px 1px 1px rgba(255, 255, 255, 0)]">Recall For Businesses</h1>
//                        <p className=" md:text-[20px] text-[14px]  font-[400] leading-[150%]">Make a lasting impact on the environment and your brand
//  by joining Recall’s Business Membership. <br /> <br />

// Together, we’ll drive a future where sustainability is a shared commitment, with your business leading the way.</p>
                      
//                        <div className=" flex flex-col mx-[30px] md:gap-[3px] gap-[8px] ">
//     <h4 className="  md:text-[20px] text-[12px] font-[500] leading-[150%] w-fit" >Download Recall App </h4>
//      <Download/>
//   </div> 
                      
//                        </div> 
                 
//                      <div className=" hidden order-2 sm:flex flex-1 min-w-0 flex-grow "></div>
                    
//                     <div className=" order-1 md:order-3  p-[12px] border-gray-400/50 border-[1px] rounded-[24px] bg-white/50 shadow-[0px_3.891px_3.891px_rgba(0,0,0,0.25)] backdrop-blur-[12px]">  
//                       <Image 
//                       src={images[currentIndex]}
//                       height={300}
//                       width={588}
//                       alt="img"
//                       className={`transition-opacity duration-500 ${fade ? "opacity-100": "opacity-50"}`}
//                       />
//                     </div>
//                    </div>
//                 </div>
//            </div>
//         <div className="flex md:flex-row flex-col max-w-[1360px] p-[60px] justify-between mb-[120px]  ">
//              <div className="flex order-2 md:order-1  max-w-[656px] gap-[28px] flex-col justify-start items-start]">
                               
//                                      <h1 className="text-[#625F5F] max-w-[579px] font-[700] md:text-[44px] text-[24px] md:leading-[120%] leading-[150%]  ">How It Works</h1>
                                 
//                                  <p className=" font-[400] max-w-[579px] md:text-[20px] text-[16px]   leading-[150%]  ">With a custom-branded aluminum can recycling bin at your facility, you’ll empower your customers to make eco-conscious choices while enjoying their favorite beverages. <br /> <br />

// Your business gains visibility as a sustainability champion, while you play an essential role in building a cleaner, greener community.</p>
                               
//              </div>
                            
//         <div className="bg-[#fff] order-1 md:order-1 rounded-[20px]">
//                                   <Image
//                                   src='/assets/images/rush.png'
//                                   width={596}
//                                   height={336}
//                                   alt="img"
//                                   className="p-[10px]"
//                                   />
//          </div>
//         </div>

//           <div className='flex flex-col gap-[40px] max-w-[1360px]'>
//             <div className='flex  mx-auto justify-between items-center gap-[10px] max-w-[928px]'>
//               <Divider/> 
              
//                 <Image
//                 src='/assets/icons/mage_stars-a-fill.png ' 
//                 width={24}
//                 height={24}
//                 alt='starimg'
//                 />
//                 <h1 className='text-[#625F5F]  whitespace-nowrap md:text-[44px] text-[24px]  font-[700]'>Membership Benefits</h1>
//                 <Image
//                 src='/assets/icons/mage_stars-a-fill.png' 
//                 width={24}
//                 height={24}
//                 alt='starimg'
//                 />
//                 <Divider/>
//             </div>
//             <div className=' max-w-full p-10 flex md:flex-row flex-col gap-y-[29px] justify-between items-center bg-[#B0DDF5] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]'>
//              <MembershipBenifitCard data={data}/>  

//             </div>
//           </div>

//            <div className='flex gap-[20px] p-[20px] max-w-[1320px] mt-[60px]  '>
//             <div className='hidden md:flex'>
//             <Image
//               src='/assets/icons/membershippic.png'
//               height={464}
//               width={500}
//               alt='contactus'
//               className='rounded-[20px]'
//              />
//             </div>
//              <div className='flex flex-col  py-10  md:px-[100px] px-5  text-white max-w-[836px] min-w-[368px] gap-6 bg-[#89CEF0] rounded-[20px]'>
//                  <div className='flex flex-col gap-3 md:items-start items-center   md:mx-[50px] '>
//                    <h1 className='md:text-[36px] text-[24px]  font-[700] leading-[150%]'>Contact Us</h1>
//                    <p className='md:text-[20px]  text-[14px] font-[500] leading-[150%]'>Reach out to join Recall Revolution</p>
//                  </div>
                
//                   <form className='flex flex-col md:mx-[50px]  gap-[16px] max-w-[520px]'>
//                        <div className='flex md:flex-row flex-col justify-between  '>
//                           <div className='flex flex-col gap-3'> 
//                             <label className='font-[500] text-[16px] leading-[150%]' htmlFor="firstname">First Name</label>
//                              <input  className=' bg-[rgba(255,255,255,0.30)] outline outline-[1px] outline-white rounded-[5px] h-10'
//                              type="text" name='firstname'  />
//                           </div>
//                           <div className='flex flex-col gap-3'> 
//                             <label className='font-[500] text-[16px] leading-[150%]' htmlFor="lastname">Last Name</label>
//                              <input  className=' bg-[rgba(255,255,255,0.30)] outline outline-[1px] outline-white rounded-[5px] h-10'
//                              type="text" name='lastname'  />
//                           </div>
//                        </div>
//                        <div className='flex flex-col gap-3'> 
//                             <label className='font-[500] text-[16px] leading-[150%]' htmlFor="businessname">Business Name</label>
//                              <input  className=' bg-[rgba(255,255,255,0.30)] outline outline-[1px] outline-white rounded-[5px] h-10'
//                              type="text" name='businessname'  />
//                           </div>
//                           <div className='flex flex-col gap-3'> 
//                             <label className='font-[500] text-[16px] leading-[150%]' htmlFor="Phone">Phone</label>
//                              <input  className=' bg-[rgba(255,255,255,0.30)] outline outline-[1px] outline-white rounded-[5px] h-10'
//                              type="text" name='Phone'  />
//                           </div>
//                           <div className='flex flex-col gap-3'> 
//                             <label className='font-[500] text-[16px] leading-[150%]' htmlFor="Email">Email</label>
//                              <input  className=' bg-[rgba(255,255,255,0.30)] outline outline-[1px] outline-white rounded-[5px] h-10'
//                              type="email" name='Email'  />
//                           </div>
//                         <button className='text-[#625F5F] p-5  mt-4  rounded-[10px] font-[500] leading-[120%]   text-[20px] bg-white '>Submit</button>
//                   </form>
               
//              </div>


//            </div>
        
//               <div className='flex md:mx-[40px] mx-[20px] flex-col gap-[80px] rounded-[40px] py-[40px] px-[24px] bg-[#EDF7FD] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] mt-[60px]'>
//                       <div className="flex  md:flex-row flex-col md:gap-0 gap-[12px] ">
//                          <div className=" flex flex-col  max-w-[645px]">
      
//                           <h1 className=' md:text-[60px]  text-[32px]  font-[700]'>Sustainable Supplies</h1>
//                           <p className="md:text-[20px]  text-[14px] font-[400]">Unlock exclusive perks and create lasting impact as a business</p>
//                          </div>
//                          <div className="flex-1"> </div>
//                          <div className="md:text-[20px]  text-[12px] font-[700] md:flex flex-col items-end justify-end "> 
//                            <p>store.recallearth.ae</p>
//                            </div>
                         
//                       </div>
//                       <div className=" relative flex md:gap-[24px]  gap-[28px] md:flex-row flex-col ">
//                       <div  className="flex flex-col  items-center"> 
//                        <Image src='/assets/images/frame 261.png'
//                          height={280}
//                          width={280}
//                          alt="img"
//                          layout="responsive"
//                        />
//                        <p className="font-[700] text-[24px] rotate-[-5deg] whitespace-nowrap text-center">Plastic Free Packaging</p>
//                       </div>
//                       <div   className="flex flex-col  items-center" > 
//                        <Image src='/assets/images/frame26.png'
//                          height={480}
//                          width={280}
//                          alt="img"
//                           layout="responsive"
//                        />
//                        <p className="font-[700] text-[24px] rotate-[-1deg] text-center ">Eco-friendly Tableware</p>
//                       </div>
//                       <div   className="flex flex-col  items-center" > 
//                        <Image src='/assets/images/Frame 58.png'
//                          height={288}
//                          width={280}
//                          alt="img"
//                            layout="responsive"
//                        />
//                        <p className="font-[700] text-[24px]  rotate-[-5deg] text-center whitespace-normal break-words">Sustainable Gifts & <br />
//                        Stationary</p>
//                       </div>
//                       <div   className="  flex flex-col  items-center" > 
//                        <Image src='/assets/images/Frame 262.png'
//                          height={280}
//                          width={280}
//                          alt="img"
//                           layout="responsive"
//                        />
//                        <p className="font-[700] text-[24px] rotate-[5deg] text-center">Bio-degradable Bags</p>
                       
//                       </div>
//                       <button className="md:absolute md:mt-0 mt-[56px] bottom-[54.53px] right-[124.5px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]
//                          bg-[#89CEEF] text-white py-[12px] px-[20px] md:text-[32px]   text-[20px] font-[700] rounded-[10px]">
//                             Visit Recall Store </button>
//                          </div>
//                     </div>

//                 <div className="  md:mx-[40px] mx-[20px] md:px-[80px]  md:py-[40px]  rounded-[40px]  py-[41px] px-[20px] flex md:flex-row flex-col md:gap-0 gap-[132px]  justify-between items-center max-w-[1360px] inset-0 bg-cover  bg-center  bg-no-repeat 
//                        bg-[url('/assets/images/Frame%20background.png')]  my-[120px] ">
//                             <div className="max-w-[628px] flex flex-col md:items-start items-center md:gap-[40px] gap-[24px] ">
                              
//                                 <h1 className="md:text-[40px] text-[24px] font-[700] text-[#3C3E3F]">Make Every Can Count.</h1>

//                                 <p className="md:text-[24px] text-[16px] font-[400] text-[#3C3E3F]">Become a Recall Business Member and show your
//                                customers that every can counts and every choice matters. <br /> <br />

//                                      Together, let’s redefine what’s possible for a sustainable
//                                          future.</p>      
//                                          <div className='h-[1px] w-[326px] border-t-[1px]   '></div> 
//                              <div className='bg-white/50 py-3 px-5 rounded-[20px]'>
//                              <button className='text-[16px] font-[500] bg-white py-1 px-5 rounded-[20px]'>Contact Us</button>
//                               </div>
                              
//                                 </div>
                        
                               
//                         <div >
//                            <Image
//                            src='/assets/logos/biglogowhite.png'
//                            width={188}  
//                            height={187}
//                            alt="img"
                          
//                            />
                           
//                         </div>
                      
                     
//                         </div>

//             </div>
//   )
// }

// export default Business