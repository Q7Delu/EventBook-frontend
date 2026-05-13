// props: messaggio da mostrare, callback per conferma e per annulla
type ConfirmDialogProps = {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Conferma</h5>
          </div>
          <div className="modal-body">
            {message}
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>
              Annulla
            </button>
            <button className="btn btn-danger" onClick={onConfirm}>
              Elimina
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;