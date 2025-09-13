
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
    name: 'Siddhartha Dutta',
    role: 'Lead Developer & Architect',
    bio: 'Anika is the visionary behind Swasthik, driving the technical strategy and ensuring the platform is robust and secure.',
    imageId: 'team-member-2'
  },
  {
    id: 'team-002',
    name: 'Bitan Chakraborty',
    role: 'Public Health Specialist',
    bio: 'With a deep understanding of community health, Bitan ensures our solutions meet the real-world needs of migrant workers.',
    imageId: 'team-member-1'
  },
  {
    id: 'team-003',
    name: 'Arpan De',
    role: 'UX/UI Designer',
    bio: 'Priya crafts the user experience, focusing on creating an accessible and intuitive interface for all users, regardless of literacy.',
    imageId: 'team-member-3'
  },
  {
    id: 'team-004',
    name: 'Susmit Goswami',
    role: 'Full Stack Developer',
    bio: 'Vikram leads our AI initiatives, developing intelligent features like the symptom checker and smart reminders.',
    imageId: 'team-member-4'
  },
  {
    id: 'team-005',
    name: 'Melisa Banu',
    role: 'Community Outreach Coordinator',
    bio: 'Fatima works directly with NGOs and community leaders to ensure our platform reaches those who need it most.',
    imageId: 'team-member-5'
  },
  {
    id: 'team-006',
    name: 'Srijita Paul',
    role: 'Mobile & PWA Engineer',
    bio: 'Sameer specializes in creating our offline-first Progressive Web App, ensuring reliability in low-connectivity areas.',
    imageId: 'team-member-6'
  }
];
