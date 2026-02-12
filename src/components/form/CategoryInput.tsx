"use client";
import { InputsCamping } from "@/types/CampingType";
import {
  useController,
  Control,
  FieldPath,
  UseFormWatch,
} from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "../ui/label";
import { categories } from "@/utils/categories";

type Props = {
  label: FieldPath<InputsCamping>;
  disable?: boolean;
  control: Control<InputsCamping>;
};

const CategoryInput = ({ label, disable, control }: Props) => {
  const {
    field: { value, onChange },
  } = useController({
    name: label,
    control,
    defaultValue: "",
  });

  return (
    <div className="mb-2">
      <Label className="capitalize">{label}</Label>
      <Select
        onValueChange={onChange}
        required
        value={value || ""}
        disabled={disable}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder={"Please select a category"} />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => {
            return (
              <SelectItem key={category.label} value={category.label}>
                <span className="flex gap-2 items-center">
                  <category.icon />
                  <p className="capitalize">{category.label}</p>
                </span>
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
};
export default CategoryInput;
