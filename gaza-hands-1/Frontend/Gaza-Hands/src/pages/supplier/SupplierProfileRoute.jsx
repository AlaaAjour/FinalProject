import { useSupplierProfile } from "../../hooks/useSupplierProfile";
import SupplierProfile from "./SupplierProfile";
import SupplierPublicProfile from "./SupplierPublicProfile";

const SupplierProfileRoute = () => {
  const { isComplete } = useSupplierProfile();

  if (isComplete) {
    return <SupplierPublicProfile />;
  }

  return <SupplierProfile mode="setup" />;
};

export default SupplierProfileRoute;
