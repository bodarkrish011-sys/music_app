import React from "react";
import { Link, Outlet } from "react-router";
import { Search, House, Settings2, PanelLeftOpen } from "lucide-react";
import MusicList from "../api/SongsApi.jsx";

// Layout: navbar + sidebar stay fixed, the page changes inside <Outlet />
const Dashboard = () => {
  return (
    <div className="lora-regular">
      <div className="navbar bg-base-100 shadow-none min-h-12 px-2 sm:px-4">
        <div className="flex-1 min-w-0">
          <Link
            to="/"
            className="btn btn-ghost text-xs sm:text-sm truncate max-w-full"
          >
            MUSIC_PLAYER
          </Link>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="flex gap-2 bg-gray-800/90 p-2 rounded-xl">
            <Search className="self-center size-4" />
            <input
              type="text"
              placeholder="Search"
              aria-label="Search"
              className="outline-none w-20 sm:w-40 md:w-auto"
            />
          </div>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-8 sm:w-10 rounded-full">
                <img
                  alt="User avatar"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-44 sm:w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li className="transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                <a>Settings</a>
              </li>
              <li className="transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                <a>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="drawer lg:drawer-open">
        <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content min-w-0">
          <label
            htmlFor="my-drawer-4"
            aria-label="open sidebar"
            className="btn btn-square btn-ghost drawer-button"
          >
            <PanelLeftOpen className="my-1.5 inline-block size-4" />
          </label>
          <div className="p-1">
            <Outlet />
          </div>
          <div>
            <MusicList />
          </div>
        </div>

        <div className="drawer-side is-drawer-close:overflow-visible">
          <label
            htmlFor="my-drawer-4"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
            {/* Sidebar content here */}
            <ul className="menu w-full grow">
              <li>
                <Link
                  to="/"
                  className="is-drawer-close:tooltip is-drawer-close:tooltip-right transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110"
                  data-tip="Homepage"
                >
                  <House className="my-1.5 inline-block size-4 " />
                  <span className="is-drawer-close:hidden ">Homepage</span>
                </Link>
              </li>

              <li>
                <button
                  className="is-drawer-close:tooltip is-drawer-close:tooltip-right transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110"
                  data-tip="Settings"
                >
                  <Settings2 className="my-1.5 inline-block size-4" />
                  <span className="is-drawer-close:hidden">Settings</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
