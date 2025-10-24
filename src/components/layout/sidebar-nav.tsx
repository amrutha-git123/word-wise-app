"use client";

import {
  BookOpen,
  Bot,
  Gamepad2,
  Home,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";

const menuItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/conversation", label: "Conversation", icon: Bot },
  { href: "/dictionary", label: "Dictionary", icon: BookOpen },
  { href: "/games", label: "Games", icon: Gamepad2 },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="w-8 h-8" />
          <h1 className="text-xl font-headline font-semibold text-primary">
            LinguaBoost
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
                  className="font-body"
                  tooltip={item.label}
                  asChild
                >
                  <span>
                    <item.icon />
                    <span>{item.label}</span>
                  </span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
