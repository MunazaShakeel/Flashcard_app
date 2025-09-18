import React, { useState, useEffect } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  purchasedCategories: string[];
  requests?: string[];
}

const AdminPanel: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState<"create" | "requests">("requests");
  const [showForm, setShowForm] = useState(false);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("users");
    if (stored) setUsers(JSON.parse(stored));
  }, []);

  const saveUsers = (updatedUsers: User[]) => {
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return alert("⚠️ Fill all fields");
    if (users.some(u => u.email === newEmail)) return alert("⚠️ User already exists");

    const newUser: User = {
      id: Date.now().toString(),
      name: newName,
      email: newEmail,
      purchasedCategories: [],
      requests: []
    };

    saveUsers([...users, newUser]);
    setNewName("");
    setNewEmail("");
    setShowForm(false);
    alert(`✅ User ${newName} created successfully`);
  };

  const handleActivate = (userEmail: string, category: string) => {
    const updatedUsers = users.map(user => {
      if (user.email === userEmail) {
        return {
          ...user,
          purchasedCategories: [...user.purchasedCategories, category],
          requests: user.requests?.filter(c => c !== category) || []
        };
      }
      return user;
    });
    saveUsers(updatedUsers);
    alert(`✅ Category "${category}" activated for ${userEmail}`);
  };

  return (
    <div className="min-h-screen font-sans bg-[#f3bcc0]">
      {/* Header */}
      <header className="px-10 py-4 bg-[#f3bcc0]">
        <h1 className="text-4xl font-bold text-center text-black drop-shadow-lg">
          Admin Panel
        </h1>
      </header>

      {/* Main Card with embedded sidebar */}
      <div className="flex justify-center mt-8 px-4">
        <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-4xl">
          {/* Buttons as "sidebar" inside card */}
          <div className="flex gap-4 mb-6 justify-center">
            <button
              onClick={() => setActiveTab("create")}
              className={`px-6 py-2 rounded-lg transition-colors ${
                activeTab === "create"
                  ? "bg-pink-700 text-white font-semibold"
                  : "bg-black text-white hover:bg-pink-700"
              }`}
            >
              Create User
            </button>
            <button
              onClick={() => setActiveTab("requests")}
              className={`px-6 py-2 rounded-lg transition-colors ${
                activeTab === "requests"
                  ? "bg-pink-700 text-white font-semibold"
                  : "bg-pink-100 text-pink-700 hover:bg-pink-200"
              }`}
            >
              User Requests
            </button>
          </div>

          {/* Content area */}
          {activeTab === "create" && (
            <div className="flex flex-col items-center">
              <h2 className="text-2xl font-bold mb-6 text-pink-700">
                Create New User
              </h2>
              <button
                onClick={() => setShowForm(true)}
                className="px-8 py-3 bg-pink-700 text-white rounded-lg shadow hover:bg-pink-800 transition"
              >
                Open Form
              </button>
            </div>
          )}

          {activeTab === "requests" && (
            <div className="mt-4">
              {users.length === 0 ? (
                <p className="text-gray-500 text-center">No users found</p>
              ) : (
                <ul className="space-y-4">
                  {users.map(u => (
                    <li key={u.id} className="border p-4 rounded-lg bg-gray-50 shadow-sm">
                      <p className="font-medium">
                        {u.name} <span className="text-gray-500">({u.email})</span>
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Activated: {u.purchasedCategories.length ? u.purchasedCategories.join(", ") : "None"}
                      </p>

                      {u.requests && u.requests.length > 0 && (
                        <div className="mt-3">
                          <p className="text-sm font-semibold mb-1">Pending Requests:</p>
                          <ul className="space-y-2">
                            {u.requests.map(cat => (
                              <li
                                key={cat}
                                className="flex justify-between items-center p-2 bg-white rounded shadow-sm"
                              >
                                <span>{cat}</span>
                                <button
                                  onClick={() => handleActivate(u.email, cat)}
                                  className="px-3 py-1 bg-pink-700 text-white rounded hover:bg-pink-800 text-sm transition"
                                >
                                  Activate
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#dcbabc] bg-opacity-95 z-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
            <h3 className="text-2xl font-bold mb-6 text-center text-pink-700">Create User</h3>
            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="block text-sm mb-1">Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="Enter user name"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={e => setNewEmail(e.target.value)}
                  className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="Enter user email"
                />
              </div>
              <div className="flex gap-4 justify-center mt-4">
                <button
                  type="submit"
                  className="px-6 py-2 bg-pink-700 text-white rounded-lg hover:bg-pink-800 transition"
                >
                  Create User
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
