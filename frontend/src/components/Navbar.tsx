import { NavLink } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../App";
import { useContext } from "react";

function Navbar() {
  const { isAuth, setAuthState } = useContext<IAuthContext>(AuthContext);

  const logoutHandler = () => {
    localStorage.removeItem("accessToken");
    window.location.reload();
  };

  return (
<div className="w-full bg-gradient-to-r from-black via-[#004ff9] to-black bg-[length:300%_100%] bg-center shadow-md">
  <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-center">
    <div className="flex space-x-6 items-center">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `relative px-3 py-1 font-medium text-white transition duration-300
          after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-white after:transition-all after:duration-300
          after:ease-in-out after:w-0 hover:after:w-full ${
            isActive ? "after:w-full" : ""
          }`
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          `relative px-3 py-1 font-medium text-white transition duration-300
          after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-white after:transition-all after:duration-300
          after:ease-in-out after:w-0 hover:after:w-full ${
            isActive ? "after:w-full" : ""
          }`
        }
      >
        About Us
      </NavLink>

      {isAuth ? (
        <>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `relative px-3 py-1 font-medium text-white transition duration-300
              after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-white after:transition-all after:duration-300
              after:ease-in-out after:w-0 hover:after:w-full ${
                isActive ? "after:w-full" : ""
              }`
            }
          >
            Profile
          </NavLink>

          <NavLink
            to="/questionset/list"
            className={({ isActive }) =>
              `relative px-3 py-1 font-medium text-white transition duration-300
              after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-white after:transition-all after:duration-300
              after:ease-in-out after:w-0 hover:after:w-full ${
                isActive ? "after:w-full" : ""
              }`
            }
          >
            QuestionSet
          </NavLink>

          <button
            onClick={logoutHandler}
            className="relative px-3 py-1 font-medium text-white transition duration-300 border-b-2 border-transparent hover:border-white"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <NavLink
            to="/register"
            className={({ isActive }) =>
              `relative px-3 py-1 font-medium text-white transition duration-300
              after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-white after:transition-all after:duration-300
              after:ease-in-out after:w-0 hover:after:w-full ${
                isActive ? "after:w-full" : ""
              }`
            }
          >
            Register
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              `relative px-3 py-1 font-medium text-white transition duration-300
              after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-white after:transition-all after:duration-300
              after:ease-in-out after:w-0 hover:after:w-full ${
                isActive ? "after:w-full" : ""
              }`
            }
          >
            Login
          </NavLink>
        </>
      )}
    </div>
  </nav>
</div>


  );
}

export default Navbar;
