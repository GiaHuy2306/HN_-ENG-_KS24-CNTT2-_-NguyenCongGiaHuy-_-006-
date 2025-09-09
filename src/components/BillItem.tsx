import React, { useState } from "react";
import type { Bill } from "../types";
import ConfirmModal from "./ConfirmModal";

interface Props {
  bills: Bill[];
  onDelete: (id: number) => void;
  onEdit: (bill: Bill) => void;
}

export default function BillList({ bills, onDelete, onEdit }: Props) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [editingBill, setEditingBill] = useState<Bill | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if(editingBill) {
      onEdit(editingBill);
      setEditingBill(null);
    }
  };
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
                  <button
                    className="btn btn-sm btn-info me-2"
                    onClick={() => setEditingBill(bill)}
                  >
                    Sửa
                  </button>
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

      {/* Modal Xóa */}
      {selectedId && (
        <ConfirmModal
          onClose={() => setSelectedId(null)}
          onConfirm={() => {
            onDelete(selectedId);
            setSelectedId(null);
          }}
        />
      )}

      {/* Modal sửa */}
        {editingBill && (
          <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
              <div className="modal-content p-3">
              <h5 className="mb-3">Sửa thông tin</h5>
              <form onSubmit={handleSave}>
                  <input
                  className="form-control mb-2"
                  value={editingBill.owner}
                  onChange={(e) =>
                      setEditingBill({ ...editingBill, owner: e.target.value })
                  }
                  placeholder="Tên chủ hộ"
                  required
                  />
                  <input
                  type="number"
                  className="form-control mb-2"
                  value={editingBill.amount}
                  onChange={(e) =>
                      setEditingBill({ ...editingBill, amount: Number(e.target.value)})
                  }
                  placeholder="Số tiền"
                  required
                  />
                  
                  <select
                  className="form-select mb-2"
                  value={editingBill.status}
                  onChange={(e) =>
                      setEditingBill({
                      ...editingBill,
                      status: e.target.value as Bill["status"],
                      })
                  }
                  >
                  <option value="paid">Đẫ thanh toán</option>
                  <option value="unpaid">Chưa thanh toán</option>
                  </select>

                  <div className="d-flex justify-content-end gap-2 mt-3">
                  <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setEditingBill(null)}
                  >
                      Hủy
                  </button>
                  <button type="submit" className="btn btn-success">
                      Lưu
                  </button>
                  </div>
              </form>
              </div>
          </div>
          </div>
        )}
    </div>
  );
}