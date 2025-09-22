import calculadora from '../assets/icon/calculadora.png'
import pokeapi from '../assets/icon/pokeapi.png'
import inicioSesion from '../assets/icon/inicio-sesion.png'
import ppt from '../assets/icon/p-p-t.png'


const proyectos = [
  {
    id: 1,
    titulo: "PokeApi",
    descripcion: "Proyecto realizado con React y Tailwind",
    imagen: pokeapi,
    demo: "https://proyecto1-react.vercel.app/",
    repo: "https://github.com/P4rilliS/pokeAPI"
  },
  {
    id: 2,
    titulo: "Calculadora",
    descripcion: "Calculadora realizada con HTML, SASS y JavaScript.",
    imagen: calculadora,
    demo: "https://p4rillis.github.io/Calcualadora/",
    repo: "https://github.com/P4rilliS/Calcualadora"
  },
  {
    id: 3,
    titulo: "Juego Piedra, Papel o Tijeras",
    descripcion: "Juego Piedra, Papel o Tijeras realizada con HTML, SASS y JavaScript.",
    imagen: ppt,
    demo: "https://p4rillis.github.io/P-P-T/",
    repo: "https://github.com/P4rilliS/P-P-T"
  },
  {
    id: 3,
    titulo: "Diseño de inicio de Sesion",
    descripcion: "Diseño de inicio de Sesion realizada con HTML y CSS",
    imagen: inicioSesion,
    demo: "https://p4rillis.github.io/Inicio-de-Sesion/",
    repo: "https://github.com/P4rilliS/Inicio-de-Sesion"
  },

];

function Proyectos() {
  return (
    <section className="py-10 px-6 bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-12 text-gray-900">Proyectos</h1>

      <div className="space-y-12">
        {proyectos.map((proyecto, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={proyecto.id} ID="proyectos"
              className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center bg-gray-300 rounded-xl shadow-md overflow-hidden`}
            >
              <div className="w-full md:w-1/2">
                <img
                  src={proyecto.imagen}
                  alt={proyecto.titulo}
                  className="w-100 h-full object-cover rounded-t-xl md:rounded-none md:rounded-l-xl"
                />
              </div>
              <div className="w-full md:w-1/2 p-6 text-gray-900 flex flex-col gap-4">
                <h2 className="text-2xl font-bold">{proyecto.titulo}</h2>
                <p className="text-base">{proyecto.descripcion}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={proyecto.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Ver proyecto
                  </a>
                  <a
                    href={proyecto.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Repositorio
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}


export { Proyectos }