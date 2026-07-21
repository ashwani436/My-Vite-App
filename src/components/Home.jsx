import React from 'react';
import { UserContext } from './ContextApi/UserProvider';
import ChessBoard from './Interviews/Chess';
import FileExplorer from './Interviews/RecursiveFileExplorer/FileNode';
import Users from './Interviews/UserTable';
import AutoCounter from './Interviews/AutoCounter';

const Home = () => {
    
const {username} = React.useContext(UserContext);
    
return (
  <div style={{ padding: 20 }}>
    <h1>Home Page</h1>
    <p>Welcome, {username}!</p>
    {/* <ChessBoard /> */}
    <Users/>
    <AutoCounter/>
  </div>
);
}

export default Home;