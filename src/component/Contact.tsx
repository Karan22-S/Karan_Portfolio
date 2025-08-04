import gsap from 'gsap';
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);


export default function Contact(){


  useGSAP(()=>{
   
    gsap.from(".contact2",{
      y:150,
      opacity:0,
      duration:1,

      stagger:0.2,
      
      scrollTrigger:{
        trigger:".contact2",
        scroller:"body",
        // markers:true,
        start:"top 100%",
      toggleActions: "restart none none none"
        
      }

    })
    gsap.from(".contact",{
      y:-80,
      opacity:0,
      duration:1,

      stagger:0.2,
      
      scrollTrigger:{
        trigger:".contact",
        scroller:"body",
        // markers:true,
        start:"top 100%",
      toggleActions: "restart none none none"
        
      }

    })
  })

  //email code


   
    return(

<div className=" bg-[#050e36] flex justify-center " id="contact">
    <div className="w-[80%]  ">


            <div className="mt-6">
                <h2 className="text-4xl text-[#2a69ac] text-center font-bold contact">Contact Me</h2>
                <p className=" text-white text-center contact">Got a question? Send me a message, and I'll get back to you soon.</p>
            </div>


          <div className="flex justify-center mt-7 ">
            <div className="border-[0.5px] border-gray-500 sm:w-[80%] w-[100%] sm:pl-24 pl-10 py-4 bg-[#858499]/13 rounded-3xl ">
                <h2 className="text-3xl text-[#2a69ac] font-bold contact2">Get in Touch</h2>
                <p className=" text-white contact2">Have something to discuss? Send me a message and let's talk.</p>
               
              <form action="https://api.web3forms.com/submit" method="POST">
                <div className="flex flex-col sm:gap-4 gap-2 mt-3" >
                <input type="hidden" name="access_key" value="6c3c54a8-c4a4-496d-aac9-8971e73c30d2"></input>
                <input type="text" name="username" autoComplete='off' required placeholder="Your Name" className=" text-gray-400 w-[80%] h-[60px] px-5 rounded-2xl bg-[#2e324d]  focus:outline-none focus:ring-[0.5px] focus:ring-[#945af5] contact2"></input>
                <input  type="text" name="emailid" autoComplete='off' required placeholder="Your Email" className=" text-gray-400 w-[80%] h-[60px] px-5 rounded-2xl bg-[#2e324d] focus:outline-none focus:ring-[0.5px] focus:ring-[#945af5] contact2"></input>
                <textarea placeholder="Your Message" autoComplete='off' required name="message" className=" text-gray-400 w-[80%] h-[120px] px-5 rounded-2xl bg-[#2e324d] py-2 focus:outline-none focus:ring-[0.5px] focus:ring-[#945af5] contact2"></textarea>
                <button type='submit'  className=" text-white text-2xl font-bold w-[80%] sm:h-[60px] h-[40px] px-5 rounded-2xl bg-[#945af5] contact2 cursor-pointer">Send Message</button>
                
                </div>
              </form>
              
            </div>
          </div>
    </div>

    <hr/>
</div>
    )
}