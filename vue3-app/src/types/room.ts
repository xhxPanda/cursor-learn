export interface RoomQuery {
  roomId?: string;
  roomTitle?: string;
  boomId?: string;
  status?: string;
  sdk?: string;
  page?: number;
  pageSize?: number;
}

export interface Room {
  roomId: string;
  roomTitle: string;
  boomId: string;
  userName: string;
  status: string;
  sdk: string;
}

export interface RoomListResponse {
  data: Room[];
  total: number;
}





