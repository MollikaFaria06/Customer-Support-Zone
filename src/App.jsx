import './App.css';
import React, { useState } from "react";
import Navbar from './components/Navbar/Navbar';
import Banner from './components/Navbar/Banner/Banner';
import MainSection from './components/Navbar/MainSection/MainSection';
import Footer from './components/Navbar/Footer/Footer';

function App() {
  const [taskTickets, setTaskTickets] = useState([]);
  const [resolvedTickets, setResolvedTickets] = useState([]);

  return (
    <>
      <Navbar />
      <Banner
        inProgressCount={taskTickets.length}
        resolvedCount={resolvedTickets.length}
      />
      <div className="App">
        <MainSection
          taskTickets={taskTickets}
          setTaskTickets={setTaskTickets}
          resolvedTickets={resolvedTickets}
          setResolvedTickets={setResolvedTickets}
        />
      </div>
      <Footer />
    </>
  );
}

export default App;
