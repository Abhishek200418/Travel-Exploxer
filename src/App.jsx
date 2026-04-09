
import './App.css'
import Navigation from './Components/NavigationBar/Navigation'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Favoriates from './Pages/Favoriate/Favoriates'
import Destinations from './Pages/Destinations/Destinations'
import Packages from './Pages/Packages/Packages'
import DestinationFilter from './Pages/DestinationsFilter/DestinationFilter'

function App() {
  return(
    <div>
      <BrowserRouter>
      <Navigation/>
      <Routes>
        <Route path='' element={<Home/>}/>
        <Route path='/destinations' element={<Destinations/>}/>
        <Route path='/favoriate' element={<Favoriates/>}/>
        <Route path='/packages' element={<Packages/>}/>
        <Route path='/destinationsFilter' element={<DestinationFilter/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )

}

export default App
