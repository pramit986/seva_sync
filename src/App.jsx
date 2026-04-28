import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import MainLayout from './layouts/MainLayout';
import PrivateRoute from './components/PrivateRoute';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import NGODashboard from './pages/NGODashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';
import AddRequest from './pages/AddRequest';
import Attendance from './pages/Attendance';
import Analytics from './pages/Analytics';
import MapView from './pages/MapView';
import ActivitiesTeacher from './pages/ActivitiesTeacher';
import ActivitiesStudent from './pages/ActivitiesStudent';
import MyTasks from './pages/MyTasks';

// NSS Coordinator Pages
import NSSDashboard from './pages/nss/NSSDashboard';
import ManageStudents from './pages/nss/ManageStudents';
import CampManagement from './pages/nss/CampManagement';
import AttendanceTracking from './pages/nss/AttendanceTracking';
import CertificateGenerator from './pages/nss/CertificateGenerator';
import AreaAdoption from './pages/nss/AreaAdoption';

// NSS Student Pages
import NSSStudentDashboard from './pages/student/NSSStudentDashboard';
import SurveyUpload from './pages/student/SurveyUpload';
import ActivityProof from './pages/student/ActivityProof';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          
          {/* Protected Routes for NGO Admin */}
          <Route element={<PrivateRoute requiredRole="ngo"><MainLayout /></PrivateRoute>}>
            <Route path="/ngo-dashboard" element={<NGODashboard />} />
            <Route path="/add-request" element={<AddRequest />} />
            <Route path="/manage-activities" element={<ActivitiesTeacher />} />
            <Route path="/attendance" element={<Attendance />} />
          </Route>
          
          {/* Protected Routes for Volunteers */}
          <Route element={<PrivateRoute requiredRole="volunteer"><MainLayout /></PrivateRoute>}>
            <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
            <Route path="/my-tasks" element={<MyTasks />} />
          </Route>

          {/* Shared Routes (accessible by multiple roles) */}
          <Route element={<PrivateRoute requiredRole={['ngo', 'nss_coordinator', 'nss_student', 'volunteer']}><MainLayout /></PrivateRoute>}>
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/map-view" element={<MapView />} />
            <Route path="/browse-events" element={<ActivitiesStudent />} />
          </Route>

          {/* Protected Routes for NSS Coordinator */}
          <Route element={<PrivateRoute requiredRole="nss_coordinator"><MainLayout /></PrivateRoute>}>
            <Route path="/nss-dashboard" element={<NSSDashboard />} />
            <Route path="/manage-students" element={<ManageStudents />} />
            <Route path="/camp-management" element={<CampManagement />} />
            <Route path="/nss-attendance" element={<AttendanceTracking />} />
            <Route path="/certificates" element={<CertificateGenerator />} />
            <Route path="/area-adoption" element={<AreaAdoption />} />
          </Route>

          {/* Protected Routes for NSS Student */}
          <Route element={<PrivateRoute requiredRole="nss_student"><MainLayout /></PrivateRoute>}>
            <Route path="/nss-student-dashboard" element={<NSSStudentDashboard />} />
            <Route path="/survey-upload" element={<SurveyUpload />} />
            <Route path="/activity-proof" element={<ActivityProof />} />
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
