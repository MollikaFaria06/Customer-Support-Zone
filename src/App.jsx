import './App.css'
import Navbar from  './components/Navbar/Navbar'
import Banner from './components/Navbar/Banner/Banner'
import MainSection from './components/Navbar/MainSection/MainSection'
function App() {
  return (
    <>
      <Navbar/>
      <Banner/>
       <div className="App">
      <MainSection />
    </div>
    </>
  )
}

export default App
