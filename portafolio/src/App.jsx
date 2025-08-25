import { NavBar } from "./components/NavBar" 
import { Presentacion} from "./components/Presentacion"
import { RedesSociales } from "./components/RedesSociales"
import { Habilidades } from "./components/Habilidades"

function App() {
  return (
    <div>
      <NavBar/>
      <Presentacion/>
      <RedesSociales/>
      <Habilidades/>
    </div>
  )
}

export { App }
