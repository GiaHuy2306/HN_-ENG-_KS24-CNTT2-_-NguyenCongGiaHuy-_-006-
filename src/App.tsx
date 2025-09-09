// src/App.tsx
import { useEffect, useState } from "react";
import BillForm from "./components/BillForm";
import BillList from "./components/BillList";
import type { Bill } from "./types";

export default function App() {
  // Lấy dữ liệu từ localStorage khi khởi tạo
  const [bills, setBills] = useState<Bill[]>(() => {
    const stored = localStorage.getItem("bills");
    return stored ? JSON.parse(stored) : [];
  });

  // Lưu bills xuống localStorage mỗi khi thay đổi
  useEffect(() => {
    localStorage.setItem("bills", JSON.stringify(bills));
  }, [bills]);

  // ✅ Thêm hóa đơn
  const handleAdd = (bill: Bill) => {
    setBills((prev) => [...prev, bill]);
  };

  // ✅ Xóa hóa đơn
  const handleDelete = (id: number) => {
    setBills((prev) => prev.filter((b) => b.id !== id));
  };

  // ✅ Cập nhật hóa đơn
  const handleUpdate = (updatedBill: Bill) => {
    setBills(bills.map((b) => (b.id === updatedBill.id ? updatedBill : b))
    );
  };

  return (
    <div className="container mt-4">
      <h1 className="bg-primary p-3 rounded text-white text-center">
        ⚡ Quản Lý Hóa Đơn Tiền Điện
      </h1>

      {/* Form thêm mới hóa đơn */}
      <BillForm onAdd={handleAdd} />

      {/* Danh sách hóa đơn */}
      <BillList
        bills={bills}
        onDelete={handleDelete}
        onEdit={handleUpdate}
      />
    </div>
  );
}
