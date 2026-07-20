const STORAGE_KEY = "gaza-hands-institution-profile";

export const EMPTY_PROFILE = {
  organizationName: "",
  reliefSectorType: "",
  website: "",
  location: "",
  foundationYear: "",
  licenseNumber: "",
  profileImage: null,
  isComplete: false,
};

export const getInstitutionProfile = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return EMPTY_PROFILE;
    return { ...EMPTY_PROFILE, ...JSON.parse(saved) };
  } catch {
    return EMPTY_PROFILE;
  }
};

export const saveInstitutionProfile = (profile) => {
  const payload = {
    ...profile,
    isComplete: true,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  return payload;
};

export const clearInstitutionProfile = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const isProfileComplete = (profile) =>
  Boolean(profile?.isComplete) &&
  profile.organizationName.trim() !== "" &&
  profile.reliefSectorType.trim() !== "" &&
  profile.website.trim() !== "" &&
  profile.location.trim() !== "" &&
  profile.foundationYear.trim() !== "" &&
  profile.licenseNumber.trim() !== "" &&
  Boolean(profile.profileImage);
