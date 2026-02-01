import { useState, useEffect } from "react";
import { format } from "date-fns"; // import format function from date-fns
import "./App.css"; // import your CSS file

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update the clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup timer on unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1 className="clock-title">Dynamic Color Clock</h1>
      <p className="clock-time">
        {format(currentTime, "eeee, MMMM do yyyy, hh:mm:ss a")}
      </p>
    </div>
  );
}

export default App;
