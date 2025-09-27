
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-solid-svg-icons";


const TicketCards = ({ onClickTicket }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/tickets.json")
      .then((res) => {
        if (!res.ok) throw new Error("Network Problem ");
        return res.json();
      })
      .then((data) => {
        setTickets(data);
        setLoading(false);
      })
      
  }, []);

  if (loading) return <p>Loading tickets...</p>;
  if (tickets.length === 0) return <p>No tickets found.</p>;

  
  const getPriorityColor = (priority) => {
    if (priority === "High Priority") return "text-red-500";
    if (priority === "Medium Priority") return "text-yellow-500";
    if (priority === "Low Priority") return "text-green-500";
    return "";
  };

  return (
    <div>
      <h2 className="font-extrabold text-3xl mb-4 ml-10">Customer Tickets</h2>
      <div className="grid grid-cols-2 gap-4 ml-10">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="border bg-white rounded-lg p-4 shadow hover:shadow-lg cursor-pointer relative"
            onClick={() => onClickTicket && onClickTicket(ticket)}
          >
                   
                
            <div className="flex justify-between items-start mb-2">
              <h2 className="font-bold text-black text-lg">{ticket.title}</h2>
              <span
                className={`flex items-center gap-2 px-2 py-1 text-xl font-semibold rounded-full cursor-pointer ${
                  ticket.status === "Open"
                    ? "bg-green-300 text-green-700"
                    : ticket.status === "In-Progress" || ticket.status === "In Progress"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
               
                <span
                  className={`w-3 h-3 rounded-full ${
                    ticket.status === "Open"
                      ? "bg-green-500"
                      : ticket.status === "In-Progress" || ticket.status === "In Progress"
                      ? "bg-yellow-500"
                      : "bg-gray-400"
                  }`}
                ></span>
        
                 {ticket.status}
               
              </span>
            </div>

          
            <p className="mb-4 text-black">{ticket.description}</p>

          
            <div className="flex justify-between items-center text-sm">
              <div className="flex gap-4">
                <span className="text-black">
                  <strong>#</strong>
                  {1000 + ticket.id}
                </span>
               
                <span className={`font-extrabold ${getPriorityColor(ticket.priority)}`}>
                  {ticket.priority}
                </span>
              </div>
              <div className="flex gap-4 text-black">
                  <span>{ticket.customer}</span>
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faCalendar} />
                    {ticket.createdAt}
                  </span>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TicketCards;
