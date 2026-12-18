
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import AdminSidebar from "../components/AdminSidebar";
import { getAllBooks, getAllUsers } from "../../../services/AllApi";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [userResponse, bookResponse] = await Promise.all([
        getAllUsers(),
        getAllBooks(""),
      ]);

      if (userResponse.status === 200) {
        setUsers(userResponse.data);
      }

      if (bookResponse.status === 200) {
        setBooks(bookResponse.data);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // Dashboard calculations
  const totalUsers = users.length;
  const totalBooks = books.length;

  const soldBooks = books.filter((book) => book.buyerMail).length;
  const availableBooks = totalBooks - soldBooks;

  const buyerUsers = [
    ...new Set(
      books
        .filter((book) => book.buyerMail)
        .map((book) => book.buyerMail)
    ),
  ];

  const sellerUsers = [
    ...new Set(
      books
        .filter((book) => book.sellerMail)
        .map((book) => book.sellerMail)
    ),
  ];

  const totalBuyers = buyerUsers.length;
  const totalSellers = sellerUsers.length;

  // Seller-wise book count
  const sellerCounts = {};

  books.forEach((book) => {
    if (book.sellerMail) {
      sellerCounts[book.sellerMail] =
        (sellerCounts[book.sellerMail] || 0) + 1;
    }
  });

  const topSellers = Object.entries(sellerCounts)
    .map(([email, count]) => ({
      email,
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  // Chart data
  const barData = [
    { name: "Total Books", count: totalBooks },
    { name: "Sold Books", count: soldBooks },
    { name: "Available", count: availableBooks },
    { name: "Users", count: totalUsers },
  ];

  const pieData = [
    { name: "Sold Books", value: soldBooks },
    { name: "Available Books", value: availableBooks },
  ];

  const COLORS = ["#F4C430", "#292929"];

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: "👥",
      color: "bg-blue-100",
    },
    {
      title: "Total Books",
      value: totalBooks,
      icon: "📚",
      color: "bg-purple-100",
    },
    {
      title: "Books Sold",
      value: soldBooks,
      icon: "🛒",
      color: "bg-green-100",
    },
    {
      title: "Available Books",
      value: availableBooks,
      icon: "📖",
      color: "bg-yellow-100",
    },
    {
      title: "Buyer Users",
      value: totalBuyers,
      icon: "🧑‍💻",
      color: "bg-pink-100",
    },
    {
      title: "Seller Users",
      value: totalSellers,
      icon: "🏪",
      color: "bg-orange-100",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold text-gray-600">
          Loading dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F8F5]">

      {/* Fixed Sidebar */}
      <AdminSidebar />

      {/* Dashboard Content */}
      <main className="min-h-screen lg:ml-72">

        <div className="p-4 sm:p-6 lg:p-9">
          <div className="max-w-7xl mx-auto">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#292929]">
                  Admin Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                  Welcome to your bookstore administration panel.
                </p>
              </div>

              <button
                onClick={fetchDashboardData}
                className="bg-[#292929] text-white px-5 py-3 rounded-xl hover:bg-black transition"
              >
                Refresh Data
              </button>

            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

              {stats.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
                >

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-gray-500 text-sm font-medium">
                        {item.title}
                      </p>

                      <h2 className="text-3xl font-bold mt-3 text-[#292929]">
                        {item.value}
                      </h2>
                    </div>

                    <div
                      className={`${item.color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}
                    >
                      {item.icon}
                    </div>

                  </div>

                </div>
              ))}

            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

              {/* Bar Chart */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">

                <h2 className="text-lg font-bold text-[#292929] mb-6">
                  Bookstore Overview
                </h2>

                <div className="h-72">

                  <ResponsiveContainer width="100%" height="100%">

                    <BarChart data={barData}>

                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <XAxis dataKey="name" />

                      <YAxis allowDecimals={false} />

                      <Tooltip />

                      <Bar
                        dataKey="count"
                        fill="#F4C430"
                        radius={[8, 8, 0, 0]}
                      />

                    </BarChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* Pie Chart */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">

                <h2 className="text-lg font-bold text-[#292929] mb-6">
                  Book Sales Distribution
                </h2>

                <div className="h-72">

                  <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={95}
                        label
                      >

                        {pieData.map((entry, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}

                      </Pie>

                      <Tooltip />

                      <Legend />

                    </PieChart>

                  </ResponsiveContainer>

                </div>

              </div>

            </div>

            {/* Top Sellers */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">

              <h2 className="text-lg font-bold text-[#292929] mb-5">
                Top Sellers
              </h2>

              {topSellers.length > 0 ? (

                <div className="overflow-x-auto">

                  <table className="w-full text-left">

                    <thead>
                      <tr className="border-b text-gray-500 text-sm">
                        <th className="py-3">Rank</th>
                        <th className="py-3">Seller Email</th>
                        <th className="py-3">Books Listed</th>
                      </tr>
                    </thead>

                    <tbody>
                      {topSellers.map((seller, index) => (
                        <tr
                          key={seller.email}
                          className="border-b last:border-0"
                        >
                          <td className="py-4 font-semibold">
                            #{index + 1}
                          </td>

                          <td className="py-4 text-gray-600">
                            {seller.email}
                          </td>

                          <td className="py-4 font-semibold">
                            {seller.count}
                          </td>
                        </tr>
                      ))}
                    </tbody>

                  </table>

                </div>

              ) : (
                <p className="text-gray-500">No sellers found.</p>
              )}

            </div>

            {/* Recent Users */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">

              <h2 className="text-lg font-bold text-[#292929] mb-5">
                Recent Users
              </h2>

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead>
                    <tr className="border-b text-gray-500 text-sm">
                      <th className="py-3">User</th>
                      <th className="py-3">Email</th>
                    </tr>
                  </thead>

                  <tbody>

                    {users.slice(-5).reverse().map((user, index) => (

                      <tr
                        key={user._id || user.id || index}
                        className="border-b last:border-0"
                      >

                        <td className="py-4 font-medium text-[#292929]">
                          {user.username || user.name || "User"}
                        </td>

                        <td className="py-4 text-gray-600">
                          {user.email}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

                {users.length === 0 && (
                  <p className="text-gray-500 py-4">No users found.</p>
                )}

              </div>

            </div>

            {/* Recently Added Books */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">

              <h2 className="text-lg font-bold text-[#292929] mb-5">
                Recently Added Books
              </h2>

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead>
                    <tr className="border-b text-gray-500 text-sm">
                      <th className="py-3">Book</th>
                      <th className="py-3">Author</th>
                      <th className="py-3">Price</th>
                      <th className="py-3">Seller</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {books.slice(-5).reverse().map((book, index) => (

                      <tr
                        key={book._id || index}
                        className="border-b last:border-0"
                      >

                        <td className="py-4 font-semibold text-[#292929]">
                          {book.title}
                        </td>

                        <td className="py-4 text-gray-600">
                          {book.author}
                        </td>

                        <td className="py-4 text-gray-600">
                          ₹{book.discountedPrice || book.price}
                        </td>

                        <td className="py-4 text-gray-600">
                          {book.sellerMail}
                        </td>

                        <td className="py-4">

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              book.buyerMail
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {book.buyerMail ? "Sold" : "Available"}
                          </span>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

                {books.length === 0 && (
                  <p className="text-gray-500 py-4">No books found.</p>
                )}

              </div>

            </div>

          </div>
        </div>

      </main>

    </div>
  );
};

export default AdminDashboard;