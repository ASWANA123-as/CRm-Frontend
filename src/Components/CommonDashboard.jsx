import React, { useEffect, useState } from "react";
import api from "./api";

function CommonDashboard() {
  const [cases, setCases] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    customer_id: "",
    assigned_to: "",
    priority: "medium",
    status: "open",
  });
  const [editingCase, setEditingCase] = useState(null);

  const token = localStorage.getItem("token");

  // Fetch all cases
  const fetchCases = async () => {
    try {
      const res = await api.get("case/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCases(res.data);
    } catch (err) {
      console.error("Error fetching cases:", err);
    }
  };

  // Fetch all customers and users
  const fetchCustomersAndUsers = async () => {
    try {
      const [custRes, userRes] = await Promise.all([
        api.get("customer/getCustomer", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        api.get("auth/getAllUsers", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setCustomers(custRes.data.data);
      setUsers(userRes.data.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchCases();
    fetchCustomersAndUsers();
  }, []);

  // Add or Update case
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCase) {
        await api.put(`case/updateCase/${editingCase._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Case updated!");
      } else {
        await api.post("case/create", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Case added!");
      }
      setFormData({
        customer_id: "",
        assigned_to: "",
        priority: "medium",
        status: "open",
      });
      setEditingCase(null);
      fetchCases();
    } catch (err) {
      console.error(err);
      alert("Failed to save case");
    }
  };

  // Delete case
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this case?")) return;
    try {
      await api.delete(`case/deletecase/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Case deleted!");
      fetchCases();
    } catch (err) {
      console.error(err);
      alert("Failed to delete case");
    }
  };

  // Edit case
  const handleEdit = (c) => {
    setEditingCase(c);
    setFormData({
      customer_id: c.customer_id?._id || "",
      assigned_to: c.assigned_to?._id || "",
      priority: c.priority,
      status: c.status,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          🧰 Common Dashboard (Agent / Manager)
        </h2>

        {/* Form Section */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap gap-3 items-center mb-8 bg-gray-50 p-4 rounded-lg shadow-sm"
        >
          <select
            value={formData.customer_id}
            onChange={(e) =>
              setFormData({ ...formData, customer_id: e.target.value })
            }
            className="p-2 border rounded-md w-48"
            required
          >
            <option value="">Select Customer</option>
            {customers.map((cust) => (
              <option key={cust._id} value={cust._id}>
                {cust.name} ({cust.email})
              </option>
            ))}
          </select>

          <select
            value={formData.assigned_to}
            onChange={(e) =>
              setFormData({ ...formData, assigned_to: e.target.value })
            }
            className="p-2 border rounded-md w-48"
            required
          >
            <option value="">Assign To</option>
            {users
              .filter((u) => u.userType !== "admin")
              .map((user) => (
                <option key={user._id} value={user._id}>
                  {user.firstname} ({user.userType})
                </option>
              ))}
          </select>

          <select
            value={formData.priority}
            onChange={(e) =>
              setFormData({ ...formData, priority: e.target.value })
            }
            className="p-2 border rounded-md w-40"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>

          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
            className="p-2 border rounded-md w-40"
          >
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
          >
            {editingCase ? "Update Case" : "Add Case"}
          </button>

          {editingCase && (
            <button
              type="button"
              onClick={() => {
                setEditingCase(null);
                setFormData({
                  customer_id: "",
                  assigned_to: "",
                  priority: "medium",
                  status: "open",
                });
              }}
              className="px-4 py-2 bg-gray-400 text-white font-semibold rounded-lg hover:bg-gray-500"
            >
              Cancel
            </button>
          )}
        </form>

        {/* Cases Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white rounded-lg shadow-md">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Assigned To</th>
                <th className="p-3 text-left">Priority</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Created At</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cases?.data?.length ? (
                cases.data.map((c) => (
                  <tr
                    key={c._id}
                    className="border-t hover:bg-gray-100 transition"
                  >
                    <td className="p-3">{c.customer_id?.name || "N/A"}</td>
                    <td className="p-3">{c.assigned_to?.email || "N/A"}</td>
                    <td className="p-3 capitalize">{c.priority}</td>
                    <td className="p-3 capitalize">{c.status}</td>
                    <td className="p-3">
                      {new Date(c.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-3 text-center space-x-2">
                      <button
                        onClick={() => handleEdit(c)}
                        className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(c._id)}
                        className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center p-4 text-gray-500">
                    No cases found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CommonDashboard;
