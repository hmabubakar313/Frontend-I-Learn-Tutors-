import { useNavigate } from "react-router-dom";
import WaitingListHero from "./components/WaitingListHero";

export default function WaitingList() {
  const navigate = useNavigate();

  const handleJoinClick = (email) => {
    navigate("/waiting-list/register", { state: { email } });
  };

  return (
    <div>
      <WaitingListHero onJoinClick={handleJoinClick} />
    </div>
  );
}
