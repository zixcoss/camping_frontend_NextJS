"use client";
import MapHome from "../map/MapHome";
import CampingList from "./CampingList";
import CategoryList from "./CategoryList";

type Props = {};

function CampingContainer({}: Props) {

  return (
    <div>
      <CategoryList />
      <MapHome />
      <CampingList />
    </div>
  );
}

export default CampingContainer;
