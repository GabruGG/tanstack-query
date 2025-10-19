import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { lazy, Suspense, useState } from "react";
import { UserContext } from "./components/UserContext";
// import ErrorBoundary from "./components/ErrorBoundary";
// import Query from "./components/query";
// import Posts from "./components/posts";
// import About from "./components/About";
// import Notifications from "./components/Notifications";
// import ContactUs from "./components/ContactUs";
// import Home from "./components/Home";

const Home = lazy(() => import("./components/Home"));
const Posts = lazy(() => import("./components/posts"));
const About = lazy(() => import("./components/About"));
const ContactUs = lazy(() => import("./components/ContactUs"));
const Notifications = lazy(() => import("./components/Notifications"));
const Virtualized = lazy(() => import("./components/Virtualized"));

function App() {
  const [user, setUser] = useState({
    name: "Saurabh Awasthi",
    city: "Lucknow",
    role: "SDE - (Frontend)",
  });

  function handleNameChange(name) {
    setUser((prevUserData) => {
      return { ...prevUserData, name };
    });
  }

  return (
    <>
      <UserContext value={{ user, handleNameChange }}>
        <div className="w-full min-h-screen">
          <Suspense
            fallback={<div className="text-center mt-10">Loading…</div>}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/posts" element={<Posts />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/virtual" element={<Virtualized />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          {/* <h2 className='bg-amber-200 w-full'>App Works!!!</h2> */}
          {/* <ErrorBoundary fallback={<h3>Something went wrong yahan se ....</h3>}>
          <Query />
        </ErrorBoundary> */}
          {/* <Posts /> */}
        </div>
      </UserContext>
    </>
  );
}

export default App;
