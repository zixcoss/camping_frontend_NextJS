export type Camping = {
  code: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
  price: number;
  category: string;
  imageUrl: string;
  image: string;
  isFavorite: boolean;
};

export type Center = {
  lat: number;
  lng: number;
};

export type InputsCamping = {
  title: string;
  price: number;
  description: string;
  category: string;
  lat: number;
  lng: number;
  image: any;
};

export type MyCampingResponse = {
  code: string;
  title: string;
  price: number;
  createAt: Date;
  updateAt: Date;
};
