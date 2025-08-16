import React from "react";

const Sidebar = () => {
  const sidebarMenu = ['Boards','Members','Workspace Settings','Table','Calendar']
  return <div className={`p-3 w-[300px] sidebar border-r-2`}>
    {sidebarMenu.map((item)=><div key={item} className="mt-10 flex justify-evenly gap-20 cursor-pointer text-[1.25rem]">{item}</div>)}
  </div>;
};

export default Sidebar;