import { BookPage } from "../Pages/BookPage"
import { HostelPage } from "../Pages/HostelPage"
import { NavBar } from "../Pages/NavBar"
import RatePage from "../Pages/RatePage"
import FullPageSlider from "../Pages/Slit"

export const FirstPage = () => {
  return (
    <main>
       <NavBar />

        <div classNme="bg-[url('slider-2.jpg')] h-screen w-screen">
          
        </div>
        <FullPageSlider />
        <BookPage />
        <HostelPage />
        <RatePage />
    </main>
  )
}
