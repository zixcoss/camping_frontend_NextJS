"use client";

import Breadcrums from "@/components/camping/Breadcrums";
import Description from "@/components/camping/Description";
import ImageContainer from "@/components/camping/ImageContainer";
import MainMap from "@/components/map/MainMap";
import { useGetCampingQuery } from "@/store/api/campingApi";
import { useParams } from "next/navigation";

function CampingDetailPage() {
  const param = useParams<{ code: string }>();
  const campingCode = param.code;
  const { data } = useGetCampingQuery(campingCode);

  return (
    <div>
      <Breadcrums name={data?.title} url="/camp" />

      <header className="flex items-center justify-between mt-2">
        <h1 className="text-4xl font-bold">{data?.title}</h1>
        <div className="flex gap-4">
          <p>share</p>
          <p>favorite</p>
        </div>
      </header>

      <ImageContainer image={data?.imageUrl} name={data?.title} />

      <section className="lg:grid lg:grid-cols-12 gap-x-12 mt-12">
        <div className="lg:col-span-8">
          <Description text={data?.description} />
          {data && data.lat && data.lng && (
            <MainMap
              location={{ lat: data.lat, lng: data.lng }}
              isScrollZoom={true}
            />
          )}
        </div>
        {/* <div className="lg:col-span-4 flex flex-col items-center">
          <BookingContainer campingCode={camping?.code} price={camping?.price}/>
        </div> */}
      </section>
    </div>
  );
}
export default CampingDetailPage;
