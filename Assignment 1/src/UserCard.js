import React from 'react';

function UserCard({ user }) {
  const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${encodeURIComponent(user.username)}&mood=happy`;
  const textStyle = { fontSize: '1.05rem', lineHeight: 1.2, marginBottom: '0.35rem' };

  return (
    <div className="card mb-4 shadow">
      <div className="row no-gutters align-items-center">
        <div className="col-auto p-3">
          <img src={avatarUrl} alt={`${user.name} avatar`} style={{ width: 200, height: 200, backgroundColor: '#e9ecef' }} />
        </div>
        <div className="col">
          <div className="card-body">
            <h3 className="card-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{user.name}</h3>
            <p className="card-text" style={textStyle}><strong>Email:</strong> {user.email}</p>
            <p className="card-text" style={textStyle}><strong>Phone:</strong> {user.phone}</p>
            <p className="card-text" style={textStyle}><strong>Company:</strong> {user.company.name}</p>
            <p className="card-text" style={textStyle}><strong>Website:</strong> {user.website}</p>
            <p className="card-text mb-0" style={{ ...textStyle, marginBottom: 0 }}><strong>Address:</strong> {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserCard;


