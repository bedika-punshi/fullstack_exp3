import profileImg from "../assets/profile.jpg";

function Profile() {
  return (
    <div className="page">
      <h1>Profile</h1>

      <div className="profile-card">
        <img src={profileImg} alt="Profile" className="profile-img" />
        <h2>Bedika Punshi</h2>
      </div>
    </div>
  );
}

export default Profile;
