"use client";

import { useGetCampingListQuery } from "@/store/api/campingApi";
import CampingCard from "../card/CampingCard";
import EmptyList from "./EmptyList";
import { useSearchParams } from "next/navigation";

const CampingList = () => {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || null;
  const category = searchParams.get("category") || null;
  const { data, isLoading } = useGetCampingListQuery({ search, category });
  const campings = data?.landmarks;

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!campings || campings.length === 0) {
    return <EmptyList />;
  }

  return (
    <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-4">
      {campings.map((item) => {
        return <CampingCard key={item.code} camping={item} />;
      })}
    </section>
  );
};
export default CampingList;
