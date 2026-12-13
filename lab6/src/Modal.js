import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const Modal = ({ children, onClose }) => {
  const elRef = useRef(null);
  const dialogRef = useRef(null);

  if (!elRef.current) {
    elRef.current = document.createElement("div");
  }

  useEffect(() => {
    const modalRoot = document.getElementById("modal");
    const element = elRef.current;
    const dialog = dialogRef.current;
    modalRoot.appendChild(element);
    dialog.showModal();

    return () => {
      dialog.close();
      modalRoot.removeChild(element);
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      aria-describedby="modal-question"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      {children}
    </dialog>,
    elRef.current
  );
};

export default Modal;
