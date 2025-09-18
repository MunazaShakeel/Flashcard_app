// AdminPage.jsx

import AdminPanel from "../components/AdminPanel";
import HeaderSignup from "../components/HeaderSignup";

const Admin = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <HeaderSignup /> {/* Optional header */}
     
        <AdminPanel />
      
    </div>
  );
};

export default Admin;
