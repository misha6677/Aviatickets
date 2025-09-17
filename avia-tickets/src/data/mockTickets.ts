import type { Ticket } from '../types';

export const mockTickets: Ticket[] = [
  {
    id: 1,
    from: "SVO",
    to: "LED",
    company: "S7 Airlines",
    price: 4000,
    currency: 'RUB',
    time: { startTime: '12:00', endTime: '13:30' },
    duration: 90,
    date: '2023-01-01',
    connectionAmount: 0
  },
  {
    id: 2,
    from: "VKO",
    to: "GOJ",
    company: "Red Wings",
    price: 5000,
    currency: 'RUB',
    time: { startTime: '15:00', endTime: '17:30' },
    duration: 150,
    date: '2023-01-01',
    connectionAmount: 1
  },
  {
    id: 3,
    from: "DME",
    to: "EGO",
    company: "Pobeda",
    price: 3000,
    currency: 'RUB',
    time: { startTime: '08:00', endTime: '11:00' },
    duration: 180,
    date: '2023-01-01',
    connectionAmount: 2
  },
  {
    id: 4,
    from: "SVO",
    to: "KGD",
    company: "S7 Airlines",
    price: 6000,
    currency: 'RUB',
    time: { startTime: '20:00', endTime: '21:30' },
    duration: 90,
    date: '2023-01-01',
    connectionAmount: 0
  },
  {
    id: 5,
    from: "VKO",
    to: "KRR",
    company: "Pobeda",
    price: 3500,
    currency: 'RUB',
    time: { startTime: '10:00', endTime: '14:30' },
    duration: 270,
    date: '2023-01-01',
    connectionAmount: 1
  },
  {
    id: 6,
    from: "DME",
    to: "SVX",
    company: "Red Wings",
    price: 7000,
    currency: 'RUB',
    time: { startTime: '16:00', endTime: '20:00' },
    duration: 240,
    date: '2023-01-01',
    connectionAmount: 2
  },
  {
    id: 7,
    from: "SVO",
    to: "AER",
    company: "S7 Airlines",
    price: 8000,
    currency: 'RUB',
    time: { startTime: '09:00', endTime: '12:00' },
    duration: 180,
    date: '2023-01-01',
    connectionAmount: null
  },
  {
    id: 8,
    from: "VKO",
    to: "ROV",
    company: "Pobeda",
    price: 4500,
    currency: 'RUB',
    time: { startTime: '14:00', endTime: '18:30' },
    duration: 270,
    date: '2023-01-01',
    connectionAmount: 1
  }
];