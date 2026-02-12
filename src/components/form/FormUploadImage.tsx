"use client";
import { InputsCamping } from "@/types/CampingType";
import { Label } from "@radix-ui/react-dropdown-menu";
import { UseFormSetValue, UseFormWatch } from "react-hook-form";
import { Input } from "../ui/input";
import { LoaderCircle } from "lucide-react";
import React from "react";
import { resizeFile } from "@/utils/resizeImage";
import { useUploadImageMutation } from "@/store/api/campingApi";

type Props = {
  setValue: UseFormSetValue<InputsCamping>;
  watch: UseFormWatch<InputsCamping>;
  disable?: boolean;
};

const FormUploadImage = ({ setValue, watch, disable }: Props) => {
  const [uploadImage, { isLoading }] = useUploadImageMutation();
  const imageValue = watch("image");

  async function handleOnChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) return;
    const file = e.target.files[0];
    try {
      const resizeImage = await resizeFile(file);
      const form = new FormData();
      if (!(resizeImage instanceof Blob)) return;
      form.append("file", resizeImage);
      const res = await uploadImage(form).unwrap();
      setValue("image", res.data);
      console.log("Response : ", res.data);
    } catch (err) {
      console.log("Error : ", err);
    }
  }

  return (
    <div>
      <Label className="capitalize font-semibold">upload image</Label>
      <div className="flex items-center gap-2">
        <Input type="file" onChange={handleOnChange} disabled={disable} />
        {isLoading && <LoaderCircle className="animate-spin" />}
      </div>
      {imageValue && (
        <img
          src={imageValue.secureUrl}
          className="w-30 h-30 object-cover mt-2 rounded-xl"
        />
      )}
    </div>
  );
};
export default FormUploadImage;
