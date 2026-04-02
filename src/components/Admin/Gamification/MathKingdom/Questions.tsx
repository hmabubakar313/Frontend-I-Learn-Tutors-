import { Loader2 } from "lucide-react";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaChevronCircleLeft, FaEdit, FaEye, FaTrash } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import mathKingdomService from "@/services/MathKingdomService";
import {
  EQuestionTypes,
  type IGameLevel,
  type IGameQuestion,
  type IGameStage,
} from "@/types/gamification";

type Props = {
  stage: IGameStage;
  level: IGameLevel;
  setLevel: Dispatch<SetStateAction<IGameLevel | null>>;
};

type QuestionData = {
  type: EQuestionTypes;
  question: string;
  answer: string;
  options?: string;
  duration?: number;
  hints?: string;
  hint_cost?: number;
  reward_credits?: number;
};

const QuestionsPage = ({ stage, level, setLevel }: Props) => {
  const [questions, setQuestions] = useState<IGameQuestion[]>([]);
  const [editing, setEditing] = useState<IGameQuestion | null>(null);
  const [deleting, setDeleting] = useState<IGameQuestion | null>(null);
  const [question, setQuestion] = useState<IGameQuestion | null>(null);
  const [loading, setLoading] = useState(true);

  const [creating, setCreating] = useState(false);
  const [questionData, setQuestionData] = useState<QuestionData>({
    type: EQuestionTypes.choice,
    answer: "",
    question: "",
    duration: 30,
  });

  const getGameQuestions = () => {
    setLoading(true);
    mathKingdomService
      .getGameQuestions(level._id)
      .then((data) => {
        setQuestions(data.questions);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getGameQuestions();
  }, []);

  const addNewQuestion = () => {
    if (!questionData.question || !questionData.answer) {
      toast.error("Question and Answer fields are required!");
      return;
    }

    <<<<<<< HEAD
    let options;
    if (questionData.type === EQuestionTypes.choice) {
      if (!questionData.options) {
        toast.error("Options are required!");
        return;
      }
      options = questionData.options.split(",");
      if (options.length < 2 || options.length > 4) {
        toast.error("Invalid options length!");
        return;
      }
    }
    =======
    let options;
    if (questionData.type === EQuestionTypes.choice) {
      if (!questionData.options) {
        toast.error("Options are required!");
        return;
      }
      options = questionData.options.split("\n").map((o) => o.trim());
      if (options.length < 2 || options.length > 4) {
        toast.error("Invalid options length!");
        return;
      }
    }
    >>>>>>> a2e212d5ef3482cd96bd1083967f781cd96d328f

    if (!questionData.duration || questionData.duration < 10) {
      toast.error("Invalid duration!");
      return;
    }

    <<<<<<< HEAD
    let hints;
    if (questionData.hints) {
      hints = questionData.hints.split(",");
    }

    const data = {
      ...questionData,
      hints,
      options,
    };

    mathKingdomService
      .addGameQuestion(level._id, data)
      .then((data) => {
        toast.success(data.message);
        getGameQuestions();
        setCreating(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.error || err.detail?.[0]?.msg);
      });
  };

  const updateQuestion = () => {
    if (!question) {
      toast.error("No selected question!");
      return;
    }
    =======
    let hints;
    if (questionData.hints) {
      hints = questionData.hints.split("\n").map((h) => h.trim());
    }

    const question = questionData.question.trim();
    const answer = questionData.answer.trim();

    const data = {
      ...questionData,
      question,
      answer,
      hints,
      options,
    };

    mathKingdomService
      .addGameQuestion(level._id, data)
      .then((data) => {
        toast.success(data.message);
        getGameQuestions();
        setQuestionData({
          type: EQuestionTypes.choice,
          answer: "",
          question: "",
          hints: "",
          options: "",
          duration: 30,
        });
        setCreating(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.error || err.detail?.[0]?.msg);
      });
  };

  const updateQuestion = () => {
    if (!editing) {
      toast.error("No selected question!");
      return;
    }
    >>>>>>> a2e212d5ef3482cd96bd1083967f781cd96d328f

    if (!questionData.question || !questionData.answer) {
      toast.error("Question and Answer fields are required!");
      return;
    }

    <<<<<<< HEAD
    let options;
    if (questionData.type === EQuestionTypes.choice) {
      if (!questionData.options) {
        toast.error("Options are required!");
        return;
      }
      options = questionData.options.split(",");
      if (options.length < 2 || options.length > 4) {
        toast.error("Invalid options length!");
        return;
      }
    }

    let hints;
    if (questionData.hints) {
      hints = questionData.hints.split(",");
    }

    const data = {
      ...questionData,
      hints,
      options,
    };

    mathKingdomService
      .updateGameQuestion(level._id, data)
      .then((data) => {
        toast.success(data.message);
        getGameQuestions();
        setCreating(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.error || err.detail?.[0]?.msg);
      });
  };
  =======
  let options;
  if (questionData.type === EQuestionTypes.choice) {
    if (!questionData.options) {
      toast.error("Options are required!");
      return;
    }
    options = questionData.options.split("\n").map((o) => o.trim());
    if (options.length < 2 || options.length > 4) {
      toast.error("Invalid options length!");
      return;
    }
  }

  let hints;
  if (questionData.hints) {
    hints = questionData.hints.split("\n").map((h) => h.trim());
  }

  const question = questionData.question.trim();
  const answer = questionData.answer.trim();

  const data = {
    ...questionData,
    question,
    answer,
    hints,
    options,
  };

  mathKingdomService
    .updateGameQuestion(editing._id, data)
    .then((data) => {
      toast.success(data.message);
      getGameQuestions();
      setQuestionData({
        type: EQuestionTypes.choice,
        answer: "",
        question: "",
        hints: "",
        options: "",
        duration: 30,
      });
      setEditing(null);
    })
    .catch((err) => {
      console.log(err);
      toast.error(err.error || err.detail?.[0]?.msg);
    });
};
>>>>>>> a2e212d5ef3482cd96bd1083967f781cd96d328f

const deleteQuestion = (questionId: string) => {
  mathKingdomService
    .deleteGameQuestion(questionId)
    .then((data) => {
      toast.success(data.message);
      getGameQuestions();
      setDeleting(null);
    })
    .catch((err) => {
      console.log(err);
      toast.error(err.error || err.detail?.[0]?.msg);
    });
};

<<<<<<< HEAD
return (
    <div>
      <div className="flex gap-4">
        <button
          onClick={() => setLevel(null)}
          className="inline-flex items-center justify-center rounded-full text-white whitespace-nowrap gap-2"
        >
          <FaChevronCircleLeft size={24} fill="#287C74" />
        </button>
        <h1 className="text-2xl font-semibold">
          <span className="text-blue-500">{stage.name}</span>{" "}
          <span className="text-orange-500">Level-{level.level}</span> Questions
        </h1>
      </div>
      <div className="mt-4">
        <button
          onClick={() => setCreating(true)}
          className="inline-flex items-center justify-center px-3 py-2 rounded bg-green-500 text-white whitespace-nowrap gap-2"
        >
          <FaEdit size={18} />
          <span>Add new Question</span>
        </button>
      </div>
      <div className="mt-4 w-full">
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr className="bg-white border-b">
                <th
                  scope="row"
                  className="px-1 py-4 font-medium whitespace-nowrap max-w-20 text-center"
                >
                  #
                </th>
                <th className="px-2 py-3">Type</th>
                <th className="px-2 py-3">Question</th>
                <th className="px-1 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((question, index) => (
                <tr
                  className="even:bg-white odd:bg-gray-50 border-b"
                  key={index}
                >
                  <td className="px-1 py-4 max-w-20 text-center">
                    {index + 1}
                  </td>
                  <td className="px-2 py-4 capitalize">{question.type}</td>
                  <td className="px-2 py-4">{question.question}</td>
                  <td className="px-1 py-4 text-center flex items-center justify-center gap-3">
                    <button
                      className="inline-flex items-center justify-center px-3 py-2 rounded bg-green-500 text-white whitespace-nowrap gap-2"
                      onClick={() => setQuestion(question)}
                    >
                      <FaEye size={18} /> <span>Details</span>
                    </button>
                    <button
                      className="inline-flex items-center justify-center px-3 py-2 rounded bg-red-500 text-white whitespace-nowrap gap-2"
                      onClick={() => setDeleting(question)}
                    >
                      <FaTrash size={18} /> <span>Delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
=======
	return (
		<div>
			<div className="flex gap-4">
				<button onClick={() => setLevel(null)} className="inline-flex items-center justify-center rounded-full text-white whitespace-nowrap gap-2">
					<FaChevronCircleLeft size={24} fill="#287C74" />
				</button>
				<h1 className="text-2xl font-semibold">
					<span className="text-blue-500">{stage.name}</span> <span className="text-orange-500">Level-{level.level}</span> Questions
				</h1>
			</div>
			<div className="mt-4">
				<button onClick={() => setCreating(true)} className="inline-flex items-center justify-center px-3 py-2 rounded bg-green-500 text-white whitespace-nowrap gap-2">
					<FaEdit size={18} />
					<span>Add new Question</span>
				</button>
			</div>
			<div className="mt-4 w-full">
				<div className="relative overflow-x-auto shadow-md sm:rounded-lg">
					<table className="w-full text-sm text-left rtl:text-right text-gray-600">
						<thead className="text-xs text-gray-700 uppercase bg-gray-50">
							<tr className="bg-white border-b">
								<th scope="row" className="px-1 py-4 font-medium whitespace-nowrap max-w-20 text-center">
									#
								</th>
								<th className="px-2 py-3">Type</th>
								<th className="px-2 py-3">Question</th>
								<th className="px-1 py-3 text-center">Action</th>
							</tr>
						</thead>
						<tbody>
							{questions.map((question, index) => (
								<tr className="even:bg-white odd:bg-gray-50 border-b" key={index}>
									<td className="px-1 py-4 max-w-20 text-center">{index + 1}</td>
									<td className="px-2 py-4 capitalize">{question.type}</td>
									<td className="px-2 py-4">{question.question}</td>
									<td className="px-1 py-4 text-center flex items-center justify-center gap-3">
										<button
											className="inline-flex items-center justify-center px-3 py-2 rounded bg-green-500 text-white whitespace-nowrap gap-2"
											onClick={() => setQuestion(question)}>
											<FaEye size={18} /> <span>Details</span>
										</button>
										{/* <button className="inline-flex items-center justify-center px-3 py-2 rounded bg-blue-500 text-white whitespace-nowrap gap-2" onClick={() => setEditing(stage)}>
											<FaEdit size={18} /> <span>Update</span>
										</button> */}
										<button
											className="inline-flex items-center justify-center px-3 py-2 rounded bg-red-500 text-white whitespace-nowrap gap-2"
											onClick={() => setDeleting(question)}>
											<FaTrash size={18} /> <span>Delete</span>
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
>>>>>>> a2e212d5ef3482cd96bd1083967f781cd96d328f

        {/* {totalPages() > 1 && <Pagination totalPages={totalPages()} currentPage={page} onPageChange={setPage} />} */}
      </div>

      {loading && (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        </div>
      )}

      {creating && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[5000] p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border-2 border-gray-200">
            <div className="p-4 bg-white">
              <div className="relative bg-white border-b">
                <h2 className="text-xl sm:text-2xl font-medium text-gray-900 pb-2 leading-tight text-center">
                  Add new Question
                </h2>
                <button
                  onClick={() => setCreating(false)}
                  className="absolute top-0 right-0 hover:text-gray-600 bg-red-100 text-2xl sm:text-3xl font-bold p-2 text-red-500 hover:bg-red-200 rounded-full transition-colors flex-shrink-0"
                >
                  <FiX size={22} className="text-red-500" />
                </button>
              </div>

<<<<<<< HEAD
              <div className="py-4">
                <div>
                  <label htmlFor="q-type" className="mb-1 block font-medium">
                    Question Type
                  </label>
                  <select
                    id="q-type"
                    value={questionData.type}
                    onChange={(ev) =>
                      setQuestionData((q) => ({
                        ...q,
                        type: ev.target.value as any,
                      }))
                    }
                    className="w-full px-6 py-4 rounded-lg focus:outline-none border capitalize"
                  >
                    <option value={""} disabled>
                      Select question type...
                    </option>
                    {Object.keys(EQuestionTypes).map((key) => (
                      <option value={key}>{key}</option>
                    ))}
                  </select>
                </div>
                <div className="mt-4">
                  <label
                    htmlFor="q-question"
                    className="mb-1 block font-medium"
                  >
                    Question
                  </label>
                  <input
                    id="q-question"
                    type="text"
                    className="w-full px-6 py-4 rounded-lg focus:outline-none border"
                    placeholder="Enter question..."
                    value={questionData.question}
                    onChange={(ev) =>
                      setQuestionData((q) => ({
                        ...q,
                        question: ev.target.value,
                      }))
                    }
                  />
                </div>
                <div className="mt-4">
                  <label htmlFor="q-answer" className="mb-1 block font-medium">
                    Answer
                  </label>
                  <input
                    id="q-answer"
                    type="text"
                    className="w-full px-6 py-4 rounded-lg focus:outline-none border"
                    placeholder="Enter answer..."
                    value={questionData.answer}
                    onChange={(ev) =>
                      setQuestionData((q) => ({
                        ...q,
                        answer: ev.target.value,
                      }))
                    }
                  />
                </div>
                {questionData.type == "choice" && (
                  <div className="mt-4">
                    <label
                      htmlFor="q-options"
                      className="mb-1 block font-medium"
                    >
                      Options (Coma (,) separated, 2 to 4 options)
                    </label>
                    <input
                      id="q-options"
                      type="text"
                      className="w-full px-6 py-4 rounded-lg focus:outline-none border"
                      placeholder="Enter options..."
                      value={questionData.options}
                      onChange={(ev) =>
                        setQuestionData((q) => ({
                          ...q,
                          options: ev.target.value,
                        }))
                      }
                    />
                  </div>
                )}
                <div className="mt-4">
                  <label htmlFor="q-hints" className="mb-1 block font-medium">
                    Hints (Coma (,) separated)
                  </label>
                  <input
                    id="q-hints"
                    type="text"
                    className="w-full px-6 py-4 rounded-lg focus:outline-none border"
                    placeholder="Enter hints..."
                    value={questionData.hints}
                    onChange={(ev) =>
                      setQuestionData((q) => ({ ...q, hints: ev.target.value }))
                    }
                  />
                </div>
                <div className="mt-4">
                  <label
                    htmlFor="q-duration"
                    className="mb-1 block font-medium"
                  >
                    Duration (In seconds, Min 10 seconds)
                  </label>
                  <input
                    id="q-duration"
                    type="number"
                    min={10}
                    className="w-full px-6 py-4 rounded-lg focus:outline-none border"
                    placeholder="Enter duration..."
                    value={questionData.duration}
                    onChange={(ev) =>
                      setQuestionData((q) => ({
                        ...q,
                        duration: parseInt(ev.target.value),
                      }))
                    }
                  />
                </div>
              </div>
=======
							<div className="py-4">
								<div>
									<label htmlFor="q-type" className="mb-1 block font-medium">
										Question Type
									</label>
									<select
										id="q-type"
										value={questionData.type}
										onChange={(ev) =>
											setQuestionData((q) => ({
												...q,
												type: ev.target.value as any,
											}))
										}
										className="w-full px-6 py-4 rounded-lg focus:outline-none border capitalize">
										<option value={""} disabled>
											Select question type...
										</option>
										{Object.keys(EQuestionTypes).map((key) => (
											<option value={key}>{key}</option>
										))}
									</select>
								</div>
								<div className="mt-4">
									<label htmlFor="q-question" className="mb-1 block font-medium">
										Question
									</label>
									<input
										id="q-question"
										type="text"
										className="w-full px-6 py-4 rounded-lg focus:outline-none border"
										placeholder="Enter question..."
										value={questionData.question}
										onChange={(ev) =>
											setQuestionData((q) => ({
												...q,
												question: ev.target.value,
											}))
										}
									/>
								</div>
								<div className="mt-4">
									<label htmlFor="q-answer" className="mb-1 block font-medium">
										Answer
									</label>
									<input
										id="q-answer"
										type="text"
										className="w-full px-6 py-4 rounded-lg focus:outline-none border"
										placeholder="Enter answer..."
										value={questionData.answer}
										onChange={(ev) =>
											setQuestionData((q) => ({
												...q,
												answer: ev.target.value,
											}))
										}
									/>
								</div>
								{questionData.type == "choice" && (
									<div className="mt-4">
										<label htmlFor="q-options" className="mb-1 block font-medium">
											Options (Press enter for next option, 2 to 4 options)
										</label>
										<textarea
											id="q-options"
											className="w-full px-6 py-4 rounded-lg focus:outline-none border"
											placeholder="Enter options..."
											value={questionData.options}
											onChange={(ev) =>
												setQuestionData((q) => ({
													...q,
													options: ev.target.value,
												}))
											}
										/>
									</div>
								)}
								<div className="mt-4">
									<label htmlFor="q-hints" className="mb-1 block font-medium">
										Hints (Press enter for next hint)
									</label>
									<textarea
										id="q-hints"
										className="w-full px-6 py-4 rounded-lg focus:outline-none border"
										placeholder="Enter hints..."
										value={questionData.hints}
										onChange={(ev) => setQuestionData((q) => ({ ...q, hints: ev.target.value }))}
									/>
								</div>
								<div className="mt-4">
									<label htmlFor="q-duration" className="mb-1 block font-medium">
										Duration (In seconds, Min 10 seconds)
									</label>
									<input
										id="q-duration"
										type="number"
										min={10}
										className="w-full px-6 py-4 rounded-lg focus:outline-none border"
										placeholder="Enter duration..."
										value={questionData.duration}
										onChange={(ev) =>
											setQuestionData((q) => ({
												...q,
												duration: parseInt(ev.target.value),
											}))
										}
									/>
								</div>
							</div>
>>>>>>> a2e212d5ef3482cd96bd1083967f781cd96d328f

              <div className="flex justify-center sticky bottom-0 bg-white pt-4 border-t">
                <button
                  onClick={() => addNewQuestion()}
                  className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-base sm:text-lg"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {question && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[5000] p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border-2 border-gray-200">
            <div className="p-4 bg-white">
              <div className="relative bg-white border-b">
                <h2 className="text-xl sm:text-2xl font-medium text-gray-900 pb-2 leading-tight text-center">
                  Question Details
                </h2>
                <button
                  onClick={() => setQuestion(null)}
                  className="absolute top-0 right-0 hover:text-gray-600 bg-red-100 text-2xl sm:text-3xl font-bold p-2 text-red-500 hover:bg-red-200 rounded-full transition-colors flex-shrink-0"
                >
                  <FiX size={22} className="text-red-500" />
                </button>
              </div>

<<<<<<< HEAD
              <div className="py-4">
                <div>
                  <div className="mb-1 block font-medium">Question Type</div>
                  <div className="w-full px-6 py-4 rounded-lg focus:outline-none border capitalize">
                    {question.type}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="mb-1 block font-medium">Question</div>
                  <div className="w-full px-6 py-4 rounded-lg focus:outline-none border">
                    {question.question}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="mb-1 block font-medium">Answer</div>
                  <div className="w-full px-6 py-4 rounded-lg focus:outline-none border">
                    {question.answer}
                  </div>
                </div>
                {question.type == "choice" && (
                  <div className="mt-4">
                    <div className="mb-1 block font-medium">Options</div>
                    <div className="w-full px-6 py-4 rounded-lg focus:outline-none border">
                      {question.options.join(", ")}
                    </div>
                  </div>
                )}
                <div className="mt-4">
                  <div className="mb-1 block font-medium">Hints</div>
                  <div className="w-full px-6 py-4 rounded-lg focus:outline-none border">
                    {question.hints.join(", ")}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="mb-1 block font-medium">Duration</div>
                  <div className="w-full px-6 py-4 rounded-lg focus:outline-none border">
                    {question.duration}s
                  </div>
                </div>
              </div>
=======
							<div className="py-4">
								<div>
									<div className="mb-1 block font-medium">Question Type</div>
									<div className="w-full px-6 py-4 rounded-lg focus:outline-none border capitalize">{question.type}</div>
								</div>
								<div className="mt-4">
									<div className="mb-1 block font-medium">Question</div>
									<div className="w-full px-6 py-4 rounded-lg focus:outline-none border">{question.question}</div>
								</div>
								<div className="mt-4">
									<div className="mb-1 block font-medium">Answer</div>
									<div className="w-full px-6 py-4 rounded-lg focus:outline-none border">{question.answer}</div>
								</div>
								{question.type == "choice" && (
									<div className="mt-4">
										<div className="mb-1 block font-medium">Options</div>
										<div className="w-full px-6 py-4 rounded-lg focus:outline-none border">
											{question.options.map((o, i) => (
												<div key={i}>{o}</div>
											))}
										</div>
									</div>
								)}
								<div className="mt-4">
									<div className="mb-1 block font-medium">Hints</div>
									<div className="w-full px-6 py-4 rounded-lg focus:outline-none border">
										{question.hints.map((h, i) => (
											<div key={i}>{h}</div>
										))}
									</div>
								</div>
								<div className="mt-4">
									<div className="mb-1 block font-medium">Duration</div>
									<div className="w-full px-6 py-4 rounded-lg focus:outline-none border">{question.duration}s</div>
								</div>
							</div>
>>>>>>> a2e212d5ef3482cd96bd1083967f781cd96d328f

              <div className="flex justify-center sticky bottom-0 bg-white pt-4 border-t">
                <button
                  onClick={() => setQuestion(null)}
                  className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-base sm:text-lg"
                >
                  OK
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
                  Delete Question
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
                  You want to delete this question. This process can't be
                  undone.
                </div>
              </div>

              <div className="flex justify-center sticky bottom-0 bg-white pt-4 border-t">
                <button
                  onClick={() => deleteQuestion(deleting._id)}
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

export default QuestionsPage;
