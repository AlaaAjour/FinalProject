import { useCallback, useEffect, useState } from "react";
import {
  getSupplierProfile,
  isProfileComplete,
} from "../pages/supplier/supplierProfileStorage";

export const SUPPLIER_PROFILE_UPDATED = "supplier-profile-updated";

export const notifySupplierProfileUpdated = () => {
  window.dispatchEvent(new Event(SUPPLIER_PROFILE_UPDATED));
};

export const useSupplierProfile = () => {
  const readProfile = useCallback(() => getSupplierProfile(), []);
  const [profile, setProfile] = useState(readProfile);

  useEffect(() => {
    const refresh = () => setProfile(readProfile());

    window.addEventListener(SUPPLIER_PROFILE_UPDATED, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(SUPPLIER_PROFILE_UPDATED, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [readProfile]);

  return {
    profile,
    isComplete: isProfileComplete(profile),
  };
};
