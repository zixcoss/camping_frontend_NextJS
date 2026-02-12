import { InputsCamping } from "@/types/CampingType";
import dynamic from "next/dynamic";
import { FieldErrors, UseFormRegister, UseFormSetValue } from "react-hook-form";

const ClientMainMap = dynamic(() => import("./ClientMainMap"), {
  ssr: false,
});

type Props = {
  register?: UseFormRegister<InputsCamping>;
  location?: { lat: number; lng: number };
  setValue?: UseFormSetValue<InputsCamping>;
  isScrollZoom?: boolean;
  disable?: boolean;
  errors?: FieldErrors<InputsCamping>;
};

const MainMap = ({
  register,
  location,
  setValue,
  isScrollZoom,
  errors,
}: Props) => {
  return (
    <ClientMainMap
      register={register}
      location={location}
      setValue={setValue}
      isScrollZoom={isScrollZoom}
      errors={errors}
    />
  );
};
export default MainMap;
