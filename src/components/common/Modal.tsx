import React, { useEffect, useRef } from 'react';
import './styles/Modal.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const prevActiveElement = useRef<Element | null>(null);

  useEffect(() => {
    if (isOpen) {
      prevActiveElement.current = document.activeElement;
      // Delay focus to ensure modal is rendered and focusable
      setTimeout(() => {
        modalRef.current?.focus();
      }, 0);
      document.body.style.overflow = 'hidden'; // Prevent scrolling background
    } else {
      document.body.style.overflow = '';
      if (prevActiveElement.current instanceof HTMLElement) {
        prevActiveElement.current.focus(); // Restore focus to element that opened the modal
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        ref={modalRef}
        tabIndex={-1} // Make modal content focusable
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside modal from closing it
      >
        <h2 id="modal-title">{title}</h2>
        <button className="modal-close-button" onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
