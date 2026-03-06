// ============================================
// hooks/useDebounce.ts
// ============================================
import { useEffect, useState } from 'react';

/**
 * 🔁 useDebounce Hook
 * 
 * Purpose: Delays updating a value until the user stops changing it
 * 
 * How it works:
 * 1. User types "H" → starts 500ms timer
 * 2. User types "E" → cancels previous timer, starts new 500ms timer
 * 3. User types "L" → cancels previous timer, starts new 500ms timer
 * 4. User stops typing → timer completes → value updates!
 * 
 * Real-world analogy: 
 * Like an elevator that waits a few seconds for more people before closing doors
 * 
 * Common use cases:
 * - Search autocomplete (wait for user to finish typing)
 * - Form validation (validate after user stops typing)
 * - Auto-save (save after user stops editing)
 * - API calls (reduce number of requests)
 * 
 * @param value - The value you want to debounce
 * @param delay - How long to wait (in milliseconds) after value stops changing
 * @returns The debounced value (only updates after delay)
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  // State to store the debounced value
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Start a timer when the value changes
    const timer = setTimeout(() => {
      // After 'delay' milliseconds, update the debounced value
      setDebouncedValue(value);
    }, delay);

    // Cleanup function: runs when value changes again OR component unmounts
    // This cancels the previous timer if value changed before delay completed
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]); // Re-run effect when value or delay changes

  // Return the debounced value (not the original value)
  return debouncedValue;
}

/**
 * Example timeline with delay=500ms:
 * 
 * Time:  0ms    100ms   200ms   300ms   400ms   500ms   1000ms
 * Input: "H"    "E"     "L"     "L"     "O"     [wait]  [wait]
 * Timer: ⏰     ⏰❌    ⏰❌    ⏰❌    ⏰      ⏰      ✅
 *        start  cancel  cancel  cancel  restart wait    EXECUTE!
 * 
 * Debounced value only updates at 1000ms with "HELLO"
 * Original value updated 5 times, debounced value updated ONCE
 */