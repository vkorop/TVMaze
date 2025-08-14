import { Suspense } from "react";
import { Outlet } from "react-router-dom";

export default function DefaultLayout() {
  return (
    <div className="flex items-center justify-center p-4">
      <main className="max-w-2xl w-full">
        <Suspense fallback={<div>Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
