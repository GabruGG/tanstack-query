import { useEffect, useRef, useState } from "react";





const Timer = ( countDown ) => {
  const [sec, setSeconds] = useState(countDown);
  let interval = useRef(null);

  useEffect(() => {

    interval.current = setInterval(() => {
      setSeconds((prevSec) => {
        if (prevSec <= 1) clearInterval(interval.current);
        return prevSec - 1;
      });
    }, 1000);

    return ()=>{
        clearInterval(interval.current);
    }

  }, [countDown]);

  return {sec};
};

export default Timer;
