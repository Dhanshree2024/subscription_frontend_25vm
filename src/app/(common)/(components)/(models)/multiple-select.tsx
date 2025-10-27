"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "./utils";

type MultiSelectProps = {
  values: number[]; // selected ids
  options: { id: number; name: string }[];
  onChange: (selected: { id: number; name: string }[]) => void;
  placeholder?: string;
};

export function MultiSelect({ values, options, onChange, placeholder }: MultiSelectProps) {
  const handleValueChange = (val: string) => {
    const id = Number(val);
    const selectedOption = options.find(o => o.id === id);
    if (!selectedOption) return;

    if (values.includes(id)) {
      onChange(values.filter(v => v !== id).map(v => options.find(o => o.id === v)!));
    } else {
      onChange([...values.map(v => options.find(o => o.id === v)!), selectedOption]);
    }
  };

  return (
    <SelectPrimitive.Root value="" onValueChange={handleValueChange} multiple>
      <SelectPrimitive.Trigger
        className={cn(
          "border border-gray-300 rounded-md px-3 py-2 w-full flex items-center justify-between text-sm"
        )}
      >
        <SelectPrimitive.Value>
          {values.length > 0
            ? values.map(v => options.find(o => o.id === v)?.name).join(", ")
            : placeholder || "Select..."}
        </SelectPrimitive.Value>
        <SelectPrimitive.Icon>
          <ChevronDownIcon className="size-4 opacity-50" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          className="bg-white border border-gray-300 rounded-md shadow-md max-h-60 overflow-y-auto w-full z-[1000]"
          position="popper"
        >
          <SelectPrimitive.Viewport className="p-1">
            {options.map(option => {
              const selected = values.includes(option.id);
              return (
                <SelectPrimitive.Item
                  key={option.id}
                  value={option.id.toString()}
                  className="relative flex cursor-pointer items-center gap-2 py-1.5 px-2 text-sm hover:bg-gray-100 rounded"
                >
                  {/* Move check icon before the name */}
                  <span className="flex items-center justify-center w-5 h-5">
                    {selected && <CheckIcon className="size-4 text-blue-500" />}
                  </span>
                  <SelectPrimitive.ItemText>{option.name}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              );
            })}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
