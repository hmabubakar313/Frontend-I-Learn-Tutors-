import { Loader2 } from "lucide-react";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaChevronCircleLeft, FaEdit } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import mathKingdomService from "@/services/MathKingdomService";
import type { IGameLevel, IGameStage } from "@/types/gamification";
import QuestionsPage from "./Questions";

type Props = {
  stage: IGameStage;
  setStage: Dispatch<SetStateAction<IGameStage | null>>;
};

const LevelsPage = ({ stage, setStage }: Props) => {
  const [levels, setLevels] = useState<IGameLevel[]>([]);
  const [level, setLevel] = useState<IGameLevel | null>(null);
  const [loading, setLoading] = useState(true);

  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const getGameLevels = () => {
    setLoading(true);
    mathKingdomService
      .getGameLevels(stage._id)
      .then((data) => {
        setLevels(data.levels);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getGameLevels();
  }, [stage, level]);

  const addOneLevel = () => {
    mathKingdomService
      .addOneLevel(stage._id)
      .then((data) => {
        toast.success(data.message);
        getGameLevels();
        setCreating(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.error || err.detail?.[0]?.msg);
      });
  };

  const deleteOneLevel = () => {
    mathKingdomService
      .deleteOneLevel(stage._id)
      .then((data) => {
        toast.success(data.message);
        getGameLevels();
        setDeleting(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.error || err.detail?.[0]?.msg);
      });
  };

  if (level) {
    return <QuestionsPage stage={stage} level={level} setLevel={setLevel} />;
  } else {
    return (
      <div>
        <div className="flex gap-3">
          <button
            onClick={() => setStage(null)}
            className="inline-flex items-center justify-center rounded-full text-white whitespace-nowrap gap-2"
          >
            <FaChevronCircleLeft size={24} fill="#287C74" />
          </button>
          <h1 className="text-2xl font-semibold">
            <span className="text-blue-500">{stage.name}</span> Levels
          </h1>
        </div>
        <div className="mt-4 flex gap-4 flex-wrap">
          <button
            onClick={() => setCreating(true)}
            className="inline-flex items-center justify-center px-3 py-2 rounded bg-green-500 text-white whitespace-nowrap gap-2"
          >
            <FaEdit size={18} /> <span>Add one Level</span>
          </button>

          <button
            onClick={() => setDeleting(true)}
            className="inline-flex items-center justify-center px-3 py-2 rounded bg-green-500 text-white whitespace-nowrap gap-2"
          >
            <FaEdit size={18} /> <span>Delete one Level</span>
          </button>
        </div>
        <div className="mt-4 w-full flex gap-4 flex-wrap">
          {levels.map((level, index) => (
            <button
              className="border rounded-lg shadow-lg border-gray-300 bg-white flex items-center flex-col justify-center w-40 h-40 min-w-40 min-h-40"
              key={index}
              onClick={() => setLevel(level)}
            >
              <div className="px-2 mb-1 text-3xl font-bold text-gray-600">
                {level.level}
              </div>
              <div className="px-2 text-sm font-bold text-gray-600">
                {level.questions_count} Questions
              </div>
            </button>
          ))}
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
                    Add new Level
                  </h2>
                  <button
                    onClick={() => setCreating(false)}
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
                    You want to add a new Level at the end?
                  </div>
                </div>

                <div className="flex justify-center sticky bottom-0 bg-white pt-4 border-t">
                  <button
                    onClick={() => addOneLevel()}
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
                    Delete last Level
                  </h2>
                  <button
                    onClick={() => setDeleting(false)}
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
                    You want to delete the last Level. All questions related to
                    this level will be deleted. This process can't be undone.
                  </div>
                </div>

                <div className="flex justify-center sticky bottom-0 bg-white pt-4 border-t">
                  <button
                    onClick={() => deleteOneLevel()}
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
  }
};

export default LevelsPage;
