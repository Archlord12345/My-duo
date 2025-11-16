import React from 'react';
import UserInfo from '../components/UserInfo';
import MeetingList from '../components/MeetingList';
import MeetingControls from '../components/MeetingControls';

const DashboardPage = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <UserInfo />
      <MeetingControls />
      <MeetingList />
    </div>
  );
};

export default DashboardPage;
