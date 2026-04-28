import React, { useState } from 'react';
import { Calendar, Users, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { mockActivities } from '../utils/dummyData';

const ActivitiesStudent = () => {
  const [activities, setActivities] = useState(mockActivities);
  // Mock current student logic. Assume logged in student has ID 'v1'
  const currentStudentId = 'v1'; 

  const handleBookSlot = (activityId) => {
    setActivities(activities.map(act => {
      if (act.id === activityId && act.bookedStudents.length < act.capacity) {
        return {
          ...act,
          bookedStudents: [...act.bookedStudents, currentStudentId]
        };
      }
      return act;
    }));
    alert('Slot booked successfully!');
  };

  const handleCancelBooking = (activityId) => {
    setActivities(activities.map(act => {
      if (act.id === activityId) {
        return {
          ...act,
          bookedStudents: act.bookedStudents.filter(id => id !== currentStudentId)
        };
      }
      return act;
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">NSS Activities Portal</h1>
        <p className="text-sm text-slate-500 mt-1">Browse and book upcoming activities to earn your NSS credits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map(activity => {
          const bookedCount = activity.bookedStudents.length;
          const isFull = bookedCount >= activity.capacity;
          const isBookedByMe = activity.bookedStudents.includes(currentStudentId);
          const spotsLeft = activity.capacity - bookedCount;
          
          return (
            <div key={activity.id} className={`card flex flex-col transition-all ${isBookedByMe ? 'ring-2 ring-primary-500 border-transparent' : ''}`}>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-900 pr-4">{activity.title}</h3>
                  {isBookedByMe && (
                    <CheckCircle className="h-6 w-6 text-primary-500 flex-shrink-0" />
                  )}
                </div>
                
                <p className="text-slate-600 text-sm mb-4 line-clamp-3">{activity.description}</p>
                
                <div className="space-y-2 text-sm text-slate-500 mb-6">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                    {activity.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-slate-400" />
                    {activity.location}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-slate-400" />
                    {spotsLeft > 0 ? (
                      <span className="font-medium text-green-600">{spotsLeft} spots remaining</span>
                    ) : (
                      <span className="font-medium text-red-500">Fully Booked</span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-slate-100">
                {isBookedByMe ? (
                  <button 
                    onClick={() => handleCancelBooking(activity.id)}
                    className="w-full btn-secondary text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200"
                  >
                    Cancel Booking
                  </button>
                ) : (
                  <button 
                    onClick={() => handleBookSlot(activity.id)}
                    disabled={isFull}
                    className={`w-full flex justify-center items-center py-2 px-4 rounded-lg font-medium transition-colors ${
                      isFull 
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                        : 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm'
                    }`}
                  >
                    {isFull ? 'No Slots Available' : 'Book My Slot'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivitiesStudent;
