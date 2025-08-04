
import react from '@vitejs/plugin-react';
import ReactDOM from "react-dom/client"
import Home from "./component/Home"
import About from "./component/About"
import Protfolioshowcase from "./component/Protfolio"
import Contact from "./component/Contact"
import Footer from "./component/Footer"
import Nav from "./component/Nav"




function Main(){

   
    return(
        <div className="w-full min-h-screen scroll-smooth">
        <Nav></Nav>
        <Home></Home>
        <About></About>
        <Protfolioshowcase></Protfolioshowcase>
        <Contact></Contact>
        <Footer></Footer>
        </div>
   
    )

}










const rootElement = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(rootElement);

root.render(<Main />);
