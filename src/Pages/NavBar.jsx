import { Link } from "react-router-dom"


export const NavBar = () => {
  return (
    <main>
     <nav className="border w-screen mr-20 p-8  h-30 flex bg-white border-white text-black">
      
                <ul className="grid font-bold ">
                <h2>GUSSS HOSTEL</h2>
                <h2> HOLIDAY HIRE</h2>
                </ul>
    
                <ul className="flex gap-5 ml-220  justify-items-end bg-white">
                    <li className="hover: to-black"><Link to="/">HOME</Link></li>
                    <Link to="book">BOOK</Link>
                    <Link to="hostel">HOSTELS</Link>
                    <Link to="rates">RATES</Link>
                </ul>
            </nav>
    </main>
    
  )
}
