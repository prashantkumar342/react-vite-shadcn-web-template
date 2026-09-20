import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { NavBar } from "@/components/NavBar/NavBar";
import PageLayout from "./PageLayout";

export default function HomeLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="flex flex-col">
          <NavBar />
          <main className="flex-1 flex flex-col ">
            <PageLayout />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
