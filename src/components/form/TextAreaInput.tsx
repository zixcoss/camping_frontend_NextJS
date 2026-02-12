import { InputsCamping } from "@/types/CampingType";
import { FieldErrors, FieldPath, get, UseFormRegister } from "react-hook-form";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

type Props<T extends InputsCamping> = {
  register: UseFormRegister<T>;
  label: FieldPath<T>;
  placeholder?: string;
  errors: FieldErrors<T>;
  defaultValue?: string;
  disable?: boolean;
};

const TextAreaInput = <T extends InputsCamping>({
  register,
  label,
  placeholder,
  errors,
  defaultValue,
  disable,
}: Props<T>) => {
  return (
    <div className="mb-2">
      <Label htmlFor={label} className="capitalize">
        {label}
      </Label>
      <Textarea
        {...register(label)}
        placeholder={placeholder || label + "..."}
        rows={5}
        className={`${get(errors, label) && "border-red-500"}`}
        defaultValue={defaultValue || ""}
        disabled={disable}
      />
      {get(errors, label) && (
        <p className="text-sm text-red-500 mt-1">
          {get(errors, label)?.message?.toString()}
        </p>
      )}
    </div>
  );
};
export default TextAreaInput;
