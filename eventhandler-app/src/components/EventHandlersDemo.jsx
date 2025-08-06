import React, { useState } from 'react';
import '../App.css';

function EventHandlersDemo() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [selectedOption, setSelectedOption] = useState('button');
  const [eventLog, setEventLog] = useState([]);
  const [isToggled, setIsToggled] = useState(false);

  const handleButtonClick = () => {
    setCount(prev => prev + 1);
    logEvent('Button clicked! Count incremented.');
  };

  const handleDoubleClick = () => {
    setCount(prev => prev + 2);
    logEvent('Double clicked! Count incremented by 2.');
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    logEvent(`Input changed to: "${e.target.value}"`);
  };

  const handleSelectChange = (e) => {
    setSelectedOption(e.target.value);
    logEvent(`Selected event type: ${e.target.value}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    logEvent(`Form submitted with input: "${inputValue}"`);
    alert(`You entered: ${inputValue}`);
    setInputValue('');
  };

  const handleToggle = () => {
    setIsToggled(prev => !prev);
    logEvent(`Toggle switched to ${!isToggled ? 'ON' : 'OFF'}`);
  };

  const logEvent = (message) => {
    setEventLog(prevLog => [
      ...prevLog,
      {
        id: Date.now(),
        message,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  return (
    <div className="container">
      <h1>React Event Handlers Demo</h1>
      <div className="counter-display">
        Current Count: {count}
      </div>

      <div className="button-section">
        <h2>Click Events</h2>
        <button onClick={handleButtonClick}>Click Me (+1)</button>
        <button onDoubleClick={handleDoubleClick}>Double Click Me (+2)</button>
        <button
          onClick={handleToggle}
          style={{ background: isToggled ? '#28a745' : '#dc3545' }}
        >
          {isToggled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="form-section">
        <h2>Form Events</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Type something:
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Try typing..."
            />
          </label>
          <button type="submit">Submit</button>
        </form>
      </div>

      <div className="select-section">
        <h2>Select Event</h2>
        <select value={selectedOption} onChange={handleSelectChange}>
          <option value="button">Button Click</option>
          <option value="input">Input Change</option>
          <option value="form">Form Submit</option>
        </select>
        <p>Selected event type: {selectedOption}</p>
      </div>

      <div className="event-log">
        <h2>Event Log</h2>
        {eventLog.length === 0 ? (
          <p>No events yet. Interact with the components above.</p>
        ) : (
          eventLog.map(event => (
            <div key={event.id} className="log-entry">
              [{event.timestamp}] {event.message}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default EventHandlersDemo;
