"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { useSearchParams } from "next/navigation";

const EmptyList = () => {
  const searchParams = useSearchParams();
  const search = searchParams.get("search");
  const category = searchParams.get("category");

  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-5">
      <h1 className="text-2xl font-semibold">No result found</h1>
      {search || category ? (
        <Button variant="outline" size="sm">
          <Link href="/camp">Clear filter</Link>
        </Button>
      ) : null}
    </div>
  );
};
export default EmptyList;
