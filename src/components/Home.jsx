import React from 'react';
import { UserContext } from './ContextApi/UserProvider';

const Home = () => {
    
const {username} = React.useContext(UserContext);
    
return (
  <div style={{ padding: 20 }}>
    <h1>Home Page</h1>
    <p>Welcome, {username}!</p>
  </div>
);
}

export default Home;