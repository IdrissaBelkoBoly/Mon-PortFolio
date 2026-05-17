import React, { useEffect, useState } from "react";
import API from "../services/api";

function About() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/profile/admin");

        console.log(res.data);

        setProfile(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="about-left">
        <p className="about-subtitle">FULL-STACK DEVELOPER</p>

        <h1 className="about-title">I BUILD SCALABLE APPLICATIONS.</h1>

        <p className="about-description">
          {profile?.bio ||
            "Professional developer specialized in building modern scalable applications."}
        </p>

        <button className="about-btn">HIRE ME</button>
      </div>

      <div className="about-right">
        <div className="image-container">
          <img
            src={
              profile?.profileImage ||
              "https://i.pinimg.com/736x/62/6b/84/626b8416227deab7640b55d4f6d9d6d5.jpg"
            }
            alt="profile"
            className="profile-image"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
