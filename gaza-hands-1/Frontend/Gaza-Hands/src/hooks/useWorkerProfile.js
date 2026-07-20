import { useCallback, useEffect, useState } from "react";
import {
  getWorkerProfile,
  isProfileComplete,
} from "../pages/worker/WorkerProfileStorage";

export const WORKER_PROFILE_UPDATED = "worker-profile-updated";

export const notifyWorkerProfileUpdated = () => {
  window.dispatchEvent(new Event(WORKER_PROFILE_UPDATED));
};

export const useWorkerProfile = () => {
  const readProfile = useCallback(() => getWorkerProfile(), []);
  const [profile, setProfile] = useState(readProfile);

  useEffect(() => {
    const refresh = () => setProfile(readProfile());

    window.addEventListener(WORKER_PROFILE_UPDATED, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(WORKER_PROFILE_UPDATED, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [readProfile]);

  return {
    profile,
    isComplete: isProfileComplete(profile),
  };
};