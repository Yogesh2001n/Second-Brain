import { useState } from "react";

import { SideBarIcon } from "../icons/SideBarIcon";
import { SideBarItem } from "./SideBarItems";

import { TwitterIcon } from "../icons/TwitterIcon";
import { YouTubeIcon } from "../icons/YoutubeIcon";

export function SideBar() {
  const [sideBarOpen, setSideBarOpen] = useState(true);
  return (
    <div
      className={`relative shadow-md border-2 flex flex-col border-gray-200 h-screen shadow-md ease-in-out duration-300 px-3 p-2 ${
        sideBarOpen ? "w-96" : "w-18"
      }`}
    >
      <div
        className="right-0 text-purple-600 flex ml-1 top-0 aboslute cursor-pointer"
        onClick={() => setSideBarOpen(!sideBarOpen)}
      >
        <SideBarIcon size="xl" />
      </div>
      <div className="flex flex-col mt-6">
        <SideBarItem
          sideBarOpen={sideBarOpen}
          icon={<TwitterIcon />}
          text={"Twitter"}
        />
        <SideBarItem
          sideBarOpen={sideBarOpen}
          icon={<YouTubeIcon />}
          text={"Videos"}
        />
      </div>
    </div>
  );
}
