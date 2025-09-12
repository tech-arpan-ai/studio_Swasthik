export type MockUser = {
  id: string;
  name: string;
  language: 'Hindi' | 'Bengali' | 'English' | 'Oriya';
  typicalActiveHours: string; // e.g., "8 PM - 10 PM"
};

export const mockUsers: MockUser[] = [
  {
    id: 'user-001',
    name: 'Suresh Kumar',
    language: 'Hindi',
    typicalActiveHours: '8 PM - 10 PM',
  },
  {
    id: 'user-002',
    name: 'Anjali Das',
    language: 'Bengali',
    typicalActiveHours: '7 AM - 9 AM',
  },
  {
    id: 'user-003',
    name: 'Priya Sharma',
    language: 'English',
    typicalActiveHours: '1 PM - 3 PM',
  },
  {
    id: 'user-004',
    name: 'Manish Nayak',
    language: 'Oriya',
    typicalActiveHours: '9 PM - 11 PM',
  },
];
