// src/pages/Profile.jsx
import myPic from "../assets/mypic.jpg";

export default function Profile() {
  const user = {
    fullName: "Samprity Haque",
    email: "httprity@gmail.com",
    joined: "2024-01-10",
    picture: myPic,
    bio: "Someone who loves blending logic and creativity."
  };

  const joinDate = new Date(user.joined).toLocaleDateString();

  return (
    <section className="page">
      <h1>Profile</h1>

      <div className="card profile-card">
        <img src={user.picture} alt="profile" className="profile-photo" />
        <div className="profile-info">
          <div><strong>Full name:</strong> {user.fullName}</div>
          <div><strong>Email:</strong> {user.email}</div>
          <div><strong>Date joined:</strong> {joinDate}</div>
          <p className="mt-3">{user.bio}</p>
        </div>
      </div>
    </section>
  );
}
