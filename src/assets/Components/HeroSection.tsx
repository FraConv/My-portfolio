import { useState, useEffect } from "react";

export default function HeroSection() {

     const titles = [
        "Front-end Developer",
        "Back-end Developer",
        "UI/UX Designer",
        "Content creator"
    ];

    const profilePhoto = [
        "face-and-avatar/Ghost.png",
        "face-and-avatar/Ghost.png"
    ]

    const [courrentProfilePhoto, setCourrentProfilePhoto] = useState(0)
    const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const int = setInterval(() => {
            setCourrentProfilePhoto((prev => (prev + 1) % profilePhoto.length)
            )
        }, 5000);

        return () => clearInterval(int);
    }, [profilePhoto.length])

    useEffect(() => {
    const currentTitle = titles[currentTitleIndex];

    const speed = isDeleting ? 60 : 120;

    const timeout = setTimeout(() => {

        // SCRITTURA
        if (!isDeleting) {
            setDisplayText(currentTitle.substring(0, displayText.length + 1));

            if (displayText === currentTitle) {
                setTimeout(() => setIsDeleting(true), 2000); // pausa prima di cancellare
            }

        } 
        // CANCELLAZIONE
        else {
            setDisplayText(currentTitle.substring(0, displayText.length - 1));

            if (displayText === "") {
                setIsDeleting(false);
                setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
            }
        }

    }, speed);

    return () => clearTimeout(timeout);

}, [displayText, isDeleting, currentTitleIndex]);

    return(
        <>
            <div className="w-full h-auto flex flex-col p-5 justify-center items-center gap-5 md:px-16 md:flex-row md:justify-between mt-16">
                <div className="rounded-br-[7rem] rounded-tl-[7rem] bg-[#507071] h-auto p-10 md:w-[700px] md:p-16 md:rounded-br-[11rem] md:rounded-tl-[11rem]">
                    <h1 className="text-[21px] text-white transition-all duration-500 md:text-4xl">
                        {displayText}
                        <span className="blinking-cursor">|</span>
                    </h1>
                    <p className="text-white mt-5 md:text-[23px]"> 
                        Ciao a tutti, sono Francesco Convertini.
                        <br />
                        Progetto e sviluppo siti e app web/native 
                        con focus su Front-end, UI e UX.
                    </p>
                    <p className="text-white mt-3 md:text-[23px]">
                        Unisco design, codice e problem solving 
                        per trasformare idee in prodotti concreti.🚀
                    </p>
                </div>    
                <div className="rounded-full w-full md:w-[27rem]">
                    <img src={profilePhoto[courrentProfilePhoto]} alt="" />
                </div>     
            </div>
        </>
    )
} 