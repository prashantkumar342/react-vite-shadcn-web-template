import { usePageStore } from "@/store/page.store";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PageHeader() {
  const { title, subtitle, rightAccessory } = usePageStore();

  if (!title) return null;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-page py-header gap-header border-b">
      <div className="flex flex-col w-full sm:w-auto">
        <div className="flex items-center justify-between w-full sm:hidden mb-1">
          <BreadcrumbNav />
          {rightAccessory && rightAccessory.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="h-8 w-8" />}>
                <MoreVertical className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {rightAccessory.map((item, index) => (
                  <DropdownMenuItem key={index} onClick={item.OnClick} className={cn("gap-2", item.ClassName)}>
                    {item.Icon}
                    <span>{item.buttonName}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
        <h1 className="text-page-title hidden sm:block">{title}</h1>
        {subtitle && <p className="text-page-subtitle hidden sm:block">{subtitle}</p>}
      </div>
      
      {rightAccessory && rightAccessory.length > 0 && (
        <div className="hidden sm:flex items-center gap-2">
          {rightAccessory.map((item, index) => (
            <Button
              key={index}
              variant="outline"
              size={item.Size || "sm"}
              onClick={item.OnClick}
              className={cn("gap-2", item.ClassName)}
            >
              {item.Icon}
              {item.buttonName}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
