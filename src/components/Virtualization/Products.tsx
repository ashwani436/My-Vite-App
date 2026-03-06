// VirtualList.tsx
import React, { useState, useEffect } from 'react';
import type { ReactElement } from 'react';
import { List, RowComponentProps } from 'react-window';
// import 'react-window/styles.css';
import '../Virtualization/Products.css' // Optional: for additional styling

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: { name: string };
}

type RowProps = { data: User[] };


function Row({ index, style, data }: RowComponentProps<RowProps>): ReactElement | null {
  const user = data[index];
  if (!user) return null;
  return (
    <div
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        padding: '15px 20px',
        borderBottom: '1px solid #eee',
        backgroundColor: index % 2 === 0 ? '#fff' : '#f9f9f9'
      }}
    >
      <strong style={{ marginRight: '15px' }}>#{user.id}</strong>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 'bold' }}>{user.name}</div>
        <div style={{ fontSize: '12px', color: '#666' }}>{user.email}</div>
        <div style={{ fontSize: '11px', color: '#999' }}>{user.phone}</div>
      </div>
      <div style={{ color: '#1976d2', fontSize: '12px' }}>
        {user.company.name}
      </div>
    </div>
  );
}

const VirtualList: React.FC = () => {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // Fetch real data from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // JSONPlaceholder returns 10 users, let's duplicate to make it larger
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users: User[] = await response.json();
        
        // Duplicate to create 10,000 rows (10 users × 1000)
        const largeDataset = Array.from({ length: 1000 }, (_, i) => 
          users.map(user => ({
            ...user,
            id: user.id + (i * 10)
          }))
        ).flat();
        
        setData(largeDataset);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch data');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Loading users from API...</h2>
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            style={{
              height: '70px',
              background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
              backgroundSize: '200% 100%',
              margin: '10px 0',
              borderRadius: '8px',
              animation: 'shimmer 1.5s infinite'
            }}
          />
        ))}
        <style>{`
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return <div style={{ padding: '20px', color: 'red' }}>{error}</div>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Real API - Virtual Scrolling</h1>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        Total Users: <strong>{data.length.toLocaleString()}</strong> | 
        Source: <strong>JSONPlaceholder API</strong>
      </p>

      {/* {data.length > 0 ? (
       <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        <li>  </li>
        {data.map(user => (
          <li
            key={user.id} 
            style={{
              display: 'flex',    
              alignItems: 'center', 
              padding: '15px 20px',
              borderBottom: '1px solid #eee',
              backgroundColor: user.id % 2 === 0 ? '#fff' : '#f9f9f9'
            }} 
          >
            <strong style={{ marginRight: '15px' }}>#{user.id}</strong>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold' }}>{user.name}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>{user.email}</div>
              <div style={{ fontSize: '11px', color: '#999' }}>{user.phone}</div>
            </div>
            <div style={{ color: '#1976d2', fontSize: '12px' }}>
              {user.company.name}
            </div>
          </li>
        ))}
      </ul>
      ) : (<p>No users found.</p>
      )} */}
      
      <List
        rowCount={data.length}
        rowHeight={70}
        rowComponent={Row}
        rowProps={{ data }}
        style={{ height: 600, width: '100%', border: '1px solid #ddd' }}
      />
    </div>
  );
};

export default VirtualList;