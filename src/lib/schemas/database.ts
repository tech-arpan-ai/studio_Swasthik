
// Define the Doctor type based on the database table
export type Doctor = {
  id: number;
  full_name: string;
  email: string;
  created_at: string;
};

// Define the Worker type based on the new database table
export type Worker = {
  health_id: string;
  full_name: string;
  aadhaar: string;
  phone: string;
  language: string | null;
  typical_active_hours: string | null;
  created_at: string;
  age: number | null;
  allergies: string | null;
};
