import React from 'react';
import VideoPlayer from '../components/VideoPlayer';
import Controls from '../components/Controls';
import ParticipantList from '../components/ParticipantList';

const VideoCallPage = () => {
  return (
    <div>
      <h1>Video Call</h1>
      <VideoPlayer />
      <Controls />
      <ParticipantList />
    </div>
  );
};

export default VideoCallPage;
