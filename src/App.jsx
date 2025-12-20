import img1 from "./assets/1.jpg"
import img2 from "./assets/2.jpg"
import img3 from "./assets/3.jpg"
import img4 from "./assets/4.jpg"
import img5 from "./assets/5.jpg"
import Carousel from "./Carousel"

function App() {
 const imgArr = [img1, img2, img3, img4, img5];

  return (
    <>
      <Carousel>
           {imgArr.map((s, i) => (
              <img src={s} key={i} alt="" />
           ))}
      </Carousel>
    </>
  )
}

export default App
