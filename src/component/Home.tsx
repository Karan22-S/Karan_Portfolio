import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
export default function Home(){


  
  
  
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


    return(
      <>

      
       



           {/* div of next to header */}
       <div className="w-full min-h-screen bg-[#050e36] sm:flex pt-[80px] " id="home">


               {/* left div */}
            <div className="hleft sm:w-[60%] w-[90%] ml-5">

                {/* left first div */}
                 <div >
                    <h2 className=" sm:text-8xl  text-5xl font-bold text-white first mt-6">Frontend</h2>
                    <h2  className="text-5xl sm:text-8xl font-bold text-[#2a69ac] first">Developer</h2>
                    <h3 className="text-3xl mt-5 mb-4 text-white first">Tech Enthusism</h3>
                    <p className="sm:w-[80%] w-full mt-3 text-white text-2xl first">"Hi, I'm  a passionate frontend developer crafting responsive, user-focused web applications.</p>
                 </div>


              {/* left second div */}
                <div className="mt-5 ">

                  <div className="first ">
                    <button className=" border sm:px-5 sm:py-2 px-4 py-2 mr-3 rounded-[50px] text-white bg-[#858499]/15 ">React</button>
                    <button className="border sm:px-5 sm:py-2 px-4 py-2 mr-3  rounded-[50px] text-white bg-[#858499]/15 ">Javascript</button>
                    <button className="border sm:px-5 sm:py-2 px-4 py-2  rounded-[50px] text-white bg-[#858499]/15">Tailwind</button>
                  </div>


                  <div className="mt-8 mb-8 first ">
                    <a href="#protfolio">
                    <button className=" sm:px-15 sm:py-3 px-10 py-2 mr-3 rounded-xl text-white bg-[#000000]    shadow-[0_0_30px_#a855f7]  cursor-pointer  ">Project</button>
                    </a>
                    <a href="#contact">
                    <button className=" sm:px-15 sm:py-3 px-10 py-2 mr-3 rounded-xl text-white bg-[#000000] shadow-[0_0_30px_#a855f7] cursor-pointer  ">Contact</button>
                    </a>
                  </div>


                 

                  <div className="mt-5 first ">
                  <a href="https://github.com/Karan22-S?tab=repositories">
                  <i className="ri-github-line border px-3 py-2 mr-3 rounded-xl text-white shadow-[0_0_25px_rgba(133,132,153,0.5)] "></i>
                  </a>
                  <a href="www.linkedin.com/in/karan-kumar-36386b30a" target="_blank" rel="noopener noreferrer">
                  <i className="ri-linkedin-fill border px-3 py-2 mr-3 rounded-xl text-white shadow-[0_0_25px_rgba(133,132,153,0.5)]"></i>
                  </a>
                  <a href=''>
                  <i className="ri-instagram-line border px-3 py-2 mr-3 rounded-xl text-white shadow-[0_0_25px_rgba(133,132,153,0.5)]"></i>
                  </a>
                  </div>


                </div>
                
            </div>


                {/* //right div */}
               <div className="hright sm:w-[40%] w-[100%] mt-5 flex justify-center  items-center second">
               <iframe src="https://lottie.host/embed/472cc288-f593-42c3-ba19-28eee12f8464/8BLgWMuimu.lottie" className="sm:h-[400px] h-[300px] sm:w-[400px] w-[300px]"></iframe>
                
               
               </div> 
        </div>


</>
    )


}