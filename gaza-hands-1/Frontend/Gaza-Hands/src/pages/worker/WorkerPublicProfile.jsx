import { Link, Navigate } from "react-router-dom";
import {
  Star,
  MapPin,
  BriefcaseBusiness,
  Zap,
} from "lucide-react";

import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";

import {
  getWorkerProfile,
  isProfileComplete,
} from "./WorkerProfileStorage";

import "./worker-public-profile.css";

const WorkerPublicProfile = () => {
  const profile = getWorkerProfile();

  if (!isProfileComplete(profile)) {
    return <Navigate to="/worker/profile" replace />;
  }

  return (
    <div className="worker-public-profile-page">
      <Header />

      <main className="worker-public-profile-main">
        <section className="worker-public-hero">
          <img
            src={profile.profileImage}
            alt={profile.fullName}
            className="worker-public-avatar"
          />

          <h1 className="worker-public-name">م. {profile.fullName}</h1>

          <p>{profile.jobTitle}</p>

          <div className="worker-public-rating">
            ★★★★★
          </div>

          <div className="worker-public-info">
            <span>الخبرة: {profile.experience}</span>
            <span>الموقع: {profile.location}</span>
            <span>السرعة: استجابة سريعة</span>
          </div>

          <button type="button" className="worker-public-contact-btn">
            تواصل الآن
          </button>
        </section>

        <section className="worker-public-projects">
          <h2>نماذج من مشاريعي السابقة</h2>

          <div className="worker-public-projects-grid">
            {profile.projects.map((project, index) => (
              <article
                key={index}
                className="worker-public-project-card"
              >
                <img
                  src={project.image}
                  alt={`المشروع ${index + 1}`}
                />

                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default WorkerPublicProfile;