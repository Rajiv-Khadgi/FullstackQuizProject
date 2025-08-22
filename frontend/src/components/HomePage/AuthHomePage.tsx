import { Navigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import MyInformation from "../../MyInformation";

export interface IAuthUserList {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  __v: number;
}

function AuthHomePage() {
  const [users, setUsers] = useState<IAuthUserList[]>([]);
  const [redirect, setRedirect] = useState(false);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    async function fetchData() {
      axios
        .get("http://localhost:3000/users/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          const userList: IAuthUserList[] = response?.data?.users || [];
          setUsers(userList);
        })
        .catch((error) => {
          console.log("error => ", error);
          const errors = error?.response?.data?.message || "An error occurred";
          alert(errors);
        });
    }

    fetchData();
  }, []);

  if (redirect) {
      return <Navigate to="/Home" replace />;
      }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
    <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">
      All Registered Users
    </h1>
    <div className="max-w-5xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {users?.map((user, index) => (
    <MyInformation
      key={index}
      id={user?._id}
      name={user?.name}
      email={user?.email}
    />
  ))}
</div>

  </div>
  );
}

export default AuthHomePage;
