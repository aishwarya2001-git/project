export interface Room {
  id: string;
  name: string;
  type: string;
  description: string;
  price: number;
  capacity: number;
  amenities: string[];
  imageUrl: string;
  available: boolean;
  createdAt: Date;
}

export interface CreateRoomRequest {
  name: string;
  type: string;
  description: string;
  price: number;
  capacity: number;
  amenities: string[];
  imageUrl: string;
}