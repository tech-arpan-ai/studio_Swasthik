
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageId: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: 'team-001',
    name: 'Anika Sharma',
    role: 'Lead Developer & Architect',
    bio: 'Anika is the visionary behind Swasthik, driving the technical strategy and ensuring the platform is robust and secure.',
    imageId: 'team-member-2'
  },
  {
    id: 'team-002',
    name: 'Raj Patel',
    role: 'Public Health Specialist',
    bio: 'With a deep understanding of community health, Raj ensures our solutions meet the real-world needs of migrant workers.',
    imageId: 'team-member-1'
  },
  {
    id: 'team-003',
    name: 'Priya Singh',
    role: 'UX/UI Designer',
    bio: 'Priya crafts the user experience, focusing on creating an accessible and intuitive interface for all users, regardless of literacy.',
    imageId: 'team-member-3'
  }
];
