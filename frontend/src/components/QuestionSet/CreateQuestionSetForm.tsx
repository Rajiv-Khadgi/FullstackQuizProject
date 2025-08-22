import axios from "axios";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";

export interface QuestionSetForm {
  title: string;
  questions: {
    questionText: string;
    choices: { text: string; label: string; correctAnswer: boolean }[];
  }[];
}

function CreateQuestionSetForm() {
  const defaultValues: QuestionSetForm = {
    title: "",
    questions: [
      {
        questionText: "",
        choices: [],
      },
    ],
  };

  const methods = useForm({ defaultValues });
  const { watch, register, handleSubmit } = methods;
  console.log("form values => ", watch());

  const onSubmitHandler = (data: QuestionSetForm) => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .post("http://localhost:3000/api/admin/questionset/create", data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((res) => {
        alert("Question Set Created Successfully");
      })
      .catch((err) => {
        alert("Failed to create question set");
      });
  };
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h1 className="text-3xl font-bold mb-8 text-primary">Create Question Set</h1>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2" htmlFor="title">
              Enter Title
            </label>
            <input
              id="title"
              {...register("title")}
              placeholder="Enter Title"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <CreateQuestions />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md shadow-md transition"
          >
            Create Question Set
          </button>
        </form>
      </FormProvider>
    </div>
  );
}

function CreateQuestions() {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const AddQuestionHandler = () => {
    append({
      choices: [],
      questionText: "",
    });
  };

  return (
    <div className="border-t pt-6 space-y-8">
      <h2 className="text-2xl font-semibold text-primary mb-4">Create Questions</h2>

      {fields?.map((field, index) => {
        const RemoveQuestionHandler = () => {
          remove(index);
        };
        return (
          <div
            key={field.id}
            className="p-4 border rounded-lg bg-gray-50 shadow-sm relative"
          >
            <div className="flex justify-between items-center mb-4">
              <label
                htmlFor={`questions.${index}.questionText`}
                className="font-semibold text-gray-700"
              >
                Question {index + 1}
              </label>
              <button
                type="button"
                onClick={RemoveQuestionHandler}
                className="text-red-600 hover:text-red-800 font-semibold"
                title="Remove Question"
              >
                Remove
              </button>
            </div>
            <input
              id={`questions.${index}.questionText`}
              {...register(`questions.${index}.questionText`)}
              placeholder="Enter Question Text"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <CreateChoices questionIndex={index} />
          </div>
        );
      })}

      <button
        type="button"
        onClick={AddQuestionHandler}
        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md shadow-md transition"
      >
        Add Question
      </button>
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  const AddChoicesHandler = () => {
    append({
      label: fields?.length.toString(),
      text: "",
      correctAnswer: false,
    });
  };

  return (
    <div className="mt-4 ml-6">
      <h3 className="text-lg font-semibold text-gray-600 mb-2">Choices</h3>
      {fields?.map((field, index) => {
        const RemoveChoiceHandler = () => {
          remove(index);
        };
        return (
          <div
            key={field.id}
            className="flex items-center gap-4 mb-3"
          >
            <input
              type="checkbox"
              {...register(
                `questions.${questionIndex}.choices.${index}.correctAnswer`
              )}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              id={`questions.${questionIndex}.choices.${index}.correctAnswer`}
            />
            <input
              {...register(`questions.${questionIndex}.choices.${index}.text`)}
              placeholder="Enter Choice Text"
              className="flex-grow border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="button"
              onClick={RemoveChoiceHandler}
              className="text-red-600 hover:text-red-800 font-semibold"
              title="Remove Choice"
            >
              Remove
            </button>
          </div>
        );
      })}

      <button
        type="button"
        onClick={AddChoicesHandler}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-1.5 px-3 rounded-md shadow-md transition"
      >
        Add Choice
      </button>
    </div>
  );
}

export default CreateQuestionSetForm;
