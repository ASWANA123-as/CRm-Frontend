import React, { useEffect, useState } from "react";
import api from "./api";

function AdminDashboard() {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", status: "active" });
  const [editingCustomer, setEditingCustomer] = useState(null);

  const token = localStorage.getItem("token");

  // Fetch customers
  const fetchCustomers = async () => {
    try {
      const res = await api.get("customer/getCustomer", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCustomers(res.data.data || res.data); // handle array or {data: []}
    } catch (err) {
      console.error("Error fetching customers:", err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  //  Add / Update customer
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCustomer) {
        await api.put(`customer/updateCustomer/${editingCustomer._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Customer updated!");
      } else {
        await api.post("customer/addCustomer", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Customer added!");
      }
      setFormData({ name: "", email: "", status: "active" });
      setEditingCustomer(null);
      fetchCustomers();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  //  Delete customer
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;
    try {
      await api.delete(`customer/deleteCustomer/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Customer deleted!");
      fetchCustomers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete customer");
    }
  };

  // Edit mode — populate form
  const handleEdit = (cust) => {
    setEditingCustomer(cust);
    setFormData({
      name: cust.name,
      email: cust.email,
      status: cust.status,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-indigo-600 mb-6 text-center">
          👑 Admin Dashboard
        </h2>

        {/* Form Section */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4">
            {editingCustomer ? "Update Customer" : "Add New Customer"}
          </h3>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
          >
            <input
              name="name"
              placeholder="Customer Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              disabled={!!editingCustomer}
              className={`p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                editingCustomer ? "bg-gray-100 cursor-not-allowed" : ""
              }`}
            />

            <select
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <div className="col-span-1 sm:col-span-3 flex gap-3 mt-3">
              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                {editingCustomer ? "Update Customer" : "Add Customer"}
              </button>
              {editingCustomer && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCustomer(null);
                    setFormData({ name: "", email: "", status: "active" });
                  }}
                  className="px-6 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Customer Table */}
        <h3 className="text-xl font-semibold mb-4">Customer List</h3>

        {customers.length === 0 ? (
          <p className="text-gray-600">No customers found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-200 text-sm">
              <thead className="bg-indigo-100 text-indigo-800">
                <tr>
                  <th className="border p-3 text-left">Name</th>
                  <th className="border p-3 text-left">Email</th>
                  <th className="border p-3 text-left">Status</th>
                  <th className="border p-3 text-left">Added By</th>
                  <th className="border p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((cust) => (
                  <tr
                    key={cust._id}
                    className="hover:bg-gray-50 transition border-b border-gray-200"
                  >
                    <td className="p-3">{cust.name}</td>
                    <td className="p-3">{cust.email}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-white text-xs font-medium ${
                          cust.status === "active" ? "bg-green-500" : "bg-red-500"
                        }`}
                      >
                        {cust.status}
                      </span>
                    </td>
                    <td className="p-3">{cust.createdBy?.email || "N/A"}</td>
                    <td className="p-3 text-center space-x-3">
                      <button
                        onClick={() => handleEdit(cust)}
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cust._id)}
                        className="text-red-600 hover:text-red-800 font-semibold"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
