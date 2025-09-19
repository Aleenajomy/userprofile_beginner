import React, { useEffect, useState } from 'react';
import Card from './component/Card';
import Spinner from './component/Spinner';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="page">
      <h1>User Profiles</h1>
      <div className="users-grid">
        {users.map(user => (
          <Card key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;
