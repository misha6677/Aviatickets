import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { mockTickets } from '../../data/mockTickets';
import type { Ticket } from "../../types";

export const fetchTickets = createAsyncThunk(
  'tickets/fetchTickets',
  async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return mockTickets;
  }
);

interface TicketsState {
  originalList: Ticket[];
  filteredList: Ticket[];
  loading: boolean;
  error: string | null;
  sortType: 'price' | 'duration' | 'connectionAmount';
  filters: {
    companies: string[];
    connectionAmount: (number | null)[];
  };
}

const initialState: TicketsState = {
  originalList: [],
  filteredList: [],
  loading: false,
  error: null,
  sortType: 'price',
  filters: {
    companies: [],
    connectionAmount: [],
  },
};

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    setSortType: (state, action: PayloadAction<'price' | 'duration' | 'connectionAmount'>) => {
      state.sortType = action.payload;
      applyFiltersAndSort(state);
    },
    setCompanyFilter: (state, action: PayloadAction<string[]>) => {
      state.filters.companies = action.payload;
      applyFiltersAndSort(state);
    },
    setConnectionFilter: (state, action: PayloadAction<(number | null)[]>) => {
      state.filters.connectionAmount = action.payload;
      applyFiltersAndSort(state);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.originalList = action.payload;
        state.loading = false;
        applyFiltersAndSort(state);
      });
  },
});

// Функция для применения фильтров и сортировки
function applyFiltersAndSort(state: TicketsState) {
  let filtered = [...state.originalList];

  // Фильтрация по компаниям
  if (state.filters.companies.length > 0) {
    filtered = filtered.filter(ticket => 
      state.filters.companies.includes(ticket.company)
    );
  }

  // Фильтрация по количеству пересадок
  if (state.filters.connectionAmount.length > 0) {
    filtered = filtered.filter(ticket => 
      state.filters.connectionAmount.includes(ticket.connectionAmount)
    );
  }

  // Сортировка
  switch (state.sortType) {
    case 'price':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'duration':
      filtered.sort((a, b) => a.duration - b.duration);
      break;
    case 'connectionAmount':
      filtered.sort((a, b) => {
        const aConn = a.connectionAmount ?? 0;
        const bConn = b.connectionAmount ?? 0;
        return aConn - bConn;
      });
      break;
  }

  state.filteredList = filtered;
}

export const { setSortType, setCompanyFilter, setConnectionFilter } = ticketsSlice.actions;
export default ticketsSlice.reducer;