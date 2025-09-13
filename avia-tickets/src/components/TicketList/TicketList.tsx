import React from 'react';
import { useAppSelector } from '../../hooks/redux';
import TicketItem from './TicketItem';
import './TicketList.css';

const TicketList: React.FC = () => {
  const { filteredList } = useAppSelector(state => state.tickets);

  return (
    <div className="ticket-list">
      {filteredList.map(ticket => (
        <TicketItem key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
};

export default TicketList;