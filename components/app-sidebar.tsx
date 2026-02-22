"use client";

import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { usePathname, useRouter } from "next/navigation";
import { persistor } from "@/store/store";
import { useDispatch } from "react-redux";
import { logoutUser } from "@/store/authSlice";
import navigationRoutes from "@/utils/navigationRoutes";
import { MdDashboard } from "react-icons/md";
import { RiHospitalFill } from "react-icons/ri";
import { FaUser, FaMoneyBillTrendUp } from "react-icons/fa6";
import { MdNaturePeople } from "react-icons/md";
import { IoReceiptSharp } from "react-icons/io5";
import { HiMiniCalendar } from "react-icons/hi2";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const router = useRouter();

  const dispatch = useDispatch();

  const data = {
    navMain: [
      {
        title: "Dashboard",
        url: navigationRoutes.dashboard,
        icon: <MdDashboard size={20} />,
        isActive: pathname === navigationRoutes.dashboard,
      },
      {
        title: "Hospitals",
        url: navigationRoutes.hospitals,
        icon: <RiHospitalFill size={20} />,
        isActive: pathname === navigationRoutes.hospitals,
      },
      {
        title: "Carers",
        url: navigationRoutes.users,
        icon: <FaUser size={20} />,
        isActive: pathname === navigationRoutes.users,
      },
       {
        title: "Appointments",
        url: navigationRoutes.appointments,
        icon: <HiMiniCalendar size={20} />,
        isActive: pathname === navigationRoutes.appointments,
      },
      {
        title: "Patients",
        url: navigationRoutes.patients,
        icon: <MdNaturePeople size={20} />,
        isActive: pathname === navigationRoutes.patients,
      },
      {
        title: "Transactions",
        url: navigationRoutes.transactions,
        icon: <FaMoneyBillTrendUp size={20} />,
        isActive: pathname === navigationRoutes.transactions,
      },
      {
        title: "Invoices",
        url: navigationRoutes.invoices,
        icon: <IoReceiptSharp size={20} />,
        isActive: pathname === navigationRoutes.invoices,
      },
    ],
  };

  const handleLogout = () => {
    localStorage.clear();
    persistor.purge();
    dispatch(logoutUser());
    router.push("/");
  };

  return (
    <Sidebar collapsible="icon" {...props} className="bg-[#513A85]">
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser handleLogout={handleLogout} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}