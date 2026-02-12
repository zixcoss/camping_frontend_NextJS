import { CardSubmitButton } from "./CardButton";

type Props = {
  campingCode: string;
  isFavorite: boolean;
};

const FavoriteButton = ({ campingCode, isFavorite }: Props) => {
  return (
    <div>
      <CardSubmitButton />
    </div>
  );
};
export default FavoriteButton;
