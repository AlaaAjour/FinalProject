const STORAGE_KEY = "gaza-hands-worker-profile";

export const EMPTY_PROFILE = {
  fullName: "",
  jobTitle: "",
  location: "",
  experience: "",
  bio: "",
  profileImage: null,
  projects: [
    {
      image: null,
      description: "",
    },
    {
      image: null,
      description: "",
    },
    {
      image: null,
      description: "",
    },
  ],
  isComplete: false,
};

export const getWorkerProfile = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return EMPTY_PROFILE;
    }

    return {
      ...EMPTY_PROFILE,
      ...JSON.parse(saved),
    };
  } catch {
    return EMPTY_PROFILE;
  }
};

export const saveWorkerProfile = (profile) => {
  const payload = {
    ...profile,
    isComplete: true,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

  return payload;
};

export const isProfileComplete = (profile) =>
  Boolean(profile?.isComplete) &&
  profile.fullName.trim() !== "" &&
  profile.jobTitle.trim() !== "" &&
  profile.location.trim() !== "" &&
  profile.experience.trim() !== "" &&
  profile.bio.trim() !== "" &&
  Boolean(profile.profileImage);