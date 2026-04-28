import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, BarChart3, Map, CheckSquare, HeartHandshake, ClipboardList, Calendar, Users, Award, FileText, Upload } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import clsx from 'clsx';

const Sidebar = () => {
  const { currentUser } = useAuth();
  const location = useLocation();
  const isNgo = currentUser?.role === 'ngo';
  const isCoordinator = currentUser?.role === 'nss_coordinator';
  const isStudent = currentUser?.role === 'nss_student';

  const ngoLinks = [
    { name: 'Dashboard', path: '/ngo-dashboard', icon: LayoutDashboard },
    { name: 'Add Request', path: '/add-request', icon: PlusCircle },
    { name: 'Manage Activities', path: '/manage-activities', icon: Calendar },
    { name: 'Attendance', path: '/attendance', icon: ClipboardList },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Map View', path: '/map-view', icon: Map },
  ];

  const volunteerLinks = [
    { name: 'Dashboard', path: '/volunteer-dashboard', icon: LayoutDashboard },
    { name: 'Browse Activities', path: '/browse-events', icon: Calendar },
    { name: 'My Tasks', path: '/my-tasks', icon: CheckSquare },
  ];

  const nssCoordinatorLinks = [
    { name: 'NSS Dashboard', path: '/nss-dashboard', icon: BarChart3 },
    { name: 'Manage Students', path: '/manage-students', icon: Users },
    { name: 'Events & Camps', path: '/camp-management', icon: Calendar },
    { name: 'Attendance', path: '/nss-attendance', icon: ClipboardList },
    { name: 'Certificates', path: '/certificates', icon: Award },
    { name: 'Area Adoption', path: '/area-adoption', icon: Map },
    { name: 'Full Map View', path: '/map-view', icon: Map },
    { name: 'App Analytics', path: '/analytics', icon: BarChart3 },
  ];

  const nssStudentLinks = [
    { name: 'My Dashboard', path: '/nss-student-dashboard', icon: LayoutDashboard },
    { name: 'Browse Events', path: '/browse-events', icon: Calendar },
    { name: 'Survey Upload', path: '/survey-upload', icon: FileText },
    { name: 'Activity Proof', path: '/activity-proof', icon: Upload },
    { name: 'Full Map View', path: '/map-view', icon: Map },
  ];

  let links = volunteerLinks;
  if (isNgo) links = ngoLinks;
  if (isCoordinator) links = nssCoordinatorLinks;
  if (isStudent) links = nssStudentLinks;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col transition-all duration-300 z-10 hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-slate-100">
        <HeartHandshake className="h-8 w-8 text-primary-600 mr-3" />
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">
          SevaSync
        </span>
      </div>
      
      <div className="p-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-3">
          Menu
        </p>
        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname.startsWith(link.path);
            
            return (
              <NavLink
                key={link.name}
                to={link.path}
                className={clsx(
                  'flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors group',
                  isActive 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                )}
              >
                <Icon 
                  className={clsx(
                    'mr-3 h-5 w-5 flex-shrink-0 transition-colors',
                    isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-500'
                  )} 
                />
                {link.name}
              </NavLink>
            );
          })}
        </nav>
      </div>
      
      <div className="mt-auto p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-sm font-medium text-slate-900">Need Help?</p>
          <p className="text-xs text-slate-500 mt-1">Contact support at support@sevasync.com</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
