import React, { useState } from "react";
import type { Bill } from "../types";

interface Props {
  onAdd: (bill: Bill) => void;
}

export default function BillForm({ onAdd }: Props) {
  const [owner, setOwner] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<"paid" | "unpaid">("unpaid");

  // Lỗi cho từng trường
  const [errors, setErrors] = useState<{ owner?: string; amount?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { owner?: string; amount?: string } = {};
    if (!owner.trim()) {
      newErrors.owner = "Vui lòng nhập tên chủ hộ!";
    }
    if (!amount.trim() || Number(amount) <= 0) {
      newErrors.amount = "Vui lòng nhập số tiền hợp lệ!";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newBill: Bill = {
      id: Date.now(),
      owner,
      amount: Number(amount),
      status,
    };
    onAdd(newBill);

    // Reset form
    setOwner("");
    setAmount("");
    setStatus("unpaid");
    setErrors({});
  };

  

  return (
    <form
      onSubmit={handleSubmit}
      className="p-3 bg-light rounded mb-3 d-flex gap-3 align-items-start"
    >
      <div className="flex-fill">
        <input
          type="text"
          className={`form-control ${errors.owner ? "is-invalid" : ""}`}
          placeholder="Tên chủ hộ"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
        />
        {errors.owner && (
          <div className="invalid-feedback d-block">{errors.owner}</div>
        )}
      </div>

      <div className="flex-fill">
        <input
          type="number"
          className={`form-control ${errors.amount ? "is-invalid" : ""}`}
          placeholder="Số tiền (VND)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        {errors.amount && (
          <div className="invalid-feedback d-block">{errors.amount}</div>
        )}
      </div>

      <div>
        <select
          className="form-select"
          value={status}
          onChange={(e) => setStatus(e.target.value as "paid" | "unpaid")}
        >
          <option value="unpaid">Chưa thanh toán</option>
          <option value="paid">Đã thanh toán</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary">
        Thêm
      </button>
    </form>
  );
}
