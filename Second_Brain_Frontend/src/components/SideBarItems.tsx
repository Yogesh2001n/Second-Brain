import type { ReactElement } from "react";

export function SideBarItem({
  text,
  icon,
  sideBarOpen,
}: {
  text: String;
  icon: ReactElement;
  sideBarOpen: boolean;
}) {
  return (
    <div className="h-12 w-full rounded-sm flex p-2 text-xl gap-2 p-3 text-gray-600 items-center cursor-pointer hover:bg-gray-200">
      {icon} {sideBarOpen && text}
    </div>
  );
}
