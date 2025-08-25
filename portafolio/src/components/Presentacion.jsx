// import perfil from "public/perfil.jpg"
function Presentacion() {
  return (
    <div className="flex flex-col-reverse md:flex-row w-full h-auto items-center justify-center">
      
      {/* Texto: aparece debajo en móvil, a la izquierda en desktop */}
      <div className="flex flex-col justify-center items-center md:items-start md:w-1/2 p-6">
        <h1 className="animacion-nombre-down text-4xl font-bold text-center sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl text-center md:text-left">
          SERGIO PARILLI
        </h1>
          <p className="animacion-nombre-up text-center md:text-left mt-4 text-2xl">
          Desarrollador Web full Stack
        </p>
      </div>

      <div className="flex justify-center items-center md:w-1/2 p-6 ">
        <img
          className=" animacion-perfil w-40 sm:w-48 md:w-64 lg:w-72 xl:w-80 rounded-full object-cover"
          src = "/perfil.jpg"
          alt="Perfil"
        />
      </div>
    </div>
  );
}

export { Presentacion };
