import React from 'react';

const ScheduleMeetingForm = () => {
  return (
    <form>
      <div>
        <label>Meeting Topic</label>
        <input type="text" />
      </div>
      <div>
        <label>Date</label>
        <input type="date" />
      </div>
      <div>
        <label>Time</label>
        <input type="time" />
      </div>
      <button type="submit">Schedule Meeting</button>
    </form>
  );
};

export default ScheduleMeetingForm;
