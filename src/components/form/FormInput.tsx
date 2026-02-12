import { InputsCamping } from "@/types/CampingType";
import { FieldErrors, FieldPath, get, UseFormRegister } from "react-hook-form";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

type Props<T extends InputsCamping> = {
  register: UseFormRegister<T>;
  label: FieldPath<T>;
  type: string;
  placeholder?: string;
  errors: FieldErrors<T>;
  disable?: boolean;
};

const FormInput = <T extends InputsCamping>({
  register,
  label,
  type,
  placeholder,
  errors,
  disable,
}: Props<T>) => {
  return (
    <div className="mb-2">
      <Label htmlFor={label} className="capitalize mb-1">
        {label}
      </Label>
      <Input
        {...(type.match("number")
          ? register(label, { valueAsNumber: true })
          : register(label))}
        type={type}
        placeholder={placeholder || label + "..."}
        className={`${get(errors, label) && "border-red-500"}`}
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
export default FormInput;
