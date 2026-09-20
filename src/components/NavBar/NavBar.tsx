import { useSidebar } from "@/components/ui/sidebar"
import { BreadcrumbNav } from "@/components/BreadcrumbNav"
import { usePageStore } from "@/store/page.store"
import { ThemeToggle } from "./ThemeToggle"
import { Button } from "../ui/button"
import { PanelLeftIcon } from "lucide-react"

export function NavBar() {
  const { toggleSidebar } = useSidebar()
  const { title, subtitle } = usePageStore()

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 bg-muted/40 px-page backdrop-blur-md">
      <div className="flex items-center gap-4">

        <Button size={'icon'} className="bg-transparent text-foreground hover:bg-muted" onClick={() => toggleSidebar()} >
          <PanelLeftIcon />
        </Button>
        <div className="h-4 w-px bg-border hidden md:block" />
        {/* Desktop: Breadcrumbs | Mobile: Title */}
        <div className="hidden sm:block">
          <BreadcrumbNav />
        </div>
        <div className="sm:hidden flex flex-col">
          <span className="font-semibold text-sm leading-tight">{title}</span>
          {subtitle && <span className="text-[10px] text-muted-foreground leading-tight">{subtitle}</span>}
        </div>
      </div>

      <div className="ml-auto flex items-center space-x-4">
        <ThemeToggle />
      </div>
    </header>
  )
}
