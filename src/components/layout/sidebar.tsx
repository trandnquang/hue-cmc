"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PackageSearch,
  Users,
  FileBox,
  Settings,
  BarChart,
  Grid,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  userRole?: string;
  onLinkClick?: () => void;
}

export function Sidebar({ userRole, onLinkClick }: SidebarProps) {
  const pathname = usePathname();

  const routes = [
    {
      label: "Tổng quan",
      icon: LayoutDashboard,
      href: "/dashboard",
      roles: ["ROLE_MANAGER", "ROLE_RECEPTIONIST", "ROLE_WAREHOUSE"],
    },
    {
      label: "Phiếu Thuê",
      icon: FileBox,
      href: "/rentals",
      roles: ["ROLE_MANAGER", "ROLE_RECEPTIONIST"],
    },
    {
      label: "Kho Trang Phục",
      icon: PackageSearch,
      href: "/inventory",
      roles: ["ROLE_MANAGER", "ROLE_RECEPTIONIST", "ROLE_WAREHOUSE"],
    },
    {
      label: "Khách Hàng",
      icon: Users,
      href: "/customers",
      roles: ["ROLE_MANAGER", "ROLE_RECEPTIONIST"],
    },
    {
      label: "Danh Mục Mẫu/Loại",
      icon: Grid,
      href: "/categories",
      roles: ["ROLE_MANAGER"],
    },
    {
      label: "Báo Cáo",
      icon: BarChart,
      href: "/reports",
      roles: ["ROLE_MANAGER"],
    },
    {
      label: "Cấu Hình",
      icon: Settings,
      href: "/settings",
      roles: ["ROLE_MANAGER"],
    },
  ];

  // Lọc routes theo quyền
  const filteredRoutes = routes.filter((route) => {
    if (!userRole) return false;
    return route.roles.includes(userRole);
  });

  return (
    <div className="flex h-full flex-col py-4">
      <div className="px-3 py-2">
        <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
          Cổ Phục Huế
        </h2>
        <div className="space-y-1">
          {filteredRoutes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              onClick={onLinkClick}
              className={cn(
                "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-primary",
                pathname === route.href || pathname.startsWith(`${route.href}/`)
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              <route.icon className="mr-2 h-4 w-4" />
              {route.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
