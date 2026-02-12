import { Heart } from "lucide-react";

export const CardSubmitButton = () => {
  return (
    <button className="cursor-pointer">
      <Heart
        className="hover:scale-110 hover:duration-200"
        size={28}
        fill="white"
        stroke="#ff4747"
      />
    </button>
  );
};
