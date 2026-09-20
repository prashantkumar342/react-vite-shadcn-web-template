import { Outlet } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader/PageHeader";

export default function PageLayout() {
  return (
    <div className="flex-1 flex flex-col w-full h-full ">
      <PageHeader />
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
