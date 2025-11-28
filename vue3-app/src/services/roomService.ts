import type { RoomListResponse, RoomQuery } from "../types/room";

const mockRooms = [
  {
    roomId: "10346495",
    roomTitle: "Welcome to my live room!",
    boomId: "188170356",
    userName: "CUPPY BOY",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346494",
    roomTitle: "Welcome to my live room!",
    boomId: "191555076",
    userName: "mahi",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346493",
    roomTitle: "Welcome to my live room!",
    boomId: "191559268",
    userName: "191559268",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346492",
    roomTitle: "Welcome to my live room!",
    boomId: "191556691",
    userName: "Masi",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346491",
    roomTitle: "Welcome to my live room!",
    boomId: "191559151",
    userName: "191559151",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346490",
    roomTitle: "Welcome to my live room!",
    boomId: "191559083",
    userName: "galsonmaluwa@gmail.com",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346489",
    roomTitle: "Welcome to my live room!",
    boomId: "191559079",
    userName: "Hayat E",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346488",
    roomTitle: "Name your room",
    boomId: "191549055",
    userName: "THE STAR",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346487",
    roomTitle: "Welcome to my live room!",
    boomId: "190727290",
    userName: "Nakane",
    status: "On air",
    sdk: "腾讯云"
  },
  {
    roomId: "10346486",
    roomTitle: "🦁ONE LOVE FAMILY 🦁",
    boomId: "191535201",
    userName: "🦁centie soul🦁",
    status: "On air",
    sdk: "腾讯云"
  }
];

export async function fetchRooms(query: RoomQuery): Promise<RoomListResponse> {
  // TODO: replace this mocked implementation with a real HTTP request, e.g.:
  // const response = await fetch(`/api/rooms?${new URLSearchParams(query as Record<string, string>)}`);
  // return response.json();
  const { page = 1, pageSize = 10 } = query;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        data: mockRooms.slice(start, end),
        total: 209621
      });
    }, 300);
  });
}





