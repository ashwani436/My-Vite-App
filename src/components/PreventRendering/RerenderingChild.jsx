import React from 'react'

function RerenderingChild({ props }) {

  console.log("Child Component Re-rendering");

  return (
    <div>RerenderingChild {props}</div>
  )
}

export default React.memo(RerenderingChild);