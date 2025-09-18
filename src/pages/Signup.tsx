import { useState } from "react";
import HeaderSignup from "../components/HeaderSignup";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

const Signup: React.FC = () => {
  const [isLogin, setIsLogin] = useState(false); // false = show signup by default

  const switchToSignup = () => setIsLogin(false);
  const switchToLogin = () => setIsLogin(true);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f3bcc0] overflow-x-hidden font-sans">
      {/* Header */}
      <HeaderSignup />

      {/* Centered Form */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 min-h-[420px]">
          {isLogin ? (
            <>
              <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                Login to Your Account
              </h2>
              <LoginForm switchToSignup={switchToSignup} />
            </>
          ) : (
            <>
            
              <SignupForm switchToLogin={switchToLogin} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Signup;
