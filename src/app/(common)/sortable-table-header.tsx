import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { TableHead } from "./(components)/(models)/table";
import { Button } from "./(components)/(models)/button";
import { SortDirection } from "../(modules)/asset-setup/hooks/useSorting";
import { cn } from "./utils/utils";

interface SortableTableHeaderProps {
  title: string;
  field: string;
  sortField?: string;
  sortDirection?: SortDirection;
  onSort: (key: string) => void;
  className?: string;
  align?: "left" | "center" | "right";
}

export function SortableTableHeader({
  title,
  field,
  sortField,
  sortDirection,
  onSort,
  className,
  align = "left",
}: SortableTableHeaderProps) {
  const isActive = sortField === field;
  const direction = isActive ? sortDirection : null;

  const getSortIcon = () => {
    if (!isActive || direction === null) {
      return <ArrowUpDown className="h-4 w-4 opacity-50" />;
    }

    if (direction === "asc") {
      return <ArrowUp className="h-4 w-4 text-primary" />;
    }

    return <ArrowDown className="h-4 w-4 text-primary" />;
  };

  const getTextAlignment = () => {
    switch (align) {
      case "center":
        return "justify-center";
      case "right":
        return "justify-end";
      default:
        return "justify-start";
    }
  };

  return (
    <TableHead className={cn("p-0", className)}>
      <Button
        variant="ghost"
        onClick={() => onSort(field)}
        className={cn(
          "h-full w-full px-4 py-3 font-medium",
          "hover:bg-transparent hover:text-foreground",
          "focus:bg-transparent focus:text-foreground",
          "table-header-btn flex items-center gap-2",
          getTextAlignment(),
          isActive && "text-primary"
        )}
      >
        <span className="flex-1 text-left">{title}</span>
        {getSortIcon()}
      </Button>
    </TableHead>
  );
}

// Regular non-sortable table header for consistency
export function RegularTableHeader({
  children,
  className,
  align = "left",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
}) {
  const getAlignment = () => {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      default:
        return "text-left";
    }
  };

  return (
    <TableHead className={cn("font-medium", getAlignment(), className)}>
      {children}
    </TableHead>
  );
}
