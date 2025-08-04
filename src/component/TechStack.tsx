import html2 from "../assets/html.svg";
import css from "../assets/css.svg";
import js from "../assets/javascript.svg";
import react from "../assets/reactjs.svg";
import tailwind from "../assets/tailwind.svg";
import node from "../assets/nodejs.svg";
import vite from "../assets/vite.svg"


export default function TechStack(){
    return(
        <div className="w-full h-full mt-4 flex flex-wrap gap-4 justify-center">
            {/* eacg div me certificates ka image aaiga */}
            <div className=" sm:h-[180px] h-[120px] sm:w-[150px] w-[110px] bg-[#11182b] opacity-90    rounded-2xl flex justify-center items-center ">
                <img src={html2} className="w-[60px]  object-cover   " ></img>
            </div>


            <div className=" sm:h-[180px] h-[120px] sm:w-[150px] w-[110px] bg-[#11182b] opacity-90  rounded-2xl flex justify-center items-center">
                <img src={css} className="w-[60px]  object-cover"></img>
            </div>


            <div className=" sm:h-[180px] h-[120px] sm:w-[150px] w-[110px] bg-[#11182b] opacity-90   rounded-2xl flex justify-center items-center">
                <img src={js} className="w-[60px]  object-cover"></img>
            </div>


            <div className=" sm:h-[180px] h-[120px] sm:w-[150px] w-[110px] bg-[#11182b] opacity-90   rounded-2xl flex justify-center items-center">
                <img src={tailwind} className="w-[60px]  object-cover"></img>
            </div>


            <div className=" sm:h-[180px] h-[120px] sm:w-[150px] w-[110px] bg-[#11182b] opacity-90  rounded-2xl flex justify-center items-center">
                <img src={react} className="w-[60px]  object-cover"></img>
            </div>


            <div className=" sm:h-[180px] h-[120px] sm:w-[150px] w-[110px] bg-[#11182b] opacity-90   rounded-2xl flex justify-center items-center">
                <img src={node} className="w-[60px]  object-cover"></img>
            </div>


            <div className=" sm:h-[180px] h-[120px] sm:w-[150px] w-[110px] bg-[#11182b] opacity-90   rounded-2xl flex justify-center items-center">
                <img src={vite} className="w-[60px]  object-cover"></img>
            </div>
            
            
           
            
           
        </div>
        
    )
   
    
}