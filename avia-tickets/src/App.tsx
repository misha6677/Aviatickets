import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './hooks/redux';
import { fetchTickets } from './store/slices/ticketsSlice';
import TicketList from './components/TicketList/TicketList';
import Sort from './components/Sort/Sort';
import Filter from './components/Filter/Filter';
import './App.css';

function App() {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector(state => state.tickets);

  useEffect(() => {
    dispatch(fetchTickets());
  }, [dispatch]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Поиск авиабилетов</h1>
      </header>
      
      <div className="app-content">
        <aside className="sidebar">
          <Sort />
          <Filter />
        </aside>
        
        <main className="main-content">
          {loading && <div className="loading">Загрузка билетов...</div>}
          {error && <div className="error">Ошибка: {error}</div>}
          {!loading && !error && <TicketList />}
        </main>
      </div>
    </div>
  );
}

export default App;