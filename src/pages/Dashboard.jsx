import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-blue-600 text-white flex justify-between items-center px-8 py-4">

        <h1 className="text-2xl font-bold">
          ResumeX AI Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      {/* Content */}
      <div className="p-10">

        <h2 className="text-3xl font-bold mb-4">
          Welcome 👋
        </h2>

        <p className="text-gray-700">
          You are successfully logged in.
        </p>

      </div>

    </div>
  );
}

export default Dashboard;