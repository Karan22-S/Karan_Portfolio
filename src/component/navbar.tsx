
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useState,useEffect } from 'react';
import { useRef } from 'react';



useGSAP(()=>{
    gsap.from(".first",{
      x:-30,
      y:150,
      opacity:0,
      duration:1,
      delay:0.5,
      stagger:0.2

    })
    gsap.from(".second",{
      x:300,
      
      opacity:0,
      duration:2,
      delay:0.5,
      

    })

  
    

   
})


 
  const [state,setstate]=useState(0)
  // var tl=gsap.timeline()
 

    
  useEffect(() => {
   
   if(state)
   {
     
 var tl=gsap.timeline()
    tl.to(".full",{
      right:0,
      duration:0.6
    })
    tl.from(".full button",{
      x:100,
      duration:0.5,
      stagger:0.1,
      opacity:0
    })
    tl.from(".full i",{
      opacity:0
    })
    console.log("second part")
    
    
    
   }
   else{
     var tl=gsap.timeline()
    tl.to(".full",{
      right:-200,
      duration:0.8
    })
    
    
    
    
   }
   
    
  }, [state]);

 
 export default function Navbar()
 {

  return(
    <>

     {/* <div className='w-[200px] h-[500px]   top-0 right-[-200px] z-1000 fixed backdrop-blur-md bg-[#050e37]/60 flex flex-col gap-5 justify-center px-8 overflow-hidden full'>
          <a href="#home" >
                    <button className="cursor-pointer text-2xl text-white" onClick={()=>setstate(0)} >Home</button>
                    </a>
                    <a href="#about">
                    <button className="cursor-pointer text-2xl text-white" onClick={()=>setstate(0)} >About</button>
                    </a>
                    <a href="#protfolio">
                    <button className="cursor-pointer text-2xl text-white" onClick={()=>setstate(0)} >Protfolio</button>
                    </a>
                    <a href="#contact">
                    <button className="cursor-pointer text-2xl text-white" onClick={()=>setstate(0)} >Contact</button>
                    </a>
        <div><i className="ri-close-large-line absolute top-10 right-8 bg-white rounded-[50%] px-[6px] py-[0.5px] font-bold text-[20px] cursor-pointer" onClick={()=>setstate(0)} ></i></div>

      </div>
 */}


      
{/* 
     <div className="h-[80px] w-[100px]  fixed top-0 left-0 opacity-100  backdrop-blur-md bg-[#050e37]/60 z-[100]" >
          
         
            <div className=" h-full  w-full   sm:flex sm:justify-end   ">
                <div className="   p-4 m-2 pr-8 text-white  hidden  sm:gap-7">
                  <a href="#home" >
                    <button className="cursor-pointer">Home</button>
                    </a>
                    <a href="#about">
                    <button className="cursor-pointer">About</button>
                    </a>
                    <a href="#protfolio">
                    <button className="cursor-pointer">Protfolio</button>
                    </a>
                    <a href="#contact">
                    <button className="cursor-pointer">Contact</button>
                    </a>
                </div> */}

                   {/* namelogo */}
                  {/* <div className='  block absolute top-5 left-10 shadow-[0_0_30px_#a855f7] '>
                 {/* <h2 className='text-2xl text-white bg-transparent'>Karan</h2> */}
                 {/* <img src={karanlogo2} alt="" className='bg-transparent text-white' /> */}
                 {/* </div> */} 
                
                
                {/* <div className=' sm:hidden   fixed right-5 sm:px-10 '>
                  <i className="ri-menu-2-line text-white text-2xl font-bold cursor-pointer" onClick={()=>setstate(1)}></i>
                </div>
              
                 
            </div>
        </div>  */}  



           <div className='h-[100px] w-full bg-red-400'>

           </div>













            </> 

                  )

     
  
  }