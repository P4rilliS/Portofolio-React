import iconInstagram from '../assets/icon/instagram.svg';
import iconGithub from '../assets/icon/github.svg';
import iconFacebook from '../assets/icon/facebook.svg';

const enlaces = [
  { nombre: "Inicio", url: "#" },
  { nombre: "Habilidades", url: "#habilidades" },
  { nombre: "Proyectos", url: "#proyectos" },
];

const redes = [
  { nombre: "GitHub", url: "https://github.com/P4rilliS", icono: iconGithub },
  { nombre: "LinkedIn", url: "https://www.facebook.com/slpl46", icono: iconFacebook },
  { nombre: "Instagram", url: "https://www.instagram.com/slpl46/", icono: iconInstagram, },
];


function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Sección: Logo o Nombre */}
        {/* <div className="flex flex-col items-center md:items-start">
          <h2 className="text-white text-2xl font-bold">Sergio Parilli</h2>
          <p className="text-sm mt-2">Desarrollador Web Full Stack</p>
        </div> */}

        {/* Sección: Enlaces rápidos */}
        <div className="flex flex-col items-center">
          {/* <h3 className="text-white text-lg font-semibold mb-2">Enlaces</h3> */}
          <ul className="space-y-1 flex gap-8">
            {enlaces.map((enlace, idx) => (
              <li key={idx}>
                <a href={enlace.url} className="hover:text-orange-400 transition-colors duration-300 flex">
                  {enlace.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Sección: Redes sociales */}
        <div className="flex flex-col items-center md:items-end">
          <h3 className="text-white text-lg font-semibold mb-2">Sígueme</h3>
          <div className="flex space-x-4">
            {redes.map((red, idx) => (
              <a
                key={idx}
                href={red.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform duration-300"
              >
                <img src={red.icono} alt={red.nombre} className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Línea divisoria y copyright */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Sergio Parilli. Todos los derechos reservados.
      </div>
    </footer>
  );
}

export { Footer };
