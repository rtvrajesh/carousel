import { useEffect, useState } from "react"
import left from "./assets/left.svg"
import right from "./assets/right.svg"


const Carousel = ({children: slider}) => {
  const [curr, setCurr] = useState(0);

  function prevImg(){
    setCurr((curr) => curr === 0 ? slider.length - 1 : curr - 1);
  }

   function nextImg(){
    setCurr((curr) => curr === slider.length - 1 ? 0 : curr + 1);
  }

  useEffect(() => {
        const auto = setInterval(nextImg, 3000);
        return(() => {clearInterval(auto)});
  }, []);

  return (
    <>
        <div className="w-screen h-screen flex items-center justify-center">
            <div className="w-[60%] rounded-xl overflow-hidden shadow-xl/25 relative group">
                <div className="flex transition-transform duration-500 ease-in-out"
                     style={{transform: `translateX(-${curr * 100}%)`}}>
                     {slider}
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-between p-4 w-full
                                opacity-0 group-hover:opacity-70 transition-opacity duration-500 ease-in-out">
                    <button onClick={prevImg}><img src={left} className="bg-white rounded-full cursor-pointer"/></button>
                    <button onClick={nextImg}><img src={right} className="bg-white rounded-full cursor-pointer"/></button>
                </div>

                <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2">
                    {slider.map((_, i) => (
                        <div className={`transition-all duration-300 ease-in-out p-2 rounded-full bg-white
                                         w-3 h-3 ${curr === i ? "p-4" : "opacity-50"}`} key={i}></div>
                    ))} 
                </div>
            </div>
        </div>
    </>
    
  )
}

export default Carousel