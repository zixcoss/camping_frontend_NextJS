"use client";

import { useGetCampingListQuery } from "@/store/api/campingApi";
import { useSearchParams } from "next/navigation";
import {
  LayerGroup,
  LayersControl,
  Marker,
  Popup,
  TileLayer,
  Tooltip,
} from "react-leaflet";

const Layer = () => {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || null;
  const category = searchParams.get("category") || null;
  const { data } = useGetCampingListQuery({ search, category });
  const campings = data?.landmarks || [];

  return (
    <LayersControl>
      <LayersControl.BaseLayer name="OSM" checked>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
      </LayersControl.BaseLayer>
      <LayersControl.BaseLayer name="Sattellite">
        <TileLayer
          attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
      </LayersControl.BaseLayer>

      <LayersControl.Overlay name="Landmark" checked>
        <LayerGroup>
          {campings?.map((item) => {
            return (
              <Marker key={item.code} position={[item?.lat, item?.lng]}>
                <Popup>
                  <div className="text-center">
                    <p className="text-xl font-semibold">{item.title}</p>
                    {item.imageUrl && (
                      <img
                        className="max-w-75 rounded-xl"
                        src={item.imageUrl}
                        alt={item.title}
                      />
                    )}
                  </div>
                </Popup>
                <Tooltip>{item.title}</Tooltip>
              </Marker>
            );
          })}
        </LayerGroup>
      </LayersControl.Overlay>
    </LayersControl>
  );
};
export default Layer;
