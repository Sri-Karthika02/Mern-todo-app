import { useAuth } from '../context/AuthContext.jsx';

function Profile() {
  const { user } = useAuth();

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="page profile-page">
      <header className="page-header">
        <h1>Profile</h1>
        <p>Your account information</p>
      </header>

      <section className="card profile-card">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <div className="profile-details">
          <div className="profile-field">
            <span className="field-label">Name</span>
            <span className="field-value">{user?.name}</span>
          </div>
          <div className="profile-field">
            <span className="field-label">Email</span>
            <span className="field-value">{user?.email}</span>
          </div>
          <div className="profile-field">
            <span className="field-label">Member Since</span>
            <span className="field-value">{formatDate(user?.createdAt)}</span>
          </div>
          <div className="profile-field">
            <span className="field-label">User ID</span>
            <span className="field-value field-id">{user?.id}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;
