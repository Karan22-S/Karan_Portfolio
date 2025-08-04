import resume from "../assets/Karan-Resume.pdf"
import karanimg from "../assets/karan.jpg"
import gsap from 'gsap';
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);
export default function About()
{

  useGSAP(()=>{
   
    gsap.from(".about",{
      y:100,
      opacity:0,
      duration:1,

      stagger:0.2,
      scale:0,
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        // markers:true,
        start:"top 115%",
      toggleActions: "restart none none none"
        
      }

    })

     gsap.from(".about2",{
      x:-300,
      opacity:0,
      duration:2,
      delay:1,
      stagger:0.1,
      
      scrollTrigger:{
        trigger:".about",
        scroller:"body",
        // markers:true,
        start:"top 115%",
        
      //  toggleActions: "play reset play reset"
      toggleActions: "restart none none none"
        
      }

    })


    gsap.from(".image",{
     
      y:100,
      opacity:0,
      duration:1,
      
     
      // stagger:0.1,
      
      scrollTrigger:{
        trigger:".image",
        scroller:"body",
        // markers:true,
        start:"top 90%",
        
      //  toggleActions: "play reset play reset"
      toggleActions: "restart none none none"
        
      }

    })

    
    gsap.from(".cvproj",{
      x:100,
      y:150,
      opacity:0,
      duration:1,
      
     
      // stagger:0.1,
      
      scrollTrigger:{
        trigger:".cvproj",
        scroller:"body",
        // markers:true,
        start:"top 120%",
        
      //  toggleActions: "play reset play reset"
      toggleActions: "restart none none none"
        
      }

    })

    gsap.from(".project",{
      x:60,
      y:100,
      opacity:0,
      duration:1,
      scrollTrigger:{
        trigger:".project",
        scroller:"body",
        // markers:true,
        start:"top 100%"
      }

    })

    gsap.from(".project2",{
      y:50,
      opacity:0,
      duration:1,
      stagger:0.1,
      scrollTrigger:{
        trigger:".project2",
        scroller:"body",
        // markers:true,
        start:"top 100%"
      }

    })




})
    return(
    <div className=" w-full flex justify-center bg-[#050e36]" id="about" >
        <div className="w-[80%] ">


          {/* about section */}
            <div className="w-full flex flex-col justify-center items-center mt-8 sm:mt-1 ">
                <h2 className="text-[#2a69ac] text-4xl font-bold about" >About Me</h2>
                <p className=" text-[12px] sm:text-[20px] text-white mt-3 about">Transforming ideas into digital experiences</p>
            </div>

         
         <div className="sm:flex sm:flex-row flex flex-col-reverse mt-5 sm:mt-0" >
            {/* left div */}
            <div className="sm:w-[60%] sm:mt-16 mt-10 w-full flex flex-col sm:flex-none" >
                <h2 className="sm:text-5xl text-4xl font-bold text-[#2a69ac] text-center sm:text-left about2">Hello,I'm</h2>
                <h2 className="sm:text-5xl text-4xl font-bold text-white text-center sm:text-left about2">Karan Kumar</h2>
                <p className="sm:text-2xl  text-white mt-6 text-center sm:text-left about2">"Hi! I'm Karan Kumar, a frontend developer passionate about creating visually stunning and highly functional user interfaces. With expertise in HTML, CSS, JavaScript, React.js, and Tailwind CSS, I focus on delivering responsive, accessible, and engaging web experiences. I love turning design ideas into interactive reality and constantly explore new trends and tools to improve my craft.</p>
                <div className="mt-3 sm:flex-none  flex-col justify-center items-center gap-2 w-full text-center sm:text-left">
                  <a href={resume} download={resume}>
                    <button className="sm:px-12 sm:py-2 px-5 py-2 sm:mr-3 mr-2 rounded-xl border bg-[#2a69ac] text-white sm:text-2xl font-bold mb-2 sm:mb-0 cursor-pointer cvproj">Download CV</button>
                    </a>
                    <a href="#protfolio">
                    <button className="sm:px-12 sm:py-2 px-5 py-2 sm:mr-3 rounded-xl border bg-[#000000] text-[#2a69ac] sm:text-2xl font-bold cursor-pointer cvproj">View Project</button>
                    </a>
                </div>
            </div>

           {/* right div here start */}
            <div className="sm:w-[40%] flex justify-center items-center w-full image">
                <div className="h-[250px] w-[250px]  rounded-full border-gray-300 border-4  shadow-[0_0_50px_30px_rgba(168,85,247,0.2)] transition duration-300 hover:scale-105 overflow-hidden">
               <img src={karanimg} alt="photo" className="h-full w-full object-cover rounded-full "></img>
                    
                </div>
            </div>
        </div>

        {/* project cerficicate hackathone */}

        <div className="flex flex-col sm:flex-row mt-10 gap-3 ">


           {/* project */}
            <div className="h-[150px] sm:w-[30%] w-[100%] bg-[#858499]/13 border border-[#050e36] rounded-2xl px-2 py-3 transform hover:scale-105 hover:bg-[#858499]/30 transition duration-300  ">
              <div className="flex justify-between items-center px-3 ">
              <i className="ri-expand-left-right-line text-4xl p-2  rounded-full bg-[#858499]/40 text-white"></i>
              <h2 className="text-3xl   text-white project">3</h2>
              </div>
              <p className="text-[20px] text-[#a7a7ad] mt-1.5 project2">TOTAL PROJECTS</p>
              <div className="flex text-[#a7a7ad] justify-between items-end my-4">
                <p className="project2">Innovative web solution craft</p>
                <i className="ri-arrow-right-up-line"></i>
              </div>
            </div>

            
            {/* certificate */}
            <div className="h-[150px] sm:w-[30%] w-[100%] bg-[#858499]/13 border border-[#050e36] rounded-2xl px-2 py-3 transform hover:scale-105 hover:bg-[#858499]/30 transition duration-300">   
            <div className="flex justify-between items-center px-3">
              <i className="ri-award-line text-4xl p-2  rounded-full bg-[#858499]/40 text-white"></i>
              <h2 className="text-3xl   text-white project">2</h2>
              </div>
              <p className="text-[20px] text-[#a7a7ad] mt-1.5 project2">CERTIFICATES</p>
              <div className="flex text-[#a7a7ad] justify-between items-end my-4">
                <p className="project2">Professional skills validated</p>
                <i className="ri-arrow-right-up-line"></i>
              </div>
            </div>

          
            {/* hackathone */}
            <div className="h-[150px] sm:w-[30%] w-[100%] bg-[#858499]/13 border border-[#050e36] rounded-2xl px-2 py-3 transform hover:scale-105 hover:bg-[#858499]/30 transition duration-300">
            <div className="flex justify-between items-center px-3">
              <i className="ri-mac-line text-4xl p-2  rounded-full bg-[#858499]/40 text-white"></i>
              <h2 className="text-3xl   text-white project">2</h2>
              </div>
              <p className="text-[20px] text-[#a7a7ad] mt-1.5 project2">HACKATHONE</p>
              <div className="flex text-[#a7a7ad] justify-between items-end my-4">
                <p className="project2">Continous learning journey</p>
                <i className="ri-arrow-right-up-line"></i>
              </div>
            </div>
        </div>




        </div>
    </div>
    )
}