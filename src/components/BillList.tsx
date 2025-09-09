import React, { useState } from "react";
import type { Bill } from "../../types";
import ConfirmModal from "./ConfirmModal";

interface Props {
  bills: Bill[];
  onDelete: (id: number) => void;
}

export default function BillList({ bills, onDelete }: Props) {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <div className="table-responsive">
      <table className="table table-bordered text-center">
        <thead className="table-light">
          <tr>
            <th>Tên chủ hộ</th>
            <th>Số tiền (VND)</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {bills.length === 0 ? (
            <tr>
              <td colSpan={4}>Không có hóa đơn nào</td>
            </tr>
          ) : (
            bills.map((bill) => (
              <tr key={bill.id}>
                <td>{bill.owner}</td>
                <td>{bill.amount.toLocaleString()}</td>
                <td>
                  {bill.status === "paid" ? (
                    <span className="badge bg-success">Đã thanh toán</span>
                  ) : (
                    <span className="badge bg-warning text-dark">
                      Chưa thanh toán
                    </span>
                  )}
                </td>
                <td>
                  <button className="btn btn-sm btn-info me-2">Sửa</button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => setSelectedId(bill.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {selectedId && (
        <ConfirmModal
          onClose={() => setSelectedId(null)}
          onConfirm={() => {
            onDelete(selectedId);
            setSelectedId(null);
          }}
        />
      )}
    </div>
  );
}
