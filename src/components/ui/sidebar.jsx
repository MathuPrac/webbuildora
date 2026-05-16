import * as React from "react";
import { cn } from "@/lib/utils";

const SidebarContext = React.createContext({});
export const useSidebar = () => React.useContext(SidebarContext);
export const SidebarProvider = ({ children, ...props }) => <SidebarContext.Provider value={{}} {...props}>{children}</SidebarContext.Provider>;
export const Sidebar = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("flex h-full flex-col bg-sidebar text-sidebar-foreground", className)} {...props}>{children}</div>
));
Sidebar.displayName = "Sidebar";
export const SidebarTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <button ref={ref} className={cn("p-2", className)} {...props} />
));
SidebarTrigger.displayName = "SidebarTrigger";
export const SidebarInset = React.forwardRef(({ className, ...props }, ref) => (
  <main ref={ref} className={cn("flex flex-1 flex-col", className)} {...props} />
));
SidebarInset.displayName = "SidebarInset";
export const SidebarHeader = ({ className, ...props }) => <div className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
export const SidebarFooter = ({ className, ...props }) => <div className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
export const SidebarContent = ({ className, ...props }) => <div className={cn("flex flex-1 flex-col gap-2 overflow-auto p-2", className)} {...props} />;
export const SidebarGroup = ({ className, ...props }) => <div className={cn("flex flex-col gap-1", className)} {...props} />;
export const SidebarGroupLabel = ({ className, ...props }) => <div className={cn("px-2 py-1 text-xs font-medium text-sidebar-foreground/70", className)} {...props} />;
export const SidebarGroupContent = ({ className, ...props }) => <div className={cn("flex flex-col gap-1", className)} {...props} />;
export const SidebarMenu = ({ className, ...props }) => <ul className={cn("flex flex-col gap-1", className)} {...props} />;
export const SidebarMenuItem = ({ className, ...props }) => <li className={className} {...props} />;
export const SidebarMenuButton = React.forwardRef(({ className, asChild, isActive, ...props }, ref) => (
  <button ref={ref} className={cn("flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-sidebar-accent", isActive && "bg-sidebar-accent", className)} {...props} />
));
SidebarMenuButton.displayName = "SidebarMenuButton";
export const SidebarRail = ({ className, ...props }) => <button className={cn("absolute inset-y-0 right-0 w-1 hover:bg-sidebar-border", className)} {...props} />;
export const SidebarSeparator = ({ className, ...props }) => <div className={cn("h-px bg-sidebar-border mx-2", className)} {...props} />;
export const SidebarMenuSub = ({ className, ...props }) => <ul className={cn("ml-4 flex flex-col gap-1", className)} {...props} />;
export const SidebarMenuSubItem = ({ ...props }) => <li {...props} />;
export const SidebarMenuSubButton = React.forwardRef(({ className, ...props }, ref) => (
  <a ref={ref} className={cn("flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-sidebar-accent", className)} {...props} />
));
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";
export const SidebarMenuAction = React.forwardRef(({ className, ...props }, ref) => (
  <button ref={ref} className={cn("ml-auto p-1", className)} {...props} />
));
SidebarMenuAction.displayName = "SidebarMenuAction";
export const SidebarMenuBadge = ({ className, ...props }) => <div className={cn("ml-auto text-xs", className)} {...props} />;
