export type Doctor = {
    id: number;
    full_name: string;
    email: string;
    created_at: string;
};
  
export const mockDoctorStore = new Map<number, Doctor>();
  
function getInitialDoctors(): Doctor[] {
    return [
      { id: 1, full_name: 'Dr. Aarav Sharma', email: 'aarav.sharma@clinic.com', created_at: '2023-10-26T10:00:00Z' },
      { id: 2, full_name: 'Dr. Isha Gupta', email: 'isha.gupta@clinic.com', created_at: '2023-11-15T14:30:00Z' },
      { id: 3, full_name: 'Dr. Rohan Mehra', email: 'rohan.mehra@clinic.com', created_at: '2024-01-05T09:15:00Z' },
    ];
}
  
// Populate the store if it's empty
if (mockDoctorStore.size === 0) {
    getInitialDoctors().forEach(doctor => {
        mockDoctorStore.set(doctor.id, doctor);
    });
}
