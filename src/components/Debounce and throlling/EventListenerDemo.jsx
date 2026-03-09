// import { use } from "chai";
import React, { useEffect, useState } from "react";

function EventListenerDemo() {

  const [count, setCount] = useState(0);

  const handleScroll = () => {
    console.log("🚨 Scroll event triggered");
  };

  // ❌ WRONG: attaching listener inside component body
  // This runs every time the component re-renders
  useEffect(() => {
  window.addEventListener("scroll", handleScroll);
  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      
      <h2>Event Listener Re-render Demo</h2>

      <button onClick={() => setCount(count + 1)}>
        Re-render Component ({count})
      </button>

      <p>Click the button multiple times, then scroll the page.</p>
      <p>You will see multiple logs in the console.</p>

      <div style={{ height: "2000px", background: "#f0f0f0" }} />
      
    </div>
  );
}

export default EventListenerDemo;