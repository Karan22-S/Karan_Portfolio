import { useState } from "react"
import Project from "./Project"
import Certificates from "./Certificates"
import TechStack from "./TechStack"
import gsap from 'gsap';
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);


export default function Protfolioshowcase(){
    
    useGSAP(()=>{
   
    gsap.from(".protshow",{
      y:50,
      opacity:0,
      duration:1,

      stagger:0.2,
      
      scrollTrigger:{
        trigger:".protshow",
        scroller:"body",
        // markers:true,
        start:"top 100%",
      toggleActions: "restart none none none"
        
      }

    })
  })
  const [ActiveTab,setActiveTab]=useState("project")

    return(
        
<div className="flex justify-center items-center flex-col bg-[#050e36] " id="protfolio">
     <div className="w-[80%]  mt-20 ">
    


            <div className="flex flex-col justify-center items-center gap-2 " >
                <h2 className="text-4xl text-[#2a69ac] font-bold  text-center protshow">Portfolio Showcase</h2>
                <p className="w-[60%] text-center text-white protshow">Explore my journey through projects, certifications, and technical expertise. Each section represents a milestone in my continuous learning path.</p>
            </div>



           <div className="w-full border-[0.5px] border-gray-500 flex justify-center sm:py-3 py-2 sm:px-5 px-3 gap-3 bg-[#858499]/13 text-white mt-6 rounded-2xl ">
             <div className={` transform transition-transform duration-300 hover:scale-y-110 hover:bg-[#212d7e] opacity-45    w-[33%] h-23 border flex flex-col justify-center items-center sm:text-2xl text-[15px] font-bold rounded-2xl ${ActiveTab==="project" ? "bg-[#212d7e] opacity-75 text-white" : "bg-[#858499]/13"}`} onClick={()=>setActiveTab("project")}>
                <i className="ri-expand-left-right-line"></i>
                <h2>Projects</h2>
             </div>

             <div className={` transform transition-transform duration-300 hover:scale-y-110 hover:bg-[#212d7e] opacity-45   w-[34%] h-23 border flex flex-col justify-center items-center sm:text-2xl text-[13px] font-bold rounded-2xl ${ActiveTab==="certificates" ? "bg-[#212d7e] opacity-75 text-white" : "bg-[#858499]/13"}`} onClick={()=>setActiveTab("certificates")}>
               <i className="ri-award-line"></i>
                <h2>Certificates</h2>
             </div>

             <div className={` transform transition-transform duration-300 hover:scale-y-110 hover:bg-[#212d7e] opacity-45  w-[33%] h-23 border flex flex-col justify-center items-center sm:text-2xl text-[15px] font-bold rounded-2xl ${ActiveTab==="techstack" ?"bg-[#212d7e] opacity-75 text-white" : "bg-[#858499]/13" }`} onClick={()=>setActiveTab("techstack")}>
                <i className="ri-stack-line text-center"></i>
                <h2 className="text-center">Tech Stack</h2>
             </div>
            </div>
    </div>


    {/* for data */}
          <div className="w-[80%]">
            {ActiveTab === "project" && (
             <div>
               <Project></Project>
             </div>
             )}


           {ActiveTab === "certificates" && (
          <div className="transition-all duration-700 ease-in-out overflow-hidden">
            <Certificates></Certificates>
          </div>
            )}

           {ActiveTab === "techstack" && (
           <div>
             <TechStack></TechStack>
           </div>
            )}
         </div>

     
   </div>








  )
}