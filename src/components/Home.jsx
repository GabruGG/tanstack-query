import { Link } from "react-router-dom";
import { UserContext } from "./UserContext";
import OTP from "./Otp";

const Home = () => {
  return (
    <>
     {/* <UserContext value={{user: {name:"samjhe",city:'nhi samjhe',role: 'koi nhi'}}}> */}
      <nav className="flex gap-6 bg-gray-800 px-6 py-3 shadow-md">
        <Link
          to="/posts"
          className="text-white hover:text-yellow-300 transition-colors duration-200"
        >
          Posts
        </Link>

        <Link
          to="/notifications"
          className="text-white hover:text-yellow-300 transition-colors duration-200"
        >
          Notifications
        </Link>

        <Link
          to="/about"
          className="text-white hover:text-yellow-300 transition-colors duration-200"
        >
          About Us
        </Link>

        <Link
          to="/contact-us"
          className="text-white hover:text-yellow-300 transition-colors duration-200"
        >
          Contact Us
        </Link>
        <Link
          to="/virtual"
          className="text-white hover:text-yellow-300 transition-colors duration-200"
        >
          Virtualized
        </Link>
      </nav>
      {/* </UserContext> */}
      {/* <h4>This is the home page.</h4> */}
      <OTP/>
    </>
  );
};

export default Home;
