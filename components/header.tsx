"use client";

import React from "react";
import { Card } from "@heroui/react";
import { SidebarTrigger, useSidebar } from "./ui/sidebar";
import { Separator } from "./ui/separator";
// import { useSelector } from "react-redux";
// import { RootState } from "@/store/store";

export default function HeaderSection() {
  const { isMobile } = useSidebar();

  // const user = useSelector((state: RootState) => state.auth.userData);

  return (
    <div className="flex items-center gap-2 px-4 pt-4 w-full">
      {isMobile && (
        <>
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
        </>
      )}

      <Card className="w-full bg-[#FCFCFC] shadow-none   border border-black/10 p-2">
        <div className="flex w-full justify-between items-center">
          <div className="flex items-center gap-4">
            <p className=" text-xl">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                // year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className=" text-xl">
              {new Date().toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "numeric",
              })}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!isMobile && (
              <>
                <div className="flex justify-center items-center w-8 h-8 rounded-full bg-[#56CB90] text-white">
                  A
                </div>

                <div className="hidden lg:block">
                  <p className="text-xl">
                    {/* Welcome, {user?.username} */}
                    Welcome, Admin
                  </p>
                  {/* <p className="text-xs">{user?.email}</p> */}
                </div>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
