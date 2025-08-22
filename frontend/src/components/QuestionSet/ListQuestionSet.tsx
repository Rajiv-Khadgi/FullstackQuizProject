import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export interface IListQuestionSet {
  _id: string;
  title: string;
  questionCount: number;
}

function ListQuestionSet() {
  const [questionSets, setQuestionSet] = useState<IListQuestionSet[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const createQuestionHandler = () => {
    navigate("/admin/questionset/create", { replace: true });
  };

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoading(false);
      return;
    }

    async function fetchData() {
      axios
        .get("http://localhost:3000/api/questions/set/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          setQuestionSet(response?.data?.questionSet);
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
        });
    }

    fetchData();
  }, []);

  if (isLoading) {
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;
  }
  if (questionSets.length === 0)
    return <p className="text-center mt-10 text-gray-600">No question sets found.</p>;

  return (
    <div className="min-h-screen bg-[#E6E6EE] p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header with Title and Create Button Side-by-Side */}
        <div className="flex justify-between items-center mt-2 mb-10">
          <h2 className="text-4xl font-bold text-gray-800">My Question Sets</h2>
          <button
            onClick={createQuestionHandler}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition"
          >
            Create Question Set
          </button>
        </div>

        <ul className="space-y-6">
          {questionSets.map((question) => {
            const takeQuizHandler = () => {
              navigate(`/questionset/${question._id}/attempt`);
            };
            return (
              <li
                key={question._id}
                className="bg-white shadow-lg rounded-lg p-6 flex justify-between items-center"
              >
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">{question.title}</h3>
                  <p className="text-gray-600 mt-1">{question.questionCount} Questions</p>
                </div>
                <button
                  onClick={takeQuizHandler}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-lg text-lg shadow-md transition"
                >
                  Take Quiz
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default ListQuestionSet;
