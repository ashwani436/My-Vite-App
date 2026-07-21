import { useEffect, useRef, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);  // To store the interval ID so we can clear it later because it(useRef) persists across renders without causing re-renders.

  useEffect(() => {
    intervalRef.current = setInterval(() => { // normal variable will not work here because it will be reset on every render, 
                                             // but useRef will persist the value across renders. 
                                             // like  let  intervalId = setInterval(() => { // this will not work because intervalId
                                             //  will be reset on every render, so we will not be able to clear the correct interval.
      setCount((prev) => {
        if (prev >= 15) {
          clearInterval(intervalRef.current); // Clear the interval when count reaches 15 to stop it from incrementing further.
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current); // Clear the interval when the component unmounts to prevent memory leaks and unintended behavior.
  }, []);

  return <h1>{count}</h1>;
}