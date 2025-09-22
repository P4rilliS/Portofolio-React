// import { DarkLight } from "./botones/DarkLight"
// import { Lenguaje } from "./botones/Lenguaje"
import { useState } from "react"

function NavBar ( {display=`flex`} ) {
  const [menu, setMenu] = useState(false)
  const toggleMenu = () => {
    setMenu(!menu)
  }

  return(
    <div>
      <nav className= {`${display} justify-between items-center py-4 px-6 bg-gray-800 text-white`}>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-orange-500">Portafolio</h1>
        <button 
          onClick={toggleMenu}
          className="md:hidden text-white text-3xl focus:outline-none z-101">
          ☰          
        </button>
        <ul className={`fixed top-0 left-full h-full w-2/3 space-y-6 bg-gray-800/90 text-white transform py-20 px-8 
        ${menu ? "-translate-x-full" : "translate-x-0"} 
          transition-transform duration-300 ease-in-out md:static md:flex 
          md:w-auto md:h-auto md:bg-transparent md:space-x-6 md:space-y-0 md:py-0 z-100`}>
          <li>Inicio</li>
          <li>Habilidades</li>
          <li>Proyectos</li>
        </ul>
      </nav>
    </div>
  )
}

export { NavBar }