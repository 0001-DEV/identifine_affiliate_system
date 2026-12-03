"use client";

import React, { Suspense } from "react";
import { NeumorphicAuthScreen } from "@/components/NeumorphicAuthScreen";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[100dvh] bg-[#F0F1F4] flex items-center justify-center text-neutral-800 text-xs font-semibold">
          Loading...
        </div>
      }
    >
      <NeumorphicAuthScreen initialMode="REGISTER" />
    </Suspense>
  );
}
