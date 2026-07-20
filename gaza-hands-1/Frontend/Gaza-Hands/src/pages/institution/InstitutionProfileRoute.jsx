import { useInstitutionProfile } from "../../hooks/useInstitutionProfile";
import InstitutionProfile from "./InstitutionProfile";
import InstitutionPublicProfile from "./InstitutionPublicProfile";

const InstitutionProfileRoute = () => {
  const { isComplete } = useInstitutionProfile();

  if (isComplete) {
    return <InstitutionPublicProfile />;
  }

  return <InstitutionProfile mode="setup" />;
};

export default InstitutionProfileRoute;
