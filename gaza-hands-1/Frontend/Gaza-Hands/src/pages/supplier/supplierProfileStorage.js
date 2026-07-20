const STORAGE_KEY = "gaza-hands-supplier-profile";

export const EMPTY_PROFILE = {
  companyName: "",
  location: "",
  workingHours: "",
  supplyType: "",
  commercialRegistry: "",
  bio: "",
  profileImage: null,
  isComplete: false,
};

export const getSupplierProfile = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return EMPTY_PROFILE;
    return { ...EMPTY_PROFILE, ...JSON.parse(saved) };
  } catch {
    return EMPTY_PROFILE;
  }
};

export const saveSupplierProfile = (profile) => {
  const payload = {
    ...profile,
    isComplete: true,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  return payload;
};

export const isProfileComplete = (profile) =>
  Boolean(profile?.isComplete) &&
  profile.companyName.trim() !== "" &&
  profile.location.trim() !== "" &&
  profile.workingHours.trim() !== "" &&
  profile.supplyType.trim() !== "" &&
  profile.commercialRegistry.trim() !== "" &&
  profile.bio.trim() !== "" &&
  Boolean(profile.profileImage);
