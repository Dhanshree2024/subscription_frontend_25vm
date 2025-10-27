'use client';
import React from 'react';
import { Button } from '@/app/(common)/(components)/(models)/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/app/(common)/(components)/(models)/dropdown-menu';
import { Checkbox } from '@/app/(common)/(components)/(models)/checkbox';
import { ChevronDown } from 'lucide-react';

interface CommonFilterDropdownProps {
    label?: string;
    options?: string[];
    value?: string;
    onChange?: (newValue: string) => void;
    widthClass?: string; // e.g. w-32, w-40, etc.
}

const CommonFilterDropdown: React.FC<CommonFilterDropdownProps> = ({
    label,
    options,
    value,
    onChange,
    widthClass = 'w-40',
}) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className={`${widthClass} h-10 justify-between border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-left font-normal bg-white hover:bg-gray-50`}
                >
                    <span className="text-sm text-gray-700 truncate">
                        {value || label}
                    </span>
                    <ChevronDown className="h-4 w-4 text-gray-500 shrink-0" />
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className={`${widthClass} border border-gray-300 shadow-md rounded-md bg-white`}>
                {options && options?.map((option) => (
                    <div
                        key={option}
                        className="flex items-center px-3 py-1.5 hover:bg-gray-100 cursor-pointer space-x-2"
                        onClick={() => onChange(option)}
                    >
                        <Checkbox checked={value === option} className="border-gray-400" />
                        <span className="text-sm text-gray-800">
                            {option === 'All' ? `All ${label}` : option}
                        </span>
                    </div>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default CommonFilterDropdown;
