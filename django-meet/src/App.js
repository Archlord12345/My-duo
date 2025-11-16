import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import DashboardPage from './pages/DashboardPage';
import NewMeetingPage from './pages/NewMeetingPage';
import ScheduleMeetingPage from './pages/ScheduleMeetingPage';
import JoinMeetingPage from './pages/JoinMeetingPage';
import VideoCallPage from './pages/VideoCallPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/new-meeting" element={<NewMeetingPage />} />
          <Route path="/schedule-meeting" element={<ScheduleMeetingPage />} />
          <Route path="/join-meeting" element={<JoinMeetingPage />} />
          <Route path="/video-call" element={<VideoCallPage />} />
          <Route path="/" element={<DashboardPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
