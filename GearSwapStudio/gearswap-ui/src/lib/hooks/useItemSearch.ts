import { useState, useMemo } from 'react';
import { useGearStore } from '@/store/useGearStore';

const MAX_RESULTS = 80;

export function useItemSearch(slot: string) {
    const [search, setSearch] = useState("");
    const searchableItems = useGearStore((state) => state.searchableItems);
    const itemLongNames = useGearStore((state) => state.itemLongNames);

    const itemsForSlot = useMemo(() => searchableItems[slot] || [], [searchableItems, slot]);

    const matches = useMemo(() => {
        if (!search) return itemsForSlot;

        const lowerSearch = search.toLowerCase();
        return itemsForSlot.filter(item =>
            item.toLowerCase().includes(lowerSearch) ||
            itemLongNames[item]?.toLowerCase().includes(lowerSearch));
    }, [itemsForSlot, itemLongNames, search]);

    const filteredItems = useMemo(() => matches.slice(0, MAX_RESULTS), [matches]);

    return {
        search,
        setSearch,
        filteredItems,
        totalMatches: matches.length,
        hasItems: itemsForSlot.length > 0
    };
}
