import { useEffect, useState } from "react";
import Timer from "./Timer";

// OTP Input: A 4-digit OTP input field where each digit is entered in a separate box. The cursor should automatically move to the next box after a digit is entered.

// Loading States: Show a loading state when the "Verify OTP" button is clicked and while waiting for an API response.

// Resend OTP: Implement a "Resend OTP" button that becomes active after a 10-second timer.

// Error Handling: Display appropriate error messages if the OTP is incorrect or any other error occurs.

// Mock APIs: Implement mock API functions for sending OTP, resending OTP, and verifying OTP, which simulate a network request and return a response after 2 seconds.

const OTP = () => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);

  const { sec } = Timer(10);

  const verify = () => {
    return new Promise((res, rej) => {
      setTimeout(() => {
        if (otp === "1234") {
          res("Otp Verified Successfully.");
        } else {
          rej("Wrong OTP.");
        }
      }, 2000);
    });
  };

  useEffect(() => {
    setTimeout(() => {
      setResendDisabled(false);
    }, 10000);
  }, []);

  const verifyOtp = () => {
    setLoading(true);

    verify().then((res)=>{
        setError('');
        setLoading(false)
        setVerified(true);
        console.log("OTP Verified",res);

    }).catch((err)=>{
        console.log("error in verifying otp",err);
        setError(err);
         setLoading(false)
    })


    // setTimeout(() => {
    //   setLoading(false);
    //   setVerified(true);
    // }, 2000);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      {/* <h3>OTP comp</h3> */}

      <div>
        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          type="text"
          placeholder="Enter OTP"
        />

        {verified ? (
          <span>OTP Verified.</span>
        ) : loading ? (
          <span>Loading...</span>
        ) : (
          <div>
            <button onClick={verifyOtp}>Verify</button>
          </div>
        )}

        <div>{!resendDisabled && <button className="">Re-send</button>}</div>

        {sec > 0 && <span>{sec}</span>}
        {error && <span>{error}</span> }
      </div>
    </div>
  );
};

export default OTP;
