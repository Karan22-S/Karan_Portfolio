import netfliximg from "../assets/netflix.jpg"
import ticimg from "../assets/tictaktoe.png"
import Astroimg from "../assets/Astrology.png"
import protfolioimg from "../assets/protfolio.png"
import gsap from 'gsap';
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);










export default function Project(){

    return(
        <>
        <div className="flex  flex-wrap flex-col sm:flex-row gap-5 justify-center items-center w-full mt-7 transition-all duration-500 ">

      {/* first project div */}
        <div className=" w-[90%] sm:w-[40%] sm:h-[400px] h-[300px] border-[0.5px] bg-[#858499]/13 border-gray-500 flex flex-col justify-center items-center gap-2 rounded-2xl project2"> 
         <div className="w-[90%]  sm:h-[50%] h-[40%] border-2">
            {/* project image */}
            <img src={netfliximg} className="h-[100%] w-[100%] object-cover"></img>
         </div>

         <div className="w-[90%] h-[40%]  text-white">
            <h2 className="sm:text-2xl font-bold">Netflix</h2>
            <p className="overflow-hidden text-[10px] sm:text-[16px]">Developed a responsive Netflix Clone using HTML, CSS, and JavaScript, replicating the core UI and functionality of the popular streaming platform.</p>
            <div className="flex justify-between items-end mt-6 sm:mt-3 text-center">
                <a href="https://netflix-app-smoky-two.vercel.app/">
                <h2 className="font-bold">Live Demo <i className="ri-arrow-right-up-box-line"></i></h2>
                </a>
                <h2 className="sm:px-6 px-4 py-1 border rounded-2xl">Details <i className="ri-arrow-right-line"></i></h2>
            </div>
         </div> 
        </div>


         {/* second project div */}
        <div className=" rounded-2xl w-[90%] sm:w-[40%] sm:h-[400px] h-[300px] border-[0.5px] bg-[#858499]/13 border-gray-500 flex flex-col justify-center items-center gap-2 project">
        <div className="w-[90%]  sm:h-[50%] h-[40%] border-2">
            {/* project image */}
            <img src={ticimg} className="h-[100%]  w-[100%] object-cover"></img>
         </div>

         <div className="w-[90%] h-[40%]  text-white">
            <h2 className="sm:text-2xl font-bold">Tic-Tac-Toe</h2>
            <p className="overflow-hidden text-[10px] sm:text-[16px]">Created a classic Tic Tac Toe game with an interactive grid and smooth player turn logic using vanilla JavaScript.</p>
            <div className="flex justify-between items-end mt-6 sm:mt-3 text-center">
                <a href="https://tic-tac-toe-app-gold.vercel.app/">
                <h2 className="font-bold">Live Demo <i className="ri-arrow-right-up-box-line"></i></h2>
                </a>
                <h2 className="sm:px-6 px-4 py-1 border rounded-2xl">Details <i className="ri-arrow-right-line"></i></h2>
            </div>
         </div>  
        </div>

        {/* third project div */}
        <div className=" rounded-2xl w-[90%] sm:w-[40%] sm:h-[400px] h-[300px] border-[0.5px] bg-[#858499]/13 border-gray-500 flex flex-col justify-center items-center gap-2 project2">
        <div className="w-[90%]  sm:h-[50%] h-[40%] border-2">
            {/* project image */}
            <img src={Astroimg} className="h-[100%]  w-[100%] object-cover"></img>
         </div>

         <div className="w-[90%] h-[40%]  text-white">
            <h2 className="sm:text-2xl font-bold">Astrology App</h2>
            <p className="overflow-hidden text-[10px] sm:text-[16px]">Built a simple Astrology web app that allows users to select their zodiac sign and receive personalized daily insights.</p>
            <div className="flex justify-between items-end mt-6 sm:mt-3 text-center">
                <a href="https://astrology-app-ndfu.vercel.app/">
                <h2 className="font-bold">Live Demo <i className="ri-arrow-right-up-box-line"></i></h2>
                </a>
                <h2 className="sm:px-6 px-4 py-1 border rounded-2xl">Details <i className="ri-arrow-right-line"></i></h2>
            </div>
         </div> 
        </div>

        {/* fourth project div */}
        <div className=" rounded-2xl w-[90%] sm:w-[40%] sm:h-[400px] h-[300px] border-[0.5px] bg-[#858499]/13 border-gray-500 flex flex-col justify-center items-center gap-2 project">
        <div className="w-[90%]  sm:h-[50%] h-[40%] border-2">
            {/* project image */}
            <img src={protfolioimg} className="h-[100%]  w-[100%] object-cover"></img>
         </div>

         <div className="w-[90%] h-[40%]  text-white">
            <h2 className="sm:text-2xl font-bold">Portfolio</h2>
            <p className="overflow-hidden text-[10px] sm:text-[16px]">Designed and developed a personal portfolio website to showcase projects, skills, and achievements using React js and Tailwind.</p>
            <div className="flex justify-between items-end mt-6 sm:mt-3 text-center">
                <h2 className="font-bold cursor-pointer">Live Demo <i className="ri-arrow-right-up-box-line"></i></h2>
                <h2 className="sm:px-6 px-4 py-1 border rounded-2xl">Details <i className="ri-arrow-right-line"></i></h2>
            </div>
         </div> 
        </div>


        </div>
        </>
    )
}