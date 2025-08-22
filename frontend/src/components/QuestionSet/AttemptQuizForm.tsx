import React, { useState } from "react";
import type { IAttempQuestionForm } from "../../pages/QuestionSet/AttemptQuizPage";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import axios from "axios";

export interface IAttemptQuizFinalData {
  questionSet: string;
  responses: {
    questionId: string;
    selectedChoicesIds: string[];
  }[];
}

function AttemptQuizForm({
  questionSet,
}: {
  questionSet: IAttempQuestionForm;
}) {
  const [result, setResult] = useState<null | { score: number; total: number }>(null);

  const defaultValues: IAttempQuestionForm = {
    ...questionSet,
  };
  const methods = useForm({ defaultValues });

  const { watch, register, handleSubmit } = methods;
  console.log("form values => ", watch());

  const onSubmitHandler = (data: IAttempQuestionForm) => {
    const accessToken = localStorage.getItem("accessToken");

    const finalData: IAttemptQuizFinalData = {
      questionSet: data?._id,
      responses: data?.questions?.map((question) => ({
        questionId: question?._id,
        selectedChoicesIds: question?.choices
          ?.filter((choice) => choice?.selected)
          ?.map((ch) => ch?._id),
      })),
    };

    axios
      .post("http://localhost:3000/api/questions/answer/attempt", finalData, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((res) => {
        alert("Answer Set Updated Successfully");
        setResult(res.data.data);
      })
      .catch((err) => {
        alert("Failed to submit answers. Please try again.");
      });
  };

  if (result) {
    return (
      <div className="max-w-3xl mx-auto mt-24 p-16 bg-gradient-to-r from-blue-900 via-purple-800 to-purple-900 bg-opacity-90 rounded-3xl shadow-2xl text-white text-center">
        <h2 className="text-7xl font-extrabold mb-10 leading-tight">Quiz Completed!</h2>
        <p className="text-4xl mb-6 leading-relaxed">
          Your Score is{" "}
          <span className="font-extrabold text-purple-300 text-6xl mx-2">{result.score}</span> out of{" "}
          <span className="font-extrabold text-purple-300 text-6xl mx-2">{result.total}</span> questions.
        </p>
        <p className="mt-8 text-2xl italic text-purple-200 leading-relaxed">Thanks for taking the quiz!</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded-lg shadow-md">
      <h1 className="text-4xl font-bold mb-8 text-[#315098] text-center">
        {questionSet.title || "Quiz"}
      </h1>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-10">
          <CreateQuestions />

          <button
            type="submit"
            className="w-full bg-[#315098] hover:bg-[#253f7c] text-white font-bold py-4 rounded-lg shadow-lg transition duration-300"
          >
            Submit Answers
          </button>
        </form>
      </FormProvider>
    </div>
  );
}

function CreateQuestions() {
  const { control } = useFormContext<IAttempQuestionForm>();

  const { fields } = useFieldArray({
    control,
    name: "questions",
  });

  return (
    <div className="space-y-10">
      {fields?.map((field, index) => (
        <div
          key={field.id}
          className="border rounded-lg p-6 shadow-sm bg-gray-50"
        >
          <p className="font-semibold text-lg mb-4">
            {index + 1}. {field?.questionText}
          </p>
          <CreateChoices questionIndex={index} />
        </div>
      ))}
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<IAttempQuestionForm>();

  const { fields } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  return (
    <div className="space-y-3">
      {fields?.map((field, index) => (
        <label
          key={field.id}
          className="flex items-center gap-3 cursor-pointer select-none"
        >
          <input
            type="checkbox"
            {...register(
              `questions.${questionIndex}.choices.${index}.selected`
            )}
            className="w-6 h-6 text-[#315098] border-gray-300 rounded focus:ring-[#315098]"
          />
          <span className="text-gray-700">{field?.text}</span>
        </label>
      ))}
    </div>
  );
}

export default AttemptQuizForm;
