import './App.css'
import Navbar from  './components/Navbar/Navbar'
import Banner from './components/Navbar/Banner/Banner'
import MainSection from './components/Navbar/MainSection/MainSection'
import Footer from "./components/Navbar/Footer/Footer"; 
function App() {
  return (
    <>
      <Navbar/>
      <Banner/>
       <div className="App">
      <MainSection />
    </div>
    <Footer />
    </>
  )
}

export default App
