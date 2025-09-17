import React from 'react';

import './TicketList.css';
import type { Ticket } from "../../types";


interface TicketItemProps {
  ticket: Ticket;
}

const TicketItem: React.FC<TicketItemProps> = ({ ticket }) => {
  return (
    <div className="ticket-item">
      <div className="ticket-header">
        <span className="ticket-price">{ticket.price} {ticket.currency}</span>
        <span className="ticket-company">{ticket.company}</span>
      </div>
      <div className="ticket-details">
        <div className="ticket-route">
          <div className="route-segment">
            <span className="route-label">{ticket.from} – {ticket.to}</span>
            <span className="route-time">{ticket.time.startTime} – {ticket.time.endTime}</span>
          </div>
          <div className="route-segment">
            <span className="route-label">В пути</span>
            <span className="route-duration">{Math.floor(ticket.duration / 60)}ч {ticket.duration % 60}м</span>
          </div>
          <div className="route-segment">
            <span className="route-label">Пересадки</span>
            <span className="route-connections">
              {ticket.connectionAmount === null ? 'Без пересадок' : `${ticket.connectionAmount} пересадки`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketItem;