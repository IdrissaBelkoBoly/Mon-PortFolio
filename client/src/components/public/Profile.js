import React, { useEffect, useState } from "react";
import API from "../../api/axios";

function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/profile/admin");

      setProfile(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!profile) {
    return <p>Loading...</p>;
  }

  return (
    <section id="profile" className="profile-section">
      <div className="profile-container">
        {/* IMAGE */}

        <div className="profile-image">
          <img src={profile.profileImage} alt={profile.fullName} />
        </div>

        {/* CONTENT */}

        <div className="profile-content">
          <h1>{profile.fullName}</h1>

          <h2>{profile.title}</h2>

          <p>{profile.bio}</p>

          <div className="profile-info">
            <p>
              <strong>Email :</strong> {profile.email}
            </p>

            <p>
              <strong>Téléphone :</strong> {profile.phone}
            </p>

            <p>
              <strong>Localisation :</strong> {profile.location}
            </p>
          </div>

          <div className="profile-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
