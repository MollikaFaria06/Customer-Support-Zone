
import { useState } from "react";
import TicketCards from "../TicketCards/TicketCards";

const MainSection = () => {
  const [taskTickets, setTaskTickets] = useState([]);
  const [resolvedTickets, setResolvedTickets] = useState([]);

  const handleClickTicket = (ticket) => {
    
    setTaskTickets((prev) =>
      prev.find((t) => t.id === ticket.id) ? prev : [...prev, ticket]
    );
  };

  const handleCompleteTicket = (ticket) => {
    setTaskTickets((prev) => prev.filter((t) => t.id !== ticket.id));
    setResolvedTickets((prev) => [...prev, ticket]);
  };

  return (
    <div className="flex gap-6 p-4 mr-10">
     
      <div className="flex-1">
        <TicketCards onClickTicket={handleClickTicket} />
      </div>

     
      <div className="w-1/3 space-y-6">
       
        <h2 className="font-extrabold text-3xl mb-4">Task Status</h2>
        {taskTickets.length === 0 ? (
          <p className="text-gray-500">Select a ticket to add to Task Status</p>
        ) : (
          <div className="space-y-4">
            {taskTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="border  bg-white text-black rounded-xl p-4 shadow hover:shadow-md"
              >
                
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
          <p className="text-gray-500">No resolved tasks yet.</p>
        ) : (
          <div className="space-y-4">
            {resolvedTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="border bg-sky-200 rounded-xl p-4 text-lg shadow text-black font-semibold"
              >
                {ticket.title}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MainSection;
