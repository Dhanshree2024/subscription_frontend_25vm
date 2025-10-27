import React from "react";
import { TableHead } from "./table";
import { Button } from "./button";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { SortDirection } from "../hooks/userSorting";
import { cn } from "./utils";

interface SortableTableHeaderProps {
  title?: string;
  field?: string;
  sortKey?: string;
  currentSort?: { field: string; direction: SortDirection } | null;
  onSort?: (field: string) => void;
  className?: string;
  align?: "left" | "center" | "right";
  children?: React.ReactNode;
}

export function SortableTableHeader({
  title,
  field,
  sortKey,
  currentSort,
  onSort,
  className,
  align = "left",
  children,
}: SortableTableHeaderProps) {
  const sortField = sortKey || field;
  const isActive = currentSort?.field === sortField;
  const direction = isActive ? currentSort?.direction : null;

  const getSortIcon = () => {
    if (!isActive || direction === null) {
      return <ArrowUpDown className="h-4 w-4 opacity-50 transition-opacity" />;
    }
    
    if (direction === 'asc') {
      return <ArrowUp className="h-4 w-4 text-primary transition-colors" />;
    }
    
    return <ArrowDown className="h-4 w-4 text-primary transition-colors" />;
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

  const getContentAlignment = () => {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      default:
        return "text-left";
    }
  };

  const displayText = children || title;
  
  return (
    <TableHead className={cn("p-0 sortable-table-header", className)}>
      <Button
        variant="ghost"
        onClick={() => onSort && onSort(sortField || "")}
        className={cn(
          "sortable-header-button",
          "h-full w-full px-4 py-3 font-medium text-sm",
          "hover:bg-primary hover:text-white",
          "focus:bg-primary focus:text-white",
          "border-0 rounded-none",
          "flex items-center gap-2 transition-all duration-200",
          getTextAlignment(),
          isActive && "text-primary"
        )}
      >
        <span className={cn("sortable-header-text flex-1", getContentAlignment())}>
          {displayText}
        </span>
        <span className="sort-arrow min-w-4 flex items-center justify-center">
          {getSortIcon()}
        </span>
      </Button>
    </TableHead>
  );
}

// Regular non-sortable table header for consistency
interface RegularTableHeaderProps {
  title?: string;
  className?: string;
  align?: "left" | "center" | "right";
  children?: React.ReactNode;
}

export function RegularTableHeader({
  title,
  className,
  align = "left",
  children,
}: RegularTableHeaderProps) {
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

  const displayText = children || title;

  return (
    <TableHead className={cn(
      "font-medium text-sm px-4 py-3",
      "text-foreground",
      "border-0",
      getAlignment(), 
      className
    )}>
      <div className="flex items-center h-full">
        {displayText}
      </div>
    </TableHead>
  );
}