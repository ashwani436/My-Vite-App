import React, { useState } from 'react'
import RerenderingChild from './RerenderingChild';

function PreventRerendring() {
  const [count, setCount] = useState(0);

  const name = "Ashwani Kumar";
  
  return (
    <div>
      <p>{count}</p>
      <button onClick={()=>setCount(count+1)}>Increment</button>

      {/* Child Component Re-render only  when props change here name is not changing so Child will not re-render
       but if we pass count as props then it will re-render as count is changing on every click */}

      <RerenderingChild props={name} />
    </div>
  )
}

export default PreventRerendring;



