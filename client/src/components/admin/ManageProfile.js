import React, { useEffect, useState } from "react";

import { getMyProfile, updateProfile } from "../../services/api";

function ManageProfile() {
  const [profile, setProfile] = useState({
    fullName: "",
    title: "",
    bio: "",
    email: "",
    phone: "",
    location: "",
    github: "",
    linkedin: "",
    cvLink: "",
  });

  const [image, setImage] = useState(null);

  /* FETCH */

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await getMyProfile(token);

      setProfile(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  /* UPDATE */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      Object.keys(profile).forEach((key) => {
        formData.append(key, profile[key]);
      });

      if (image) {
        formData.append("profileImage", image);
      }

      await updateProfile(formData, token);

      alert("Profil mis à jour avec succès !");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="manage-profile-section">
      <div className="manage-profile-header">
        <p className="manage-profile-subtitle">ADMIN PANEL</p>

        <h2 className="manage-profile-title">Manage Profile</h2>
      </div>

      <form className="manage-profile-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={profile.fullName}
          onChange={(e) =>
            setProfile({
              ...profile,
              fullName: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Job Title"
          value={profile.title}
          onChange={(e) =>
            setProfile({
              ...profile,
              title: e.target.value,
            })
          }
        />

        <textarea
          placeholder="Bio"
          value={profile.bio}
          onChange={(e) =>
            setProfile({
              ...profile,
              bio: e.target.value,
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={profile.email}
          onChange={(e) =>
            setProfile({
              ...profile,
              email: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Phone"
          value={profile.phone}
          onChange={(e) =>
            setProfile({
              ...profile,
              phone: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Location"
          value={profile.location}
          onChange={(e) =>
            setProfile({
              ...profile,
              location: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="GitHub Link"
          value={profile.github}
          onChange={(e) =>
            setProfile({
              ...profile,
              github: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="LinkedIn Link"
          value={profile.linkedin}
          onChange={(e) =>
            setProfile({
              ...profile,
              linkedin: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="CV Link"
          value={profile.cvLink}
          onChange={(e) =>
            setProfile({
              ...profile,
              cvLink: e.target.value,
            })
          }
        />

        <input type="file" onChange={(e) => setImage(e.target.files[0])} />

        <button type="submit">Update Profile</button>
      </form>
    </section>
  );
}

export default ManageProfile;
