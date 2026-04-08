import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user] = useState(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) return null;

    try {
      return JSON.parse(storedUser);
    } catch {
      return null;
    }
  });

  const displayName = useMemo(() => {
    return user?.name || user?.email || "User";
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full bg-amber-600">
      <main className="min-h-screen w-full px-4 flex flex-col items-center justify-center text-center gap-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
          Welcome {displayName}
        </h2>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </main>

    </div>
  );
}
