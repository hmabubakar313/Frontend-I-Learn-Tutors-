import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaChevronCircleLeft, FaEdit, FaEye, FaTrash } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import mathKingdomService from "@/services/MathKingdomService";
import type { IGameStage } from "@/types/gamification";
import LevelsPage from "./Levels";

const StagesPage = () => {
  const [stages, setStages] = useState<IGameStage[]>([]);
  const [stage, setStage] = useState<IGameStage | null>(null);
  const [loading, setLoading] = useState(true);

  const [creating, setCreating] = useState(false);
  const [stageName, setStageName] = useState("");

  const [editing, setEditing] = useState<IGameStage | null>(null);
  const [deleting, setDeleting] = useState<IGameStage | null>(null);

  const getGameStages = () => {
    setLoading(true);
    mathKingdomService
      .getGameStages()
      .then((data) => {
        setStages(data.stages);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getGameStages();
  }, []);

  const addNewStage = () => {
    if (!stageName) {
      toast.error("Stage Name is required!");
      return;
    }

    mathKingdomService
      .addGameStage({
        name: stageName,
      })
      .then((data) => {
        toast.success(data.message);
        getGameStages();
        setCreating(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.error || err.detail?.[0]?.msg);
      });
  };

  const deleteStage = (_id: string) => {
    mathKingdomService
      .deleteStage(_id)
      .then((data) => {
        toast.success(data.message);
        getGameStages();
        setDeleting(null);
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.error || err.detail?.[0]?.msg);
      });
  };

  if (stage) {
    return <LevelsPage stage={stage} setStage={setStage} />;
  }

  return (
    <div>
      <div className="flex gap-4">
        <Link
          to="/admin/gamification"
          className="inline-flex items-center justify-center rounded-full text-white whitespace-nowrap gap-2"
        >
          <FaChevronCircleLeft size={24} fill="#287C74" />
        </Link>
        <h1 className="text-2xl font-semibold">Stages</h1>
      </div>
      <div className="mt-4">
        <button
          onClick={() => setCreating(true)}
          className="inline-flex items-center justify-center px-3 py-2 rounded bg-green-500 text-white whitespace-nowrap gap-2"
        >
          <FaEdit size={18} /> <span>Add new Stage</span>
        </button>
      </div>
      <div className="mt-4 w-full">
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-800">
            <thead className="text-xs text-gray-800 uppercase bg-gray-50">
              <tr className="bg-white border-b">
                <th
                  scope="row"
                  className="px-1 py-4 font-medium whitespace-nowrap max-w-20 text-center"
                >
                  #
                </th>
                <th className="px-2 py-3">Key</th>
                <th className="px-2 py-3">Name</th>
                <th className="px-2 py-3">Status</th>
                <th className="px-1 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {stages.map((stage, index) => (
                <tr
                  className="even:bg-white odd:bg-gray-50 border-b"
                  key={index}
                >
                  <td className="px-1 py-4 max-w-20 text-center">
                    {index + 1}
                  </td>

                  <td className="px-2 py-4">{stage.key}</td>
                  <td className="px-2 py-4">{stage.name}</td>
                  <td className="px-2 py-4 uppercase">{stage.status}</td>
                  <td className="px-1 py-4 text-center flex items-center justify-center gap-3">
                    <button
                      className="inline-flex items-center justify-center px-3 py-2 rounded bg-green-500 text-white whitespace-nowrap gap-2"
                      onClick={() => setStage(stage)}
                    >
                      <FaEye size={18} /> <span>Levels</span>
                    </button>
                    {/* <button className="inline-flex items-center justify-center px-3 py-2 rounded bg-blue-500 text-white whitespace-nowrap gap-2" onClick={() => setEditing(stage)}>
											<FaEdit size={18} /> <span>Update</span>
										</button> */}
                    <button
                      className="inline-flex items-center justify-center px-3 py-2 rounded bg-red-500 text-white whitespace-nowrap gap-2"
                      onClick={() => setDeleting(stage)}
                    >
                      <FaTrash size={18} /> <span>Delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* {totalPages() > 1 && <Pagination totalPages={totalPages()} currentPage={page} onPageChange={setPage} />} */}
      </div>

      {loading && (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        </div>
      )}

      {creating && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[5000] p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-lg w-full max-h-[95vh] overflow-y-auto shadow-2xl border-2 border-gray-200">
            <div className="p-4 bg-white">
              <div className="relative bg-white border-b">
                <h2 className="text-xl sm:text-2xl font-medium text-gray-900 pb-2 leading-tight text-center">
                  Add new Stage
                </h2>
                <button
                  onClick={() => setCreating(false)}
                  className="absolute top-0 right-0 hover:text-gray-600 bg-red-100 text-2xl sm:text-3xl font-bold p-2 text-red-500 hover:bg-red-200 rounded-full transition-colors flex-shrink-0"
                >
                  <FiX size={22} className="text-red-500" />
                </button>
              </div>

              <div className="py-4 font-medium">
                <div className="mt-4">
                  <label htmlFor="s-name" className="mb-1 block font-medium">
                    Stage Name
                  </label>
                  <input
                    id="s-name"
                    type="text"
                    className="w-full px-6 py-4 rounded-lg focus:outline-none border capitalize"
                    placeholder="Enter stage name..."
                    value={stageName}
                    onChange={(ev) => setStageName(ev.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-center sticky bottom-0 bg-white pt-4 border-t">
                <button
                  onClick={() => addNewStage()}
                  className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-base sm:text-lg"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[5000] p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border-2 border-gray-200">
            <div className="p-4 bg-white">
              <div className="relative bg-white border-b">
                <h2 className="text-xl sm:text-2xl font-medium text-gray-900 pb-2 leading-tight text-center">
                  Delete Stage
                </h2>
                <button
                  onClick={() => setDeleting(null)}
                  className="absolute top-0 right-0 hover:text-gray-600 bg-red-100 text-2xl sm:text-3xl font-bold p-2 text-red-500 hover:bg-red-200 rounded-full transition-colors flex-shrink-0"
                >
                  <FiX size={22} className="text-red-500" />
                </button>
              </div>

              <div className="py-4 text-center">
                <div className="mb-3 block font-medium text-xl">
                  Are you sure?
                </div>
                <div className="block font-medium text-base">
                  You want to delete this stage. All levels and questions
                  related to this will be deleted. This process can't be undone.
                </div>
              </div>

              <div className="flex justify-center sticky bottom-0 bg-white pt-4 border-t">
                <button
                  onClick={() => deleteStage(deleting._id)}
                  className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold text-base sm:text-lg"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StagesPage;
