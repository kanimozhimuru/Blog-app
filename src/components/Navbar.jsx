import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  BookOpen,
  UserCircle,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Create Post",
      path: "/create",
    },
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Profile",
      path: "/profile",
    },
  ];

  return (
    <nav
      className="
        sticky top-0 z-50
        bg-white dark:bg-slate-900
        shadow-lg border-b
        dark:border-slate-700
      "
    > 
      <div
        className="
          max-w-7xl mx-auto
          px-4 py-4
          flex items-center
          justify-between
        "
      >

        {/* Logo */}
        <div className="flex items-center gap-2">
          <BookOpen
            className="text-blue-600"
            size={28}
          />

          <h1
            className="
              text-2xl font-bold
              text-blue-600
            "
          >
            BlogSphere
          </h1>
        </div>


        {/* Desktop Navigation */}
        <div
          className="
            hidden md:flex
            items-center gap-4
          "
        >

          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `
                px-4 py-2 rounded-lg
                font-medium transition
                ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 dark:text-gray-200 hover:bg-blue-100 dark:hover:bg-slate-700"
                }
              `
              }
            >
              {link.name}
            </NavLink>
          ))}


          <ThemeToggle />


          <UserCircle
            size={32}
            className="
              text-blue-600 cursor-pointer
            "
          />

        </div>


        {/* Mobile Menu Button */}
        <button
          onClick={() =>
            setOpen(!open)
          }
          className="
            md:hidden
            text-gray-700
            dark:text-white
          "
        >

          {open ? (
            <X size={30}/>
          ) : (
            <Menu size={30}/>
          )}

        </button>

      </div>


      {/* Mobile Menu */}
      {open && (
        <div
          className="
            md:hidden
            bg-white dark:bg-slate-900
            px-4 pb-4
            space-y-3
          "
        >

          {links.map((link) => (

            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `
                block
                p-3 rounded-lg
                font-medium
                ${
                  isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 dark:text-gray-200 hover:bg-blue-100 dark:hover:bg-slate-700"
                }
              `
              }
            >
              {link.name}
            </NavLink>

          ))}


          <div className="pt-2">
            <ThemeToggle />
          </div>


          <div
            className="
              flex items-center gap-2
              text-blue-600
              pt-2
            "
          > 
          <div className="bg-white dark:bg-slate-800"></div>
            <UserCircle size={26}/>
            <span>
              My Profile
            </span>
          </div>

        </div>
      )}

    </nav>
  );
}