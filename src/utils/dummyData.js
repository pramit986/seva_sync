// Comprehensive Mock Data for SevaSync Presentation

export const mockRequests = [
  { id: '1', title: 'Flood Relief Supplies Distribution', category: 'Emergency Response', status: 'Pending', urgencyScore: 95, location: { lat: 18.5204, lng: 73.8567 }, description: 'Need immediate food, water packets, and blankets for stranded families due to heavy flooding.' },
  { id: '2', title: 'Weekend Teaching Initiative', category: 'Education', status: 'Active', urgencyScore: 40, location: { lat: 18.5304, lng: 73.8667 }, description: 'Math and Science tutoring for 5th to 8th graders at the local community center.' },
  { id: '3', title: 'Free Medical Checkup Camp', category: 'Healthcare', status: 'Completed', urgencyScore: 75, location: { lat: 18.5104, lng: 73.8467 }, description: 'Assist doctors in free checkup camp. Need volunteers for registration and crowd control.' },
  { id: '4', title: 'Old Age Home Companionship', category: 'Community', status: 'Pending', urgencyScore: 30, location: { lat: 18.5404, lng: 73.8767 }, description: 'Spend quality time with the elderly, read books, and organize light entertainment.' },
  { id: '5', title: 'Emergency Food Distribution', category: 'Food & Nutrition', status: 'Active', urgencyScore: 90, location: { lat: 18.5504, lng: 73.8867 }, description: 'Urgent distribution of 500 hot meals in the Shivaji Nagar slum area following the fire incident.' },
  { id: '6', title: 'Blood Plasma Donation Drive', category: 'Healthcare', status: 'Pending', urgencyScore: 88, location: { lat: 18.5604, lng: 73.8967 }, description: 'Urgent requirement of O+ and AB+ plasma donors at City Hospital.' },
  { id: '7', title: 'Stray Animal Rescue', category: 'Animal Welfare', status: 'Active', urgencyScore: 65, location: { lat: 18.5004, lng: 73.8367 }, description: 'Rescue and provide medical aid to injured stray dogs in the downtown area.' },
  { id: '8', title: 'Beach Cleanup Drive', category: 'Environment', status: 'Completed', urgencyScore: 25, location: { lat: 18.4904, lng: 73.8267 }, description: 'Sunday morning beach cleanup to remove plastics and hazardous waste.' },
  { id: '9', title: 'Winter Clothes Collection', category: 'Community', status: 'Pending', urgencyScore: 50, location: { lat: 18.5704, lng: 73.9067 }, description: 'Collecting gently used warm clothes and blankets before the winter peak.' },
  { id: '10', title: 'Digital Literacy Workshop', category: 'Education', status: 'Active', urgencyScore: 35, location: { lat: 18.5804, lng: 73.9167 }, description: 'Teaching basic computer skills and online safety to women in rural areas.' }
];

export const calculateUrgencyScore = (description) => {
  let score = 30; // base score
  const lowerDesc = description.toLowerCase();
  
  if (lowerDesc.includes('urgent') || lowerDesc.includes('emergency')) score += 40;
  if (lowerDesc.includes('medical') || lowerDesc.includes('doctor') || lowerDesc.includes('hospital')) score += 30;
  if (lowerDesc.includes('food') || lowerDesc.includes('water')) score += 20;
  if (lowerDesc.includes('stranded') || lowerDesc.includes('flood') || lowerDesc.includes('fire') || lowerDesc.includes('rescue')) score += 30;
  
  return Math.min(score, 100);
};

export const mockVolunteers = [
  { id: 'v1', name: 'Rahul Sharma', email: 'rahul@example.com', phone: '+91 98765 43210' },
  { id: 'v2', name: 'Priya Patel', email: 'priya@example.com', phone: '+91 98765 43211' },
  { id: 'v3', name: 'Amit Kumar', email: 'amit@example.com', phone: '+91 98765 43212' },
  { id: 'v4', name: 'Sneha Desai', email: 'sneha@example.com', phone: '+91 98765 43213' },
  { id: 'v5', name: 'Vikram Singh', email: 'vikram@example.com', phone: '+91 98765 43214' },
  { id: 'v6', name: 'Neha Gupta', email: 'neha@example.com', phone: '+91 98765 43215' },
  { id: 'v7', name: 'Karan Malhotra', email: 'karan@example.com', phone: '+91 98765 43216' },
  { id: 'v8', name: 'Pooja Iyer', email: 'pooja@example.com', phone: '+91 98765 43217' }
];

export const mockActivities = [
  {
    id: 'a1',
    title: 'Blood Donation Camp',
    description: 'Annual blood donation drive in collaboration with Red Cross. Volunteers needed for registration, guiding donors, and managing refreshment stalls.',
    date: '2026-05-05',
    location: 'College Main Auditorium',
    capacity: 25,
    bookedStudents: ['v1', 'v3', 'v6']
  },
  {
    id: 'a2',
    title: 'Mega Tree Plantation Drive',
    description: 'Planting 1000 indigenous saplings across the North Campus Grounds and nearby adopted hills to combat soil erosion.',
    date: '2026-05-10',
    location: 'North Campus Grounds & Surrounding Hills',
    capacity: 50,
    bookedStudents: ['v2', 'v4', 'v7']
  },
  {
    id: 'a3',
    title: 'Slum Education Workshop',
    description: 'Weekend interactive teaching session for underprivileged children focusing on basic mathematics and hygiene awareness.',
    date: '2026-05-15',
    location: 'Shivaji Nagar Community Hall',
    capacity: 5,
    bookedStudents: ['v2', 'v4', 'v5', 'v1', 'v3'] // Full
  },
  {
    id: 'a4',
    title: 'Traffic Awareness Campaign',
    description: 'Assisting traffic police at major intersections to distribute road safety pamphlets and guide pedestrians.',
    date: '2026-05-20',
    location: 'Deccan Gymkhana Junction',
    capacity: 30,
    bookedStudents: ['v8', 'v5']
  },
  {
    id: 'a5',
    title: 'E-Waste Collection Drive',
    description: 'Door-to-door campaign in the college vicinity to collect old electronics, batteries, and wires for safe recycling.',
    date: '2026-05-25',
    location: 'College Campus & Local Hostels',
    capacity: 15,
    bookedStudents: []
  }
];

export const mockNssStudents = [
  { id: 'ns1', name: 'Rohan Gupta', branch: 'Computer Science', year: '3rd', nssId: 'NSS-2024-001', totalHours: 45, eventsParticipated: 4 },
  { id: 'ns2', name: 'Simran Kaur', branch: 'Mechanical', year: '2nd', nssId: 'NSS-2024-002', totalHours: 120, eventsParticipated: 12 },
  { id: 'ns3', name: 'Arjun Reddy', branch: 'Civil', year: '4th', nssId: 'NSS-2024-003', totalHours: 85, eventsParticipated: 8 },
  { id: 'ns4', name: 'Ananya Sharma', branch: 'Electronics', year: '1st', nssId: 'NSS-2024-004', totalHours: 20, eventsParticipated: 2 },
  { id: 'ns5', name: 'Kabir Das', branch: 'Information Tech', year: '3rd', nssId: 'NSS-2024-005', totalHours: 110, eventsParticipated: 10 },
  { id: 'ns6', name: 'Meera Rajput', branch: 'Chemical', year: '2nd', nssId: 'NSS-2024-006', totalHours: 65, eventsParticipated: 6 },
  { id: 'ns7', name: 'Aditya Verma', branch: 'Computer Science', year: '1st', nssId: 'NSS-2024-007', totalHours: 10, eventsParticipated: 1 },
  { id: 'ns8', name: 'Zoya Khan', branch: 'Civil', year: '3rd', nssId: 'NSS-2024-008', totalHours: 95, eventsParticipated: 9 },
  { id: 'ns9', name: 'Karthik Nair', branch: 'Mechanical', year: '4th', nssId: 'NSS-2024-009', totalHours: 125, eventsParticipated: 15 },
  { id: 'ns10', name: 'Ishaan Joshi', branch: 'Electronics', year: '2nd', nssId: 'NSS-2024-010', totalHours: 55, eventsParticipated: 5 }
];

export const mockNssCamps = [
  {
    id: 'c1',
    title: 'Winter Special 7-Day Residential Camp',
    date: '2026-12-10',
    time: '09:00 AM',
    location: 'Adopted Village Palghar',
    description: 'Intensive 7-day residential camp focusing on rural infrastructure development, literacy drives, and women empowerment workshops.',
    hoursValue: 50,
    studentsAssigned: ['ns1', 'ns2', 'ns3', 'ns5', 'ns8', 'ns9']
  },
  {
    id: 'c2',
    title: 'Campus Plastic Free Drive',
    date: '2026-06-05',
    time: '10:00 AM',
    location: 'Main College Campus',
    description: 'Thorough cleaning of the campus, installing color-coded recycling bins, and hosting an awareness seminar.',
    hoursValue: 5,
    studentsAssigned: ['ns1', 'ns4', 'ns6', 'ns7']
  },
  {
    id: 'c3',
    title: 'Rural Health & Eye Checkup',
    date: '2026-07-15',
    time: '08:30 AM',
    location: 'Dahanu Coastal Area',
    description: 'Assisting NGOs and medical professionals in conducting free eye tests and general health screenings for villagers.',
    hoursValue: 12,
    studentsAssigned: ['ns2', 'ns3', 'ns8', 'ns10']
  },
  {
    id: 'c4',
    title: 'Disaster Management Training',
    date: '2026-08-20',
    time: '09:00 AM',
    location: 'College Sports Ground',
    description: 'Full-day workshop with the NDRF teaching CPR, fire safety, and emergency evacuation protocols.',
    hoursValue: 8,
    studentsAssigned: ['ns1', 'ns2', 'ns3', 'ns4', 'ns5', 'ns6', 'ns7', 'ns8', 'ns9', 'ns10']
  },
  {
    id: 'c5',
    title: 'Orphanage Renovation Project',
    date: '2026-09-05',
    time: '07:00 AM',
    location: 'Asha Bhavan, Pune',
    description: 'Painting walls, repairing furniture, and setting up a new mini-library for the children at the orphanage.',
    hoursValue: 15,
    studentsAssigned: ['ns5', 'ns9', 'ns10']
  }
];

export const mockAdoptedAreas = [
  { id: 'ar1', name: 'Palghar Village Cluster', lat: 19.6967, lng: 72.7699, status: 'Active', tasksDone: 15, impact: 'Improved sanitation and solar lighting.' },
  { id: 'ar2', name: 'Dahanu Coastal Belt', lat: 19.9912, lng: 72.7397, status: 'Completed', tasksDone: 22, impact: 'Planted 5000 mangroves; trained 50 women in tailoring.' },
  { id: 'ar3', name: 'Kalyan Slum Rehabilitation', lat: 19.2403, lng: 73.1305, status: 'Active', tasksDone: 8, impact: 'Ongoing weekend education drives and health camps.' },
  { id: 'ar4', name: 'Bhor Tribal Hamlets', lat: 18.1500, lng: 73.8500, status: 'Pending', tasksDone: 2, impact: 'Initial survey completed. Medical camps scheduled.' },
  { id: 'ar5', name: 'Karjat Watershed Project', lat: 18.9100, lng: 73.3300, status: 'Active', tasksDone: 34, impact: 'Built 3 check dams and organized sustainable farming workshops.' }
];
