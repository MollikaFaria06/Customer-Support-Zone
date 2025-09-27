import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-solid-svg-icons";

const TicketCards = ({ tickets, onClickTicket }) => {

  const getPriorityColor = (priority) => {
    if (priority === "High Priority") return "text-red-500";
    if (priority === "Medium Priority") return "text-yellow-500";
    if (priority === "Low Priority") return "text-green-500";
    return "";
  };

  return (
    <div className="px-4 sm:px-6 md:px-10">
      <h2 className="font-extrabold text-2xl sm:text-3xl mb-4">Customer Tickets</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="border bg-white rounded-lg p-4 shadow hover:shadow-lg cursor-pointer relative transition-transform transform hover:-translate-y-1"
            onClick={() => onClickTicket(ticket)}
          >
          
            <div className="flex flex-wrap justify-between items-start mb-2">
              <h2 className="font-bold text-black text-lg sm:text-xl break-words w-full sm:w-auto">
                {ticket.title}
              </h2>
              <span
                className={`flex items-center gap-2 px-2 py-1 text-sm sm:text-base font-semibold rounded-full mt-2 sm:mt-0 flex-shrink-0 ${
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

           
            <p className="mb-4 text-black text-sm sm:text-base break-words">{ticket.description}</p>

          
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
             
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 flex-wrap">
                <span className="text-black text-sm sm:text-base break-words">
                  <strong>#</strong>{1000 + ticket.id}
                </span>
                <span className={`font-extrabold ${getPriorityColor(ticket.priority)} text-sm sm:text-base break-words`}>
                  {ticket.priority}
                </span>
              </div>

              
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-black flex-wrap">
                <span className="break-words">{ticket.customer}</span>
                <span className="flex items-center gap-1 break-words">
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
