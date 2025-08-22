import React, { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";

const skillLevels = ["Beginner", "Intermediate", "Advanced"] as const;

interface Skill {
  name: string;
  level: typeof skillLevels[number];
}

interface ProfileFormData {
  name: string;
  email: string;
  bio: string;
  profilePicture?: File | null;
  profilePictureUrl?: string;
  skills: Skill[];
  github: string;
  linkedin: string;
  portfolioUrl: string;
  mode: "view" | "edit";
}

function ProfilePage() {
  const defaultValues: ProfileFormData = {
    name: "",
    email: "",
    bio: "",
    profilePicture: null,
    profilePictureUrl: "",
    skills: [{ name: "", level: "Beginner" }],
    github: "",
    linkedin: "",
    portfolioUrl: "",
    mode: "view",
  };

  const {
    register,
    handleSubmit,
    watch,
    control,
    setValue,
    reset,
  } = useForm<ProfileFormData>({ defaultValues });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "skills",
  });

  const [previewImage, setPreviewImage] = useState<string>("");

  const mode = watch("mode");
  const profilePicture = watch("profilePicture");

  useEffect(() => {
    // Simulated backend fetch
    const backendProfile = {
      name: "Bishal",
      email: "email@gmail.com",
      bio: "This is my bio",
      profilePictureUrl: "https://via.placeholder.com/150",
      skills: [
        { name: "React", level: "Advanced" },
        { name: "Node.js", level: "Intermediate" },
      ],
      github: "https://github.com/bishal",
      linkedin: "https://linkedin.com/in/bishal",
      portfolioUrl: "https://bishal.dev",
      mode: "view" as const,
    };

    reset(backendProfile);
    setPreviewImage(backendProfile.profilePictureUrl);
  }, [reset]);

  useEffect(() => {
    if (profilePicture && profilePicture instanceof File) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(profilePicture);
    }
  }, [profilePicture]);

  const onSubmit = (data: ProfileFormData) => {
    console.log("Updated Profile Data:", data);
    alert("Profile updated (simulated)");
    setValue("mode", "view");
  };

  const switchToEdit = () => setValue("mode", "edit");
  const switchToView = () => setValue("mode", "view");

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-800">Profile Page</h1>

      {mode === "view" ? (
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <div className="flex items-center gap-6">
            {previewImage ? (
              <img src={previewImage} className="w-24 h-24 rounded-full object-cover border" />
            ) : (
              <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center">No Image</div>
            )}
            <div>
              <p className="font-semibold text-xl">{watch("name")}</p>
              <p className="text-gray-600">{watch("email")}</p>
            </div>
          </div>

          <div>
            <h2 className="font-semibold">Bio</h2>
            <p>{watch("bio")}</p>
          </div>

          <div>
            <h2 className="font-semibold">Skills</h2>
            <ul className="list-disc list-inside">
              {watch("skills")?.map((s, i) => (
                <li key={i}>{s.name} - {s.level}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Links</h2>
            <ul className="text-blue-700 underline">
              {watch("github") && <li><a href={watch("github")} target="_blank">GitHub</a></li>}
              {watch("linkedin") && <li><a href={watch("linkedin")} target="_blank">LinkedIn</a></li>}
              {watch("portfolioUrl") && <li><a href={watch("portfolioUrl")} target="_blank">Portfolio</a></li>}
            </ul>
          </div>

          <button
            onClick={switchToEdit}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Edit Profile
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg shadow space-y-6">
          <div className="flex gap-6">
            <div>
              {previewImage ? (
                <img src={previewImage} className="w-24 h-24 rounded-full object-cover border mb-2" />
              ) : (
                <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center mb-2">No Image</div>
              )}
              <input type="file" {...register("profilePicture")} />
            </div>
            <div className="flex-grow space-y-3">
              <input
                {...register("name")}
                placeholder="Name"
                className="w-full border px-3 py-2 rounded"
              />
              <input
                {...register("email")}
                placeholder="Email"
                className="w-full border px-3 py-2 rounded"
              />
            </div>
          </div>

          <textarea
            {...register("bio")}
            placeholder="Bio"
            rows={4}
            className="w-full border px-3 py-2 rounded"
          />

          <div>
            <label className="font-semibold block mb-2">Skills</label>
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-4 mb-2">
                <input
                  {...register(`skills.${index}.name`)}
                  placeholder="Skill"
                  className="flex-1 border px-2 py-1 rounded"
                />
                <select
                  {...register(`skills.${index}.level`)}
                  className="border px-2 py-1 rounded"
                >
                  {skillLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => append({ name: "", level: "Beginner" })}
              className="text-blue-600 mt-2"
            >
              + Add Skill
            </button>
          </div>

          <input {...register("github")} placeholder="GitHub" className="w-full border px-3 py-2 rounded" />
          <input {...register("linkedin")} placeholder="LinkedIn" className="w-full border px-3 py-2 rounded" />
          <input {...register("portfolioUrl")} placeholder="Portfolio URL" className="w-full border px-3 py-2 rounded" />

          <div className="flex gap-4">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Update</button>
            <button
              type="button"
              onClick={switchToView}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ProfilePage;
