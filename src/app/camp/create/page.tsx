"use client";

import { InputsCamping } from "@/types/CampingType";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { campingSchema } from "@/utils/schemas";
import FormInput from "@/components/form/FormInput";
import TextAreaInput from "@/components/form/TextAreaInput";
import CategoryInput from "@/components/form/CategoryInput";
import MainMap from "@/components/map/MainMap";
import ButtonSubmit from "@/components/form/ButtonSubmit";
import { useCreateCampingMutation } from "@/store/api/campingApi";
import { createAlert } from "@/components/alert/createAlert";
import FormUploadImage from "@/components/form/FormUploadImage";

const CreateCampingPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset,
    control,
    watch,
  } = useForm<InputsCamping>({
    resolver: zodResolver(campingSchema),
    defaultValues: {
      title: "",
      category: "",
      description: "",
      image: "",
      lat: 13,
      lng: 100,
      price: 1,
    },
  });

  const [createCamping] = useCreateCampingMutation();

  const onSubmit = async (data: InputsCamping) => {
    try {
      const res = await createCamping(data).unwrap();
      console.log(res);
      reset();
      createAlert("success", "SUCCESS", res.message);
    } catch (err: any) {
      createAlert("error", "FAIL", err.data.message);
      console.log(err);
    }
  };

  return (
    <section>
      <h1 className="capitalize text-2xl font-semibold mb-4">create profile</h1>
      <div className="border p-8 rounded-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <FormInput<InputsCamping>
              register={register}
              label={"title"}
              type="text"
              errors={errors}
              disable={false}
            />
            <FormInput<InputsCamping>
              register={register}
              label={"price"}
              type="number"
              errors={errors}
              disable={false}
            />
            <TextAreaInput
              register={register}
              label={"description"}
              errors={errors}
              disable={false}
            />
            <div className="flex flex-col gap-3">
              <CategoryInput
                label="category"
                control={control}
                disable={false}
              />
              <FormUploadImage
                setValue={setValue}
                watch={watch}
                disable={false}
              />
            </div>
          </div>
          <MainMap
            register={register}
            setValue={setValue}
            isScrollZoom={true}
            errors={errors}
          />
          <ButtonSubmit text="create camping" isPending={isSubmitting} />
        </form>
      </div>
    </section>
  );
};
export default CreateCampingPage;
