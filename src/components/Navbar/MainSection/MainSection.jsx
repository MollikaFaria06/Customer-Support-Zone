import TicketCards from "../TicketCards/TicketCards";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useState, useEffect } from "react";

const MainSection = ({ taskTickets, setTaskTickets, resolvedTickets, setResolvedTickets }) => {
  const [allTickets, setAllTickets] = useState([]);

  useEffect(() => {
    fetch("/tickets.json")
      .then(res => res.json())
      .then(data => setAllTickets(data));
  }, []);

  
  const handleClickTicket = (ticket) => {
    if (!taskTickets.find(t => t.id === ticket.id) && !resolvedTickets.find(t => t.id === ticket.id)) {
      setTaskTickets(prev => [...prev, ticket]);
      toast.success(` In Progress!`, { position: "top-right", autoClose: 2000 });
    }
  };

  const handleCompleteTicket = (ticket) => {
    setTaskTickets(prev => prev.filter(t => t.id !== ticket.id));
    setResolvedTickets(prev => [...prev, ticket]);
    setAllTickets(prev => prev.filter(t => t.id !== ticket.id));
    toast.success(`Completed!`, { position: "top-right", autoClose: 2000 });
  };

  return (
    <div className="flex gap-6 p-4 mr-10">
    
      <div className="flex-1">
        <TicketCards tickets={allTickets} onClickTicket={handleClickTicket} />
      </div>

      <div className="w-1/3 space-y-6">
        <h2 className="font-extrabold text-3xl mb-4">Task Status</h2>
        {taskTickets.length === 0 ? (
          <p className="text-white">Select a ticket to add to Task Status</p>
        ) : (
          <div className="space-y-4">
            {taskTickets.map(ticket => (
              <div key={ticket.id} className="border bg-white text-black rounded-xl p-4 shadow hover:shadow-md">
                <p className="font-bold text-lg mb-2">{ticket.title}</p>
                <button
                  className="mt-2 w-full px-3 py-2 bg-green-500 text-white font-semibold rounded hover:bg-green-600"
                  onClick={() => handleCompleteTicket(ticket)}
                >
                  Complete
                </button>
              </div>
            ))}
          </div>
        )}

        <h2 className="font-extrabold text-3xl mt-6 mb-4">Resolved Task</h2>
        {resolvedTickets.length === 0 ? (
          <p className="text-white">No resolved tasks yet.</p>
        ) : (
          <div className="space-y-4">
            {resolvedTickets.map(ticket => (
              <div key={ticket.id} className="border bg-white rounded-xl p-4 text-lg shadow text-black font-semibold">
                <p className="font-bold text-lg mb-2">{ticket.title}</p>
                <h2 className="text-green-600">✅ Completed</h2>
              </div>
            ))}
          </div>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default MainSection;
