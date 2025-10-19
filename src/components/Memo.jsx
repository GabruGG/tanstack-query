import React from "react";

const Pure = React.memo(
  ({ data }) => {
    const { userName, city } = data || {};
    console.log("pure comp rendered");
    return (
      <>
        <span>This is a pure component.</span>
        <div>
          <span>{userName}</span>
          <span>{city}</span>
        </div>
      </>
    );
  },
  (prevData, currData) => {
    console.log("prevData", prevData);
    console.log("currData", currData);
    // const { count: prevCount } = prevData.data || {};
    const { count: currCount } = currData.data || {};

    if (currCount % 2 === 0) {
        // true means the prev value and curr value is same so don't re-render
        // you can conditionally return true depend upon when you want to re-render
      return true;
    }
    return false;
  }
);

export default Pure;
