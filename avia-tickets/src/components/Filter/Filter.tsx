import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { setCompanyFilter, setConnectionFilter } from '../../store/slices/ticketsSlice';
import './Filter.css';

const Filter: React.FC = () => {
  const dispatch = useAppDispatch();
  const { originalList, filters } = useAppSelector(state => state.tickets);

  // Получаем уникальные компании
  const companies = Array.from(new Set(originalList.map(ticket => ticket.company)));
  
  // Получаем уникальные значения пересадок
  const connections = Array.from(
    new Set(originalList.map(ticket => ticket.connectionAmount))
  ).sort((a, b) => {
    if (a === null) return 1;
    if (b === null) return -1;
    return a - b;
  });

  const handleCompanyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const company = e.target.name;
    const isChecked = e.target.checked;
    
    let newCompanies;
    if (isChecked) {
      newCompanies = [...filters.companies, company];
    } else {
      newCompanies = filters.companies.filter(c => c !== company);
    }
    
    dispatch(setCompanyFilter(newCompanies));
  };

  const handleConnectionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const connection = e.target.value === 'null' ? null : Number(e.target.value);
    const isChecked = e.target.checked;
    
    let newConnections;
    if (isChecked) {
      newConnections = [...filters.connectionAmount, connection];
    } else {
      newConnections = filters.connectionAmount.filter(c => c !== connection);
    }
    
    dispatch(setConnectionFilter(newConnections));
  };

  return (
    <div className="filter-container">
      <div className="filter-section">
        <h3>Авиакомпании</h3>
        {companies.map(company => (
          <label key={company} className="filter-option">
            <input
              type="checkbox"
              name={company}
              checked={filters.companies.includes(company)}
              onChange={handleCompanyChange}
            />
            <span> - {company}</span>
          </label>
        ))}
      </div>
      
      <div className="filter-section">
        <h3>Количество пересадок</h3>
        {connections.map(connection => (
          <label key={connection === null ? 'null' : connection} className="filter-option">
            <input
              type="checkbox"
              value={connection === null ? 'null' : connection}
              checked={filters.connectionAmount.includes(connection)}
              onChange={handleConnectionChange}
            />
            <span> - {connection === null ? 'Без пересадок' : `${connection} пересадки`}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default Filter;