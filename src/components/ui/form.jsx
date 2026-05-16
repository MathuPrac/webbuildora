import * as React from "react";
// Form primitives — install react-hook-form if needed
export const Form = ({ children, ...props }) => <form {...props}>{children}</form>;
export const FormItem = ({ children, className }) => <div className={className}>{children}</div>;
export const FormLabel = ({ children, className }) => <label className={className}>{children}</label>;
export const FormControl = ({ children }) => <>{children}</>;
export const FormDescription = ({ children, className }) => <p className={className}>{children}</p>;
export const FormMessage = ({ children, className }) => <p className={className}>{children}</p>;
export const FormField = ({ render, ...props }) => render({ field: props });
