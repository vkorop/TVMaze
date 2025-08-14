import React from "react";
import { Modal as AntdModal, type ModalProps as AntdModalProps } from "antd";
import { createPortal } from "react-dom";

export type ModalProps = AntdModalProps & {
  onClose?: () => void;
};

const Modal: React.FC<ModalProps> = (props) => {
  const modalRoot =
    typeof window !== "undefined"
      ? document.getElementById("modal-root")
      : null;

  const modalElement = <AntdModal afterClose={props.onClose} {...props} />;

  if (modalRoot) {
    return createPortal(modalElement, modalRoot);
  }

  return modalElement;
};

export default Modal;
