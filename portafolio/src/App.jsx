import { NavBar } from "./components/NavBar" 
import { Presentacion} from "./components/Presentacion"
import { RedesSociales } from "./components/RedesSociales"
import { Habilidades } from "./components/Habilidades"
import { Proyectos } from "./components/Proyectos"
import { Footer } from "./components/Footer"

function App() {
  return (
    <div>
      <NavBar/>
      <Presentacion/>
      <RedesSociales/>
      <Habilidades/>
      <RedesSociales/>
      <Proyectos/>
      <Footer/>
    </div>
  )
}

export { App }
