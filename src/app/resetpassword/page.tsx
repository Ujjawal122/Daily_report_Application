import { Suspense } from "react";
import ResetPasswordClient from "@/components/resetPassword";

export default function Page() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <ResetPasswordClient />
    </Suspense>
  );
}
