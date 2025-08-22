import axios from "axios";
import { useState } from "react";

function RegisterForm() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalData = {
      name,
      email,
      password,
    };

    axios
      .post("http://localhost:3000/users/create", finalData)
      .then((response) => {
        alert("User registered successfully!");
      })
      .catch((error) => {
        console.log("error => ", error);
        const errors = error?.response?.data?.message || "An error occurred";
        alert(errors);
      });
  };
  return (
    <>
      <div className="h-[calc(100vh-3.5rem)] flex flex-col md:flex-row bg-background px-4 sm:px-6 md:px-8 py-8">

    {/* Left Side - Register Form */}
    <div className="md:w-1/2 w-full flex items-center justify-center bg-background">
      <div className="bg-container p-8 sm:p-12 rounded-lg shadow-lg w-full max-w-xl">
        <h1 className="text-4xl font-bold mb-4 text-center text-primary">Register</h1>
        <p className="text-gray-700 text-lg mb-8 text-center">Register to continue</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-lg font-medium text-gray-700 mb-1">
              Name:
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={name}
              onChange={handleNameChange}
              className="w-full px-5 py-3 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-lg font-medium text-gray-700 mb-1">
              Email:
            </label>
            <input
              type="email"
              name="search_email"
              placeholder="Enter your email"
              value={email}
              onChange={handleEmailChange}
              className="w-full px-5 py-3 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-lg font-medium text-gray-700 mb-1">
              Password:
            </label>
            <input
              type="password"
              name="search_password"
              placeholder="Enter your password"
              value={password}
              onChange={handlePasswordChange}
              className="w-full px-5 py-3 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-primary text-white text-lg py-3 rounded-md hover:bg-primary/90 transition duration-200"
          >
            Register
          </button>
        </form>
      </div>
    </div>

    {/* Right Side - Info or Image */}
    <div className="md:w-1/2 w-full bg-container flex items-center justify-center p-8 sm:p-12 rounded-lg mt-8 md:mt-0">
      <div className="max-w-md text-center">
        <h2 className="text-5xl font-bold mb-6 text-primary">Welcome!</h2>
        <p className="text-xl text-gray-700">
          Join our community and start managing your dashboard today.
          Already have an account? Login easily to continue.
        </p>
      </div>
    </div>
  </div>
    </>
  );
}
export default RegisterForm;
