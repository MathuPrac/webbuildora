import * as React from "react";
import { cn } from "@/lib/utils";

export const ResizablePanelGroup = ({ className, children, ...props }) => (
  <div className={cn("flex h-full w-full", className)} {...props}>{children}</div>
);
export const ResizablePanel = ({ className, children, ...props }) => (
  <div className={cn("flex-1 overflow-hidden", className)} {...props}>{children}</div>
);
export const ResizableHandle = ({ className, ...props }) => (
  <div className={cn("w-1 bg-border hover:bg-primary/40 cursor-col-resize transition-colors", className)} {...props} />
);
