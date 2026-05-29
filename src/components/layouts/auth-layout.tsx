import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="flex flex-col h-screen items-center justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 bg-background" >
      <div className="mx-auto w-full max-w-sm lg:w-96">
        {/* Auth Views (LoginCard, RegisterCard) render inside here */}
        <Outlet />
      </div>
    </div >

  );
}