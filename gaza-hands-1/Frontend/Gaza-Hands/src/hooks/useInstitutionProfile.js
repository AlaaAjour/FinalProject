import { useCallback, useEffect, useState } from "react";
import {
  getInstitutionProfile,
  isProfileComplete,
} from "../pages/institution/institutionProfileStorage";

export const INSTITUTION_PROFILE_UPDATED = "institution-profile-updated";

export const notifyInstitutionProfileUpdated = () => {
  window.dispatchEvent(new Event(INSTITUTION_PROFILE_UPDATED));
};

export const useInstitutionProfile = () => {
  const readProfile = useCallback(() => getInstitutionProfile(), []);
  const [profile, setProfile] = useState(readProfile);

  useEffect(() => {
    const refresh = () => setProfile(readProfile());

    window.addEventListener(INSTITUTION_PROFILE_UPDATED, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(INSTITUTION_PROFILE_UPDATED, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [readProfile]);

  return {
    profile,
    isComplete: isProfileComplete(profile),
  };
};
