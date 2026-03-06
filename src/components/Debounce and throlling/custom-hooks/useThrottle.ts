// ============================================
// hooks/useThrottle.ts
// ============================================
import { useEffect, useRef, useState } from 'react';

/**
 * ⏱ useThrottle Hook
 * 
 * Purpose: Limits how often a value can update (enforces minimum time between updates)
 * 
 * How it works:
 * 1. Value changes → update immediately (first time)
 * 2. Value changes again 100ms later → IGNORE (too soon)
 * 3. Value changes again 500ms later → IGNORE (too soon)
 * 4. Value changes again 1000ms later → UPDATE (enough time passed)
 * 
 * Real-world analogy:
 * Like a train that leaves the station every 10 minutes, no matter how many people arrive
 * 
 * Common use cases:
 * - Scroll tracking (update position max once per second)
 * - Window resize (recalculate layout max once per 500ms)
 * - Mouse movement (track position max 10 times per second)
 * - API rate limiting (send max 1 request per 3 seconds)
 * 
 * @param value - The value you want to throttle
 * @param interval - Minimum time (in milliseconds) between updates
 * @returns The throttled value (updates at most once per interval)
 */
export function useThrottle<T>(value: T, interval: number = 1000): T {
  // State to store the throttled value
  const [throttledValue, setThrottledValue] = useState<T>(value);
  
  // Ref to track when we last updated (refs don't cause re-renders)
  const lastUpdated = useRef<number>(Date.now());

  useEffect(() => {
    const now = Date.now();
    
    // Calculate how much time has passed since last function execution
    const timeSinceLastUpdate = now - lastUpdated.current;

    // If enough time has passed, update immediately
    if (timeSinceLastUpdate >= interval) {
      setThrottledValue(value); 
      lastUpdated.current = now;
    } else {
      // Not enough time passed yet, schedule update for later
      // Calculate remaining time needed
      const remainingTime = interval - timeSinceLastUpdate;
      
      const timer = setTimeout(() => {
        setThrottledValue(value);
        lastUpdated.current = Date.now();
      }, remainingTime);

      // Cleanup: cancel timer if value changes or component unmounts
      return () => clearTimeout(timer);
    }
  }, [value, interval]); // Re-run when value or interval changes

  // Return the throttled value
  return throttledValue;
}

/**
 * Example timeline with interval=1000ms:
 * 
 * Time:      0ms    100ms   500ms   1000ms  1100ms  2000ms  2100ms
 * Scroll:    🖱️     🖱️      🖱️      🖱️      🖱️      🖱️      🖱️
 * Update:    ✅     ❌      ❌      ✅      ❌      ✅      ❌
 *            run    skip    skip    run     skip    run     skip
 *            (1st)  (soon)  (soon)  (1s+)   (soon)  (1s+)   (soon)
 * 
 * Even though scroll fired 7 times, throttled value only updated 3 times
 * Maximum of 1 update per second, no matter how many times scroll fires
 */