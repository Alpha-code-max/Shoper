"use client";
import { theme } from "@/app/design";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export const Input = (props: InputProps) => (
  <input {...props} className={theme.input} />
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}
export const Button = ({ variant = "primary", ...props }: ButtonProps) => (
  <button className={`${theme.buttonBase} ${theme.colors[variant]}`} {...props} />
);
