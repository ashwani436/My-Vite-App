// VirtualList.tsx
import React, { useMemo } from 'react';
import type { ReactElement } from 'react';
import { List, RowComponentProps } from 'react-window';
import '../Virtualization/Products.css';
import EventListenerDemo from '../Debounce and throlling/EventListenerDemo';
import { useFetch } from '../Debounce and throlling/custom-hooks/useFetch';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: { name: string };
}

type RowProps = { data: User[] };

// Row component extracted and memoized
const Row = React.memo(({ index, style, data }: RowComponentProps<RowProps>): ReactElement | null => {
  const user = data[index];
  if (!user) return null;

  return (
    <div
      data-testid="product-item"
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
});

Row.displayName = 'UserRow';

// Loading skeleton component
const LoadingSkeleton: React.FC = () => (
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

const VirtualList: React.FC = () => {

  const API_URL = 'https://jsonplaceholder.typicode.com/users';

  // Fetch users from API (custom hook)
  const { data: users, loading, error } = useFetch(API_URL);

  // Expand dataset to 10,000 rows (memoized to prevent recalculation)
  const expandedData = useMemo(() => {
    if (!users || !Array.isArray(users)) return [];
    
    return Array.from({ length: 1000 }, (_, i) => 
      (users as User[]).map((user: User) => ({
        ...user,
        id: user.id + (i * 10)
      }))
    ).flat();
  }, [users]);

  if (loading) return <LoadingSkeleton />;
  
  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        Error: {error}
      </div>
    );
  }

  if (!expandedData.length) {
    return <div style={{ padding: '20px' }}>No users found.</div>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Real API - Virtual Scrolling</h1>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        Total Users: <strong>{expandedData.length.toLocaleString()}</strong> | 
        Source: <strong>JSONPlaceholder API</strong>
      </p>

      <div data-testid="product-list">
        <List
          rowCount={expandedData.length}
          rowHeight={70}
          rowComponent={Row as never}
          rowProps={{ data: expandedData }}
          style={{ 
            height: 600, 
            width: '100%', 
            border: '1px solid #ddd',
            borderRadius: '8px' 
          }}
        />
        {/* <EventListenerDemo /> */}
      </div>
    </div>
  );
};

export default VirtualList;