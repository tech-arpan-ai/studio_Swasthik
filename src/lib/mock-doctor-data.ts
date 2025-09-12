
export type Doctor = {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string; // In a real app, never store plain text passwords
};

// Mock Doctor Data - This would be a database in a real app.
export const mockDoctorStore = new Map<string, Doctor>();

// Function to add a new doctor
export function addDoctor(doctorData: Omit<Doctor, 'id' | 'passwordHash'> & { password: string }): Doctor {
    if (mockDoctorStore.has(doctorData.email)) {
        throw new Error('A doctor with this email already exists.');
    }
    
    const newDoctor: Doctor = {
        id: `doc-${Date.now()}`,
        fullName: doctorData.fullName,
        email: doctorData.email,
        passwordHash: doctorData.password // In a real app, use bcrypt to hash this.
    };

    mockDoctorStore.set(newDoctor.email, newDoctor);
    return newDoctor;
}


// Helper function to find a doctor by email
export function findDoctorByEmail(email: string): Doctor | undefined {
    return mockDoctorStore.get(email);
}


// Pre-populate with a test doctor for convenience
addDoctor({
    fullName: 'Dr. Sharma',
    email: 'sharma@example.com',
    password: 'password123'
});
