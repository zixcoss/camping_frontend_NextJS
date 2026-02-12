"use client";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import Layer from "./Layer";
import { Center } from "@/types/CampingType";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

type Props = {
  center?: Center;
};

const MyCenter = ({ center }: Props) => {
  const map = useMap();
  if (!center) {
    return null;
  }

  map.flyTo(center);

  return null;
};

const ClientMapHome = ({ center }: Props) => {
  return (
    <div>
      <MapContainer
        className="h-125 w-100% z-0 rounded-md"
        center={[13, 100]}
        zoom={6}
        scrollWheelZoom={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Layer />
        <MyCenter center={center} />
      </MapContainer>
    </div>
  );
};
export default ClientMapHome;
