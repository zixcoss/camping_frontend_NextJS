"use client";
import { InputsCamping } from "@/types/CampingType";
import { LatLng, LatLngExpression } from "leaflet";
import { FieldErrors, UseFormRegister, UseFormSetValue } from "react-hook-form";
import {
  MapContainer,
  Marker,
  Popup,
  useMapEvents,
  TileLayer,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import { useState } from "react";

type Props = {
  register?: UseFormRegister<InputsCamping>;
  location?: { lat: number; lng: number } | null;
  setValue?: UseFormSetValue<InputsCamping>;
  isScrollZoom?: boolean;
  errors?: FieldErrors<InputsCamping>;
};

const DEFAULT_LOCATION: LatLngExpression = JSON.parse(
  process.env.NEXT_PUBLIC_DEFAULT_LOCATION as string
);

function LocationMarker({
  position,
  setPosition,
  setValue,
}: {
  position: LatLng | null;
  setPosition: (position: LatLng | null) => void;
  setValue?: UseFormSetValue<InputsCamping>;
}) {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng);
      if (setValue) {
        setValue("lat", e.latlng.lat);
        setValue("lng", e.latlng.lng);
      }
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>You are here</Popup>
    </Marker>
  );
}

const ClientMainMap = ({
  register,
  location,
  setValue,
  isScrollZoom,
  errors,
}: Props) => {
  const [position, setPosition] = useState<LatLng | null>(null);

  return (
    <div>
      {register && (
        <>
          <input hidden {...register("lat", { valueAsNumber: true })} />
          <input hidden {...register("lng", { valueAsNumber: true })} />
        </>
      )}
      <h1 className="font-semibold mt-4">Location</h1>
      {errors && (
        <p className="text-sm text-red-500 mt-1">
          {(errors.lat?.message || errors.lng?.message) &&
            "***location is require."}
        </p>
      )}
      <MapContainer
        className="h-[50vh] rounded-md z-0"
        center={location || DEFAULT_LOCATION}
        zoom={7}
        scrollWheelZoom={isScrollZoom}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {location && location.lat && location.lng && (
          <Marker position={location}></Marker>
        )}

        <LocationMarker
          position={position}
          setPosition={setPosition}
          setValue={setValue}
        />
      </MapContainer>
    </div>
  );
};

export default ClientMainMap;
