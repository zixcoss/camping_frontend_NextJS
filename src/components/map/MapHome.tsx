"use client";
import { useGetCampingListQuery } from "@/store/api/campingApi";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";

const ClientMapHome = dynamic(() => import("./ClientMap"), {
  ssr: false,
});

const MapHome = () => {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || null;
  const category = searchParams.get("category") || null;
  const { data } = useGetCampingListQuery({ search, category });
  const center = data?.center;

  return (
    <div>
      <ClientMapHome center={center} />
    </div>
  );
};
export default MapHome;
