import { useReducer, useState } from "react";
import { useNavigate } from "react-router-dom";
import Memo from "./Memo";

const reducer = (state, action) => {
  switch (action.type) {
    case "increase_count":
      return state + 1;
    case "decrease_count":
      return state - 1;
    case "reset_count":
      return 0;
  }
};

const ContactUs = () => {
  const navigate = useNavigate();
  //   const [count, setCount] = useState(0);
  const [count, dispatch] = useReducer(reducer, 0);
  function increaseCount() {
    setCount((prevCount) => prevCount + 1);
  }
  function decreaseCount() {
    setCount((prevCount) => prevCount - 1);
  }
  const userObj = { userName: "saurabh", city: "Lucknow", count };
  return (
    <>
      <button className="cursor-pointer" onClick={() => navigate(-1)}>
        {"<--"}Back
      </button>
      <div>Contact Us Works....</div>

      <Memo data={userObj} />
      <div>{count}</div>
      {/* <button className="ml-1" onClick={increaseCount}>
        Increase
      </button> */}
      {/* <button onClick={decreaseCount}>Decrease</button> */}
      <button onClick={() => dispatch({ type: "increase_count" })}>
        Increase
      </button>
      <button onClick={() => dispatch({ type: "decrease_count" })}>
        Decrease
      </button>
      <button onClick={() => dispatch({ type: "reset_count" })}>Reset</button>
    </>
  );
};

export default ContactUs;
