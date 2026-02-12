"use client";
import { createAlert } from "@/components/alert/createAlert";
import Breadcrums from "@/components/camping/Breadcrums";
import ButtonSubmit from "@/components/form/ButtonSubmit";
import CategoryInput from "@/components/form/CategoryInput";
import FormInput from "@/components/form/FormInput";
import FormUploadImage from "@/components/form/FormUploadImage";
import TextAreaInput from "@/components/form/TextAreaInput";
import MainMap from "@/components/map/MainMap";
import { Button } from "@/components/ui/button";
import {
  useGetCampingQuery,
  useUpdateCampingMutation,
} from "@/store/api/campingApi";
import { InputsCamping } from "@/types/CampingType";
import { campingSchema } from "@/utils/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const MyCampingDetailPage = () => {
  const param = useParams<{ code: string }>();
  const campingCode = param.code;
  const { data } = useGetCampingQuery(campingCode);
  const [updating, setUpdating] = useState<boolean>(false);
  const [updateCamping] = useUpdateCampingMutation();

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
    values: data
      ? {
          title: data.title,
          price: data.price,
          description: data.description,
          category: data.category,
          image: data.imageUrl
            ? { secureUrl: data.imageUrl, publicId: data.image }
            : null,
          lat: data.lat,
          lng: data.lng,
        }
      : undefined,
  });

  const onSubmit = async (data: InputsCamping) => {
    const req = {
      code: campingCode,
      ...data,
    };
    console.log("request : ", req);
    try {
      const res = await updateCamping(req).unwrap();
      console.log(res);
      createAlert("success", "SUCCESS", res.message);
    } catch (err: any) {
      createAlert("error", "FAIL", err.data.message);
      console.log(err);
    }
  };

  return (
    <section>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/camp">Home</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbLink href="/user/my-camping">My Camp</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbPage>{data?.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="capitalize text-2xl font-semibold mb-4">camping detail</h1>
      <div className="border p-8 rounded-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <FormInput<InputsCamping>
              register={register}
              label={"title"}
              type="text"
              errors={errors}
              disable={!updating}
            />
            <FormInput<InputsCamping>
              register={register}
              label={"price"}
              type="number"
              errors={errors}
              disable={!updating}
            />
            <TextAreaInput
              register={register}
              label={"description"}
              errors={errors}
              disable={!updating}
            />
            <div className="flex flex-col gap-3">
              <CategoryInput
                label="category"
                control={control}
                disable={!updating}
              />
              <FormUploadImage
                setValue={setValue}
                watch={watch}
                disable={!updating}
              />
            </div>
          </div>

          {data && (
            <MainMap
              register={register}
              setValue={setValue}
              isScrollZoom={true}
              errors={errors}
              location={{ lat: data.lat, lng: data.lng }}
            />
          )}

          <div className="flex flex-row-reverse justify-items-end gap-4">
            {updating ? (
              <>
                <ButtonSubmit text="submit" isPending={isSubmitting} />
                <Button
                  type="button"
                  className="mt-4 capitalize cursor-pointer"
                  onClick={() => {
                    if (data) {
                      reset({
                        title: data.title,
                        price: data.price,
                        description: data.description,
                        category: data.category,
                        image: data.imageUrl,
                        lat: data.lat,
                        lng: data.lng,
                      });
                    }
                    setUpdating(!updating);
                  }}
                  variant={"outline"}
                >
                  cancel
                </Button>
              </>
            ) : (
              <Button
                type="button"
                className="mt-4 capitalize cursor-pointer"
                onClick={() => setUpdating(!updating)}
              >
                edit
              </Button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};
export default MyCampingDetailPage;
