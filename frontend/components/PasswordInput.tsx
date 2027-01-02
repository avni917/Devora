"use client";
import { useState } from "react";
type PasswordInputProps = {
  id: string;
  placeholder: string;
  className?: string;
};
export default function PasswordInput({
  id,
  placeholder,
  className = "",
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        className={`h-11 w-full rounded-lg border border-[#D0CACE] bg-white px-4 pr-12 text-sm outline-none focus:border-black ${className}`}/>
      <button
        type="button"
        onClick={() => setShowPassword((previous) => !previous)}
        aria-label={showPassword ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center text-[#656168] hover:text-black">
        <span className="material-symbols-outlined text-xl">
          {showPassword ? "visibility_off" : "visibility"}
        </span>
      </button>
    </div>
  );
}