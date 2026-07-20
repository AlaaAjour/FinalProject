import { useRef, useState, useEffect } from "react";
import { replace, useNavigate } from "react-router-dom";
import { User, Plus } from "lucide-react";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import ProfileImageModal from "./ProfileImageModal";
import {
  EMPTY_PROFILE,
  getWorkerProfile,
  saveWorkerProfile,
} from "./WorkerProfileStorage";
import { notifyWorkerProfileUpdated } from "../../hooks/useWorkerProfile";
import "./worker-profile.css";

const PROFILE_FIELDS = [
  { name: "fullName", label: "الاسم:", column: "right", type: "input" },
  { name: "jobTitle", label: "المهنة:", column: "right", type: "input" },

  { name: "location", label: "الموقع:", column: "left", type: "input" },
  { name: "experience", label: "الخبرة:", column: "left", type: "input" },
  { name: "bio", label: "نبذة تعريفية:", column: "left", type: "textarea" },
];

const REQUIRED_FIELDS = [
  "fullName",
  "jobTitle",
  "location",
  "experience",
  "bio",
];

const ProfileField = ({ label, name, type, value, onChange }) => {
  const hasValue = value.trim() !== "";

  const focusInput = (e) => {
    e.currentTarget.querySelector(".profile-input")?.focus();
  };

  return (
    <div
      className={`profile-input-group${
        type === "textarea" ? " profile-input-group--textarea" : ""
      }${hasValue ? " profile-input-group--filled" : ""}`}
      onClick={focusInput}
    >
      <span className="profile-inline-label">{label}</span>

      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          className="profile-input"
          value={value}
          onChange={onChange}
          rows={4}
        />
      ) : (
        <input
          id={name}
          name={name}
          type="text"
          className="profile-input"
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
};

const WorkerProfile = ({ mode = "edit" }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: EMPTY_PROFILE.fullName,
    jobTitle: EMPTY_PROFILE.jobTitle,
    location: EMPTY_PROFILE.location,
    experience: EMPTY_PROFILE.experience,
    bio: EMPTY_PROFILE.bio,
  });

  const [profileImage, setProfileImage] = useState(null);
  const [projects, setProjects] = useState(
  EMPTY_PROFILE.projects.map((project) => ({ ...project }))
);

const projectInputRefs = useRef([]);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [openProjectMenu , setOpenProjectMenu] = useState(null);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  useEffect(() => {
    if (mode === "setup") return;

    const saved = getWorkerProfile();

    setFormData({
      fullName: saved.fullName,
      jobTitle: saved.jobTitle,
      location: saved.location,
      experience: saved.experience,
      bio: saved.bio,
    });

    if (saved.profileImage) {
      setProfileImage(saved.profileImage);
    }
    setProjects(
  saved.projects?.length === 3
    ? saved.projects
    : EMPTY_PROFILE.projects.map((project) => ({ ...project }))
);
  }, [mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);
    setIsPhotoModalOpen(false);
  };

  const handleProjectImageChange = (e, index) => {
  const file = e.target.files?.[0];

  if (!file) return;
const imageUrl = URL.createObjectURL(file);

  setProjects((prev) =>
    prev.map((project, projectIndex) =>
      projectIndex === index
        ? { ...project, image: imageUrl }
        : project
    )
  );

  setOpenProjectMenu(null);
  e.target.value = "";
};

const handleProjectDescriptionChange = (e, index) => {
  const { value } = e.target;

  setProjects((prev) =>
    prev.map((project, projectIndex) =>
      projectIndex === index
        ? { ...project, description: value }
        : project
    )
  );
};

const removeProjectImage = (index) => {
  setProjects((prev) =>
    prev.map((project, projectIndex) =>
      projectIndex === index
        ? { ...project, image: null }
        : project
    )
  );
  setOpenProjectMenu(null);
};

  const handleSubmit = (e) => {
    e.preventDefault();

    saveWorkerProfile({
      ...formData,
      profileImage,
      projects,
    });

    notifyWorkerProfileUpdated();

    navigate("/worker/profile" ,{replace: true});
  };

  const openFilePicker = () => fileInputRef.current?.click();
  const openCamera = () => cameraInputRef.current?.click();

  const handleRemoveImage = () => {
    setProfileImage(null);
    setIsPhotoModalOpen(false);
  };

  const areProjectsValid = projects.every(
  (project) =>
    Boolean(project.image) &&
    project.description.trim() !== ""
);

const isFormValid =
  REQUIRED_FIELDS.every(
    (field) => formData[field].trim() !== ""
  ) &&
  Boolean(profileImage) &&
  areProjectsValid;

  const fieldsFilled = REQUIRED_FIELDS.every(
    (field) => formData[field].trim() !== ""
  );

  const needsProfileImage = fieldsFilled && !profileImage;

  const rightFields = PROFILE_FIELDS.filter(
    (field) => field.column === "right"
  );

  const leftFields = PROFILE_FIELDS.filter(
    (field) => field.column === "left"
  );

  return (
    <div className="worker-profile-page">
      <Header />

      <main className="worker-profile-main">
        <div className="worker-profile-container">
          <h1 className="worker-profile-title">
            الملف الشخصي-عامل
          </h1>

          <div
            className={`profile-avatar-wrapper${
              needsProfileImage
                ? " profile-avatar-wrapper--needs-image"
                : ""
            }${
              profileImage
                ? " profile-avatar-wrapper--has-image"
                : ""
            }`}
          >
            <div className="profile-avatar">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="صورة العامل"
                />
              ) : (
                <User
                  size={72}
                  strokeWidth={1.5}
                  className="default-avatar-icon"
                />
              )}
            </div>

            <button
              type="button"
              className="profile-avatar-upload"
              onClick={() => setIsPhotoModalOpen(true)}
              aria-label="تغيير صورة الملف الشخصي"
            >
              <Plus size={14} strokeWidth={2} />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="d-none"
              onChange={handleImageChange}
            />

            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="user"
              className="d-none"
              onChange={handleImageChange}
            />
          </div>

          {needsProfileImage && (
            <p className="profile-image-hint">
              يرجى رفع صورة العامل لتفعيل زر الحفظ
            </p>
          )}

          <ProfileImageModal
            isOpen={isPhotoModalOpen}
            onClose={() => setIsPhotoModalOpen(false)}
            onChooseFile={openFilePicker}
            onOpenCamera={openCamera}
            onRemoveImage={handleRemoveImage}
          />

          <form
            className="worker-profile-form"
            onSubmit={handleSubmit}
          >
            <div className="row g-4 worker-profile-content">
  {/* العمود الأيمن */}
  <div className="col-md-6 worker-profile-right-column">
    {rightFields.map((field) => (
      <ProfileField
        key={field.name}
        {...field}
        value={formData[field.name]}
        onChange={handleChange}
      />
    ))}

    <section className="worker-projects-section">
      <h2 className="worker-projects-title">
        الأعمال السابقة
      </h2>

      <div className="worker-projects-grid">
        {projects.map((project, index) => (
          <div
            key={index}
            className="worker-project-card"
          >
            <button
              type="button"
              className={`worker-project-upload${
                project.image
                  ? " worker-project-upload--has-image"
                  : ""
              }`}
              onClick={() =>
                setOpenProjectMenu(
                  openProjectMenu === index ? null : index
                )
              }
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`العمل السابق ${index + 1}`}
                  className="worker-project-preview"
                />
              ) : (
                <Plus
                  size={24}
                  strokeWidth={1.8}
                  className="worker-project-plus"
                />
              )}
            </button>

            <input
              ref={(element) => {
                projectInputRefs.current[index] = element;
              }}
              type="file"
              accept="image/*"
              className="d-none"
              onChange={(e) =>
                handleProjectImageChange(e, index)
              }
            />
            {openProjectMenu === index && (
  <div className="worker-project-menu-overlay"
  onClick={() => setOpenProjectMenu(null)}
  >
    <div 
    className="worker-project-menu"
    onClick={(e) => e.stopPropagation()}
    >
    <div className="worker-project-menu-card">
      <p className="worker-project-menu-title">
        إضافة عمل جديد
      </p>

      <button
        type="button"
        className="worker-project-menu-option"
        onClick={() =>
          projectInputRefs.current[index]?.click()
        }
      >
        <span>اختيار صورة جديدة من الملف</span>
        <span className="worker-project-menu-icon">📁</span>
      </button>

      <button
        type="button"
        className="worker-project-menu-option"
        onClick={() => removeProjectImage(index)}
        disabled={!project.image}
      >
        <span>إزالة الصورة الحالية</span>
        <span className="worker-project-menu-icon">🗑️</span>
      </button>
    </div>

    <button
      type="button"
      className="worker-project-menu-cancel"
      onClick={() => setOpenProjectMenu(null)}
    >
      إلغاء
    </button>
  </div>
  </div>
)}

            <textarea
              className="worker-project-description"
              placeholder="وصف:"
              value={project.description}
              onChange={(e) =>
                handleProjectDescriptionChange(e, index)
              }
              rows={2}
            />
          </div>
        ))}
      </div>
    </section>
  </div>

  {/* العمود الأيسر */}
  <div className="col-md-6 worker-profile-left-column">
    {leftFields.map((field) => (
      <ProfileField
        key={field.name}
        {...field}
        value={formData[field.name]}
        onChange={handleChange}
      />
    ))}

    <button
      type="submit"
      className="profile-save-btn"
      disabled={!isFormValid}
    >
      حفظ التعديلات
    </button>
  </div>
</div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default WorkerProfile;