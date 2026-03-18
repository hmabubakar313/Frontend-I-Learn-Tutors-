import { Link } from "react-router-dom";
import PageLayout from "@/app-layout/PageLayout";

const GamificationPage = () => {
  return (
    <PageLayout title="Gamification">
      <div className="mt-4">
        <h1 className="mb-2 w-full text-xl font-semibold">Manage Games</h1>
        <hr />
        <div className="mt-8">
          <Link
            to={"/admin/gamification/math-kingdom"}
            className="px-4 py-4 rounded-lg bg-white shadow border text-lg font-medium"
          >
            Math Kingdom
          </Link>
        </div>
      </div>
    </PageLayout>
  );
};

export default GamificationPage;
