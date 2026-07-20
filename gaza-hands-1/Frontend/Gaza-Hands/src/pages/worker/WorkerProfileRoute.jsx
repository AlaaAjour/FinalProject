import { useWorkerProfile } from "../../hooks/useWorkerProfile";
import WorkerProfile from "./WorkerProfile";
import WorkerPublicProfile from "./WorkerPublicProfile";

const WorkerProfileRoute = () => {
  const { isComplete } = useWorkerProfile();

  if (isComplete) {
    return <WorkerPublicProfile />;
  }

  return <WorkerProfile mode="setup" />;
};

export default WorkerProfileRoute;