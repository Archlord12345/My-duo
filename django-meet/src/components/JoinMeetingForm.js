import React from 'react';

const JoinMeetingForm = () => {
  return (
    <form>
      <div>
        <label>Meeting ID or Link</label>
        <input type="text" />
      </div>
      <button type="submit">Join Meeting</button>
    </form>
  );
};

export default JoinMeetingForm;
