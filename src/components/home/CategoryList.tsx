"use client";

import { categories } from "@/utils/categories";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function CategoryList() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const handleFilter = (category: string) => {
    // console.log("Pathname:", pathname);
    console.log("Filter by category:", category);
    const params = new URLSearchParams(searchParams);
    const c = searchParams.get("category") || "";
    if (c === category) {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    // console.log("Updated Params:", params.toString());
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex justify-between">
      {categories.map((item) => {
        return (
          <button
            onClick={() => handleFilter(item.label)}
            key={item.label}
            className="flex flex-col items-center cursor-pointer hover:text-blue-800"
          >
            <item.icon />
            <p className="capitalize font-semibold m-2">{item.label}</p>
          </button>
        );
      })}
    </div>
  );
}
export default CategoryList;
