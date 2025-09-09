import React from "react";

interface Props {
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmModal({ onClose, onConfirm }: Props) {
  return (
    <div
      className="modal d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Xác nhận xóa</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            Bạn có chắc chắn muốn xóa hóa đơn này không?
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Hủy
            </button>
            <button className="btn btn-danger" onClick={onConfirm}>
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
