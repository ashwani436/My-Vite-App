import React from 'react';
import { UserContext } from '../ContextApi/UserProvider';
import { useContext } from 'react';
import DebounceAndThrottling from '../Debounce and throlling/debounceAndThrotlling';
import PreventRerendring from '../PreventRendering/PreventRerendring';

function Dashboard() {

  const { username: user, setUsername } = useContext(UserContext);

  return (
    <>
  <h1>Welcome to your Dashboard {`${user}`}</h1>
  <button onClick={() => setUsername("Ashwani Kumar")}>Change Username to Ashwani Kumar</button>
  <PreventRerendring />
  <DebounceAndThrottling />

  </>
  )


}

export default Dashboard;
