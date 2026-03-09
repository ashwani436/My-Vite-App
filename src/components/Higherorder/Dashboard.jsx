import React from 'react';
import { UserContext } from '../ContextApi/UserProvider';
import { useContext } from 'react';
import DebounceAndThrottling from '../Debounce and throlling/debounceAndThrotlling';
import PreventRerendring from '../PreventRendering/PreventRerendring';

function Dashboard() {

  const { username: user, setUsername } = useContext(UserContext);

  return (
    <>
  <div data-testid="dashboard-page">
  <h1 data-testid="dashboard-heading">Welcome to your Dashboard {`${user}`}</h1>
  <button onClick={() => setUsername("Ashwani Kumar")}>Change Username to Ashwani Kumar</button>
  <button data-testid="change-name-ashwani" onClick={() => setUsername("ashwani")}>Change user name to ashwani</button>
  </div>
  <PreventRerendring />
  <DebounceAndThrottling />

  </>
  )


}

export default Dashboard;
