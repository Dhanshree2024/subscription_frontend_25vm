import { useState, useEffect } from "react";

import {
    Command,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandItem
} from '@/app/(common)/(components)/(models)/command'

import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from '@/app/(common)/(components)/(models)/popover'

import { Button } from '@/app/(common)/(components)/(models)/button'

interface Item {
    id: number;
    name: string;
}

interface SearchableDropdownProps {
    apiFetch: (search?: string) => Promise<Item[]>; // API to get filtered data
    placeholder?: string;
    onSelect: (item: Item) => void;
}

export function SearchableDropdown({
    apiFetch,
    placeholder = "Select...",
    onSelect
}: SearchableDropdownProps) {
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState<Item[]>([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchItems = async () => {
            setLoading(true);
            const result = await apiFetch(query);
            setItems(result);
            setLoading(false);
        };

        // Only fetch if query exists or first load
        fetchItems();
    }, [query]);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                    {query || placeholder}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0">
                <Command>
                    <CommandInput
                        placeholder={`Search ${placeholder}`}
                        value={query}
                        onValueChange={(value) => setQuery(value)}
                    />
                    <CommandList>
                        {loading && <div className="p-2">Loading...</div>}
                        {items.length === 0 && !loading && <CommandEmpty>No results</CommandEmpty>}
                        {items.map((item) => (
                            <CommandItem
                                key={item.id}
                                onSelect={() => {
                                    onSelect(item);
                                    setQuery(item.name);
                                    setOpen(false);
                                }}
                            >
                                {item.name}
                            </CommandItem>
                        ))}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}