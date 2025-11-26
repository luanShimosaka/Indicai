import React from "react";

const LogOffModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2000,
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          textAlign: "center",
          maxWidth: "400px",
          width: "90%",
        }}
      >
        <h3 style={{ marginBottom: "15px", color: "#333" }}>
          Deseja realmente sair?
        </h3>
        <p style={{ marginBottom: "25px", color: "#666" }}>
          Você precisará fazer login novamente para acessar sua conta.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
          <button
            onClick={onClose}
            style={{
              padding: "10px 20px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              backgroundColor: "white",
              color: "#333",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            style={{
              padding: "10px 20px",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#FF4444",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Sair
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogOffModal;
