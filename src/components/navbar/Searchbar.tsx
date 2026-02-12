"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { ChangeEvent } from "react";
import { Input } from "../ui/input";
import { useDebouncedCallback } from "use-debounce";

const Searchbar = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const updateSearch = useDebouncedCallback((value: string) => {
    console.log(value);
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    router.replace(`${pathname}?${params.toString()}`);
  }, 500);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    updateSearch(e.target.value);
  };

  return (
    <Input
      onChange={handleSearch}
      type="text"
      placeholder="Search..."
      className="max-w-xs"
    />
  );
};
export default Searchbar;
