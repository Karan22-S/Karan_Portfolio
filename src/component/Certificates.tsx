
import img1 from "../assets/certificate2.jpg"
import img2 from "../assets/certificate1.jpg"
export default function Certificates(){
    return(
        <div className="w-full  mt-8 flex flex-wrap gap-8 justify-center">
            {/* eacg div me certificates ka image aaiga */}
            <div className="sm:h-[50%] h-[60%] sm:w-[30%] w-[80%] bg-[#11182b] opacity-90  rounded-2xl  flex justify-center items-center">
                <img src={img1} className="h-[80%] w-[80%] object-cover  "></img>
            </div>
            <div className="sm:h-[50%] h-[60%] sm:w-[30%] w-[80%] bg-[#11182b] opacity-90  rounded-2xl  flex justify-center items-center">
                <img src={img2} className="h-[80%] w-[80%] object-cover  "></img>
            </div>
           
            
            
           
        </div>
        
    )
   
    
}