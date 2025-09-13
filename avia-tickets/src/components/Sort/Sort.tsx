import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { setSortType } from '../../store/slices/ticketsSlice';
import './Sort.css';

const Sort: React.FC = () => {
  const dispatch = useAppDispatch();
  const sortType = useAppSelector(state => state.tickets.sortType);

  const handleSortChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSortType(e.target.value as 'price' | 'duration' | 'connectionAmount'));
  };

  return (
    <div className="sort-container">
      <h3>Сортировка</h3>
      <label className="sort-option">
        <input
          type="radio"
          name="sort"
          value="price"
          checked={sortType === 'price'}
          onChange={handleSortChange}
        />
        <span> - по цене</span>
      </label>
      <label className="sort-option">
        <input
          type="radio"
          name="sort"
          value="duration"
          checked={sortType === 'duration'}
          onChange={handleSortChange}
        />
        <span> - по времени в пути</span>
      </label>
      <label className="sort-option">
        <input
          type="radio"
          name="sort"
          value="connectionAmount"
          checked={sortType === 'connectionAmount'}
          onChange={handleSortChange}
        />
        <span> - по количеству пересадок</span>
      </label>
    </div>
  );
};

export default Sort;