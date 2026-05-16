import * as React from "react";
import { cn } from "@/lib/utils";
// Drawer — install vaul if needed
export const Drawer = ({ children }) => <>{children}</>;
export const DrawerTrigger = ({ children }) => <>{children}</>;
export const DrawerPortal = ({ children }) => <>{children}</>;
export const DrawerClose = ({ children }) => <>{children}</>;
export const DrawerOverlay = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("fixed inset-0 z-50 bg-black/80", className)} {...props} />
));
DrawerOverlay.displayName = "DrawerOverlay";
export const DrawerContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border bg-background", className)} {...props}>{children}</div>
));
DrawerContent.displayName = "DrawerContent";
export const DrawerHeader = ({ className, ...props }) => <div className={cn("grid gap-1.5 p-4 text-center sm:text-left", className)} {...props} />;
export const DrawerFooter = ({ className, ...props }) => <div className={cn("mt-auto flex flex-col gap-2 p-4", className)} {...props} />;
export const DrawerTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h2 ref={ref} className={cn("text-lg font-semibold leading-none tracking-tight", className)} {...props} />
));
DrawerTitle.displayName = "DrawerTitle";
export const DrawerDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
DrawerDescription.displayName = "DrawerDescription";
