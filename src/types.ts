export interface Bill {
  id: number;
  owner: string;
  amount: number;
  status: "paid" | "unpaid";
}