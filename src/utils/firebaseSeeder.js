/**
 * Firestore Data Seeder
 * 
 * Run this once to populate your Firestore database with the mock data.
 * 
 * Usage: 
 *   1. Import this function in any component (e.g., App.jsx) temporarily
 *   2. Call seedFirestore() from a button click or useEffect
 *   3. Remove after seeding is complete
 * 
 * Example:
 *   import { seedFirestore } from './utils/firebaseSeeder';
 *   // In a component: <button onClick={seedFirestore}>Seed Database</button>
 */

import { db } from '../firebase/config';
import { collection, doc, setDoc } from 'firebase/firestore';
import { 
  mockRequests, 
  mockVolunteers, 
  mockActivities, 
  mockNssStudents, 
  mockNssCamps, 
  mockAdoptedAreas 
} from './dummyData';

export const seedFirestore = async () => {
  try {
    console.log('🌱 Starting Firestore seeding...');

    // Seed Requests
    for (const request of mockRequests) {
      await setDoc(doc(db, 'requests', request.id), {
        ...request,
        createdAt: new Date().toISOString()
      });
    }
    console.log('✅ Requests seeded:', mockRequests.length);

    // Seed Volunteers
    for (const volunteer of mockVolunteers) {
      await setDoc(doc(db, 'volunteers', volunteer.id), {
        ...volunteer,
        createdAt: new Date().toISOString()
      });
    }
    console.log('✅ Volunteers seeded:', mockVolunteers.length);

    // Seed Activities
    for (const activity of mockActivities) {
      await setDoc(doc(db, 'activities', activity.id), {
        ...activity,
        createdAt: new Date().toISOString()
      });
    }
    console.log('✅ Activities seeded:', mockActivities.length);

    // Seed NSS Students
    for (const student of mockNssStudents) {
      await setDoc(doc(db, 'nssStudents', student.id), {
        ...student,
        createdAt: new Date().toISOString()
      });
    }
    console.log('✅ NSS Students seeded:', mockNssStudents.length);

    // Seed NSS Camps
    for (const camp of mockNssCamps) {
      await setDoc(doc(db, 'nssCamps', camp.id), {
        ...camp,
        createdAt: new Date().toISOString()
      });
    }
    console.log('✅ NSS Camps seeded:', mockNssCamps.length);

    // Seed Adopted Areas
    for (const area of mockAdoptedAreas) {
      await setDoc(doc(db, 'adoptedAreas', area.id), {
        ...area,
        createdAt: new Date().toISOString()
      });
    }
    console.log('✅ Adopted Areas seeded:', mockAdoptedAreas.length);

    console.log('🎉 Firestore seeding complete! All collections populated.');
    alert('Firestore seeded successfully! Check your Firebase Console.');
    return true;
  } catch (error) {
    console.error('❌ Error seeding Firestore:', error);
    alert('Error seeding Firestore. Check console for details.');
    return false;
  }
};
