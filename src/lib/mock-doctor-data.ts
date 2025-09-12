
export type Doctor = {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string; // In a real app, never store plain text passwords
};

// Mock Doctor Data - This would be a database in a real app.
export const mockDoctorStore = new Map<string, Doctor>();

// Pre-populate with a test doctor for convenience
const testDoctor: Doctor = {
    id: 'doc-001',
    fullName: 'Dr. Sharma',
    email: 'sharma@example.com',
    passwordHash: 'password123' // This is not a real hash, for demo purposes only
};
mockDoctorStore.set(testDoctor.email, testDoctor);


// Helper function to find a doctor by email
export function findDoctorByEmail(email: string): Doctor | undefined {
    return mockDoctorStore.get(email);
}

// Helper function to add a new doctor
export function addDoctor(doctorData: Omit<Doctor, 'id' | 'passwordHash'> & { password: string }): Doctor {
    const existingDoctor = findDoctorByEmail(doctorData.email);
    if (existingDoctor) {
        throw new Error('A doctor with this email already exists.');
    }
    
    const newDoctor: Doctor = {
        id: `doc-${Date.now()}`,
        fullName: doctorData.fullName,
        email: doctorData.email,
        passwordHash: doctorData.password // Again, plain text for demo only. Use bcrypt in production.
    };

    mockDoctorStore.set(newDoctor.email, newDoctor);
    return newDoctor;
}
