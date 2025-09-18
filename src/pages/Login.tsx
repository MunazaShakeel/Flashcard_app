import { useState } from "react";
import { useNavigate } from "react-router-dom";  
import HeaderSignup from "../components/HeaderSignup";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate(); // 👈 navigation hook

  const switchToSignup = () => setIsLogin(false);
  const switchToLogin = () => setIsLogin(true);

  // ✅ This function will be called after successful login
  const handleLoginSuccess = (email: string) => {
    navigate("/dashboard", { state: { email } }); // send user email to Dashboard
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f3bcc0] overflow-x-hidden font-sans">
      {/* Header */}
      <HeaderSignup />

      {/* Centered Form */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
          {isLogin ? (
            <>
             
              {/* 👇 Pass success handler to LoginForm */}
              <LoginForm switchToSignup={switchToSignup} onLoginSuccess={handleLoginSuccess} />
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

export default Login;
