
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Users,
  ShoppingBag,
  Store,
  BarChart3,
  Settings,
  X,
  Menu,
  LogOut,
} from "lucide-react";

const AdminSidebar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
    },
    {
      name: "Manage Books",
      path: "/admin-books",
      icon: BookOpen,
    },
    {
      name: "Manage Users",
      path: "/admin-users",
      icon: Users,
    },
    
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 bg-[#292929] text-white p-3 rounded-lg shadow-lg"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-72
          bg-[#292929] text-white
          flex flex-col
          overflow-y-auto
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >

        {/* Logo */}
        <div className="p-6 flex items-center justify-between border-b border-gray-700">

          <div>
            <h1 className="text-2xl font-bold text-[#F4C430]">
              BookStore
            </h1>

            <p className="text-xs text-gray-400 mt-1">
              Admin Panel
            </p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="lg:hidden"
          >
            <X size={24} />
          </button>

        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">

          {menuItems.map((item, index) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={index}
                to={item.path}
                end={item.path === "/admin"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? "bg-[#F4C430] text-[#292929] font-semibold"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`
                }
              >

                <Icon size={20} />

                <span>{item.name}</span>

              </NavLink>
            );

          })}

        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700">

          <button
            onClick={() => {
              // Add your logout functionality here
            }}
            className="flex items-center gap-4 w-full px-4 py-3 rounded-xl text-gray-300 hover:bg-red-500 hover:text-white transition"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>

        </div>

      </aside>
    </>
  );
};

export default AdminSidebar;