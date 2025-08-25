import { useState } from "react"
import python from "../assets/tecnologias/python.png"
import css from "../assets/tecnologias/css.png"
import html from "../assets/tecnologias/html5.png"
import javascript from "../assets/tecnologias/javascript.png"
import react from "../assets/tecnologias/react.png"
import tailwind from "../assets/tecnologias/tailwind.png"
import wordpress from "../assets/tecnologias/wordpress.png"
import sheets from "../assets/tecnologias/sheets.png"

const listaHabilidades = [
  {id: 1, img: python, name: "Python"},
  {id: 2, img: css, name: "CSS"},
  {id: 3, img: html, name: "HTML"},
  {id: 4, img: javascript, name: "Javascript"},
  {id: 5, img: react, name: "React"},
  {id: 6, img: tailwind, name: "Tailwind"},
  {id: 7, img: wordpress, name: "Wordpress"},
  {id: 8, img: sheets, name: "Google Sheets"}
]
function Habilidades (){
  const [habilidades] = useState(listaHabilidades);


  return(
    <section className="py-10 px-6 bg-gray-900 text-white">
      <h1 className="text-3xl font-bold text-center mb-8">Habilidades</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-items-center">
        {habilidades.map((habilidad) => (
          <div key={habilidad.id} className="flex flex-col items-center gap-2">
            <img
              src={habilidad.img}
              alt={habilidad.name}
              className="w-12 h-12 hover:rotate-12 transition-transform duration-300"
            />
            <h2 className="text-sm">{habilidad.name}</h2>
          </div>
        ))}
      </div>
    </section>
  )
}

export { Habilidades }