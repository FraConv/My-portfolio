import { useState } from "react"

export default function NavBar() {
    
    const [isActive, setIsActive] = useState(false)
    const [changeLang, setChangeLang] = useState(false)

    return(
        <>
            <header className="flex justify-between m-5">

                <button className=" w-10 h-10 rounded-full md:w-[3.5rem]">
                    <img src="logo/Logo.svg" alt="Logo del sito" />
                </button>

                <div className="md:w-[30rem] md:h-[3.5rem] w-28 h-10 bg-[#AEC8C9] rounded-tl-[20rem] rounded-br-[20rem] flex items-center gap-5 justify-center px-7">

                    <button onClick={()=> setIsActive(prev => !prev)} className="w-7 h-9 flex flex-col justify-center gap-[3px] md:hidden">
                        <div className="w-full h-[5px] bg-black rounded-t-full"></div>
                        <div className="w-[130%] h-[4px] bg-black rounded-full self-center"></div>
                        <div className="w-full h-[5px] bg-black rounded-b-full"></div>
                    </button>

                    <div className="hidden md:block">
                        <ul className="flex flex-col md:flex-row gap-5 md:text-[18px]">
                            <li className="font-semibold"><a href="#home">Home</a></li>
                            <li className="font-semibold"><a href="#about">About</a></li>
                            <li className="font-semibold"><a href="#skills">Skills</a></li>
                            <li className="font-semibold"><a href="#portfolio">Portfolio</a></li>
                            <li className="font-semibold bg-[#22595C] rounded-full text-white px-3 items-center flex justify-center pb-1"><a href="#contact">Contattami</a></li>
                        </ul>
                    </div>

                </div>

                <div onClick={()=> setChangeLang(prev => !prev)} className="w-10 h-10 rounded-full bg-[#AEC8C9] flex justify-center px-1.5 md:w-[3.5rem] md:h-[3.5rem] md:px-2.5">
                    <img src={`${changeLang === false ? "flags/Flag-italy.svg" : "flags/Flag_of_the_United_Kingdom_(3-5).svg"}`} alt="Logo del sito" />
                </div>

            </header>

            <div className={`w-full h-full bg-[#181C20] flex fixed inset-0 transition-all duration-500 justify-center  
                ${isActive === false ? "-translate-y-full" : "translate-y-0"}`}>
                
                <button onClick={()=> setIsActive(prev => !prev)} className="w-10 h-10 fixed top-0 right-0 flex items-center justify-center">
                    <div className="relative w-6 h-6">
                    <div className="absolute top-1/2 w-full h-1 rounded-full rotate-45 -translate-y-1/2 bg-white"></div>
                    <div className="absolute top-1/2 w-full h-1 rounded-full -rotate-45 -translate-y-1/2 bg-white"></div>
                    </div>
                </button>

                <ul className="flex flex-col w-screen">
                    <li className="text-white border-b-2 border-[#22595C] text-center text-4xl py-4 flex-1 font-bold flex items-center justify-center">
                        <a href="#home">Home</a>
                    </li>
                    <li className="text-white border-b-2 border-[#22595C] text-center text-4xl py-4 flex-1 font-bold flex items-center justify-center">
                        <a href="#about">About</a>
                    </li>
                    <li className="text-white border-b-2 border-[#22595C] text-center text-4xl py-4 flex-1 font-bold flex items-center justify-center">
                        <a href="#skills">Skills</a>
                    </li>
                    <li className="text-white text-center text-4xl py-4 flex-1 font-bold flex items-center justify-center">
                        <a href="#portfolio">Portfolio</a>
                    </li>
                    <li className="text-white bg-[#22595C] text-center text-4xl py-4 flex-1 font-bold flex items-center justify-center">
                        <a href="#contact">Contattami</a>
                    </li>
                </ul>
                
            </div>
        </>
    )
}