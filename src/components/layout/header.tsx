"use client";

import { signOut } from "next-auth/react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "./sidebar";
import { Session } from "next-auth";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  user?: Session["user"];
}

export function Header({ user }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background px-4 md:px-6 shadow-sm">
      <div className="flex items-center gap-2">
        {/* Nút Mobile Trigger - Chỉ hiển thị trên sm/md, ẩn ở destop (md:hidden) */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger className="p-2 rounded-md hover:bg-muted outline-none focus:ring-2 focus:ring-ring">
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72">
              <Sidebar userRole={user?.role} onLinkClick={() => {}} />
            </SheetContent>
          </Sheet>
        </div>
        <div className="md:hidden font-semibold ml-2">Cổ Phục Huế</div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 mr-2">
          <span className="text-sm text-muted-foreground">{user?.email}</span>
          <Badge variant="secondary" className="font-normal text-xs">
            {user?.role}
          </Badge>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="relative h-9 w-9 rounded-full outline-none focus:ring-2 focus:ring-ring">
            <Avatar className="h-9 w-9 border">
              <AvatarFallback className="bg-primary/10 text-primary">
                {user?.name?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name}</p>
                <p className="text-xs leading-none text-muted-foreground mt-1">
                  {user?.role}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive cursor-pointer"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              Đăng xuất
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
