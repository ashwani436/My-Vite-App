
//  *****************************   Consume Context in Any Child Component  ********************************

// Profile.js
import React, { useContext } from 'react';
import { UserContext } from '../ContextApi/UserProvider';

const UserProfile = () => {
  // Step 5: Use useContext to access context data
  const { username, setUsername } = useContext(UserContext);

  return (
    <div>
      <h2>Hello, {username}!</h2>
      <button onClick={() => setUsername("John")}>Change Name to John</button>
    </div>
  );
};

export default UserProfile;