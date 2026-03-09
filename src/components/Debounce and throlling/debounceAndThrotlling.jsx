// ============================================
// 🎯 DEBOUNCE & THROTTLE - Clean Examples
// ============================================

import React, { useEffect, useRef, useState } from 'react';

import EventListenerDemo from './EventListenerDemo';

function DebounceAndThrottling() {
  const [searchTerm, setSearchTerm] = useState('');

  // Refs persist across re-renders without causing re-renders
  const debounceTimer = useRef(null);
  const lastCallTime = useRef(0);

  // ============================================
  // 🔁 DEBOUNCE: "Wait until user stops typing"
  // ============================================
  // Use case: Search API call, form validation
  // Goal: Only execute AFTER user finishes action

  const handleDebounce = (value) => {
    // Step 1: Cancel previous timer (if user still typing)
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Step 2: Start new timer
    // Only runs if user stops typing for 500ms
    debounceTimer.current = setTimeout(() => {
      console.log('🔍 API Call:', value);
    }, 500);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);         // Update UI immediately
    handleDebounce(value);        // Debounce the API call
  };

  // ============================================
  // ⏱ THROTTLE: "Limit how often I run"
  // ============================================
  // Use case: Scroll events, window resize, mouse move
  // Goal: Execute at REGULAR INTERVALS, ignore extra calls
  
  const handleThrottle = () => {
    
    const now = Date.now();
    const timeSinceLastCall = now - lastCallTime.current;  // e.g. 0-0 = 0 ms on first call, then 100ms, 500ms, etc on subsequent calls

    // Only run if 1000ms (1 second) has passed
    if (timeSinceLastCall >= 1000) {
      console.log('📜 Scroll logged at:', new Date().toLocaleTimeString());
      lastCallTime.current = now; // Update last call time
    }
    // All other scroll events within 1 second are ignored
  };

  // Attach scroll listener on mount, cleanup on unmount   
  useEffect(() => {
    window.addEventListener('scroll', handleThrottle);
    return () => window.removeEventListener('scroll', handleThrottle);
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      {/* DEBOUNCE DEMO */}
      <h2>🔁 Debounce (Search)</h2>
      <p>Type fast - API only called after you stop for 500ms</p>
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={handleInputChange}
      />


      {/* THROTTLE DEMO */}
      <h2 style={{ marginTop: '2rem' }}>⏱ Throttle (Scroll)</h2>
      <p>Scroll fast - logged maximum once per second</p>
      <div style={{ height: '2000px', background: '#f0f0f0' }} />
   
    </div>
  );
}

export default DebounceAndThrottling;




// Without Debounce:
// User types "h" → API call
// User types "e" → API call  
// User types "l" → API call
// User types "l" → API call
// User types "o" → API call
// Result: 5 API calls! 😱

// With Debounce (500ms):
// User types "h" → Start timer (500ms)
// User types "e" → CANCEL timer, start new timer
// User types "l" → CANCEL timer, start new timer
// User types "l" → CANCEL timer, start new timer
// User types "o" → CANCEL timer, start new timer
// User stops... 500ms passes → API call ONCE! ✅
// Result: 1 API call! 🎉


// const handleDebounce = (value) => {
//   1️⃣ Is there a timer running? Cancel it!
//   if (debounceTimer.current) {
//     clearTimeout(debounceTimer.current);
//   }

//    2️⃣ Start fresh 500ms timer
//   debounceTimer.current = setTimeout(() => {
//    3️⃣ This only runs if no more typing for 500ms
//     console.log('🔍 API Call:', value);
//   }, 500);
// };