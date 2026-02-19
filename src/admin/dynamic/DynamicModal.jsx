import React from 'react';
import { Modal, Button, Alert } from 'react-bootstrap';

const DynamicModal = ({
                          show,
                          onHide,
                          title,
                          children,
                          onConfirm,
                          confirmText = "Ha",
                          confirmVariant = "primary",
                          cancelText = "Bekor qilish",
                          size = "md",
                          isLoading = false,
                          showCancel = true,
                          showConfirm = true,
                          showCloseButton = true,
                          alerts = [] // Array of alerts
                      }) => {
    return (
        <Modal show={show} onHide={onHide} size={size} centered>
            {showCloseButton && (
                <Modal.Header closeButton>
                    <Modal.Title>{title}</Modal.Title>
                </Modal.Header>
            )}

            <Modal.Body>
                {/* Modal tepasidagi alerts */}
                {alerts.filter(a => a.position === 'top').map((alert, i) => (
                    <Alert key={i} variant={alert.variant} className="mb-3">
                        {alert.title && <Alert.Heading>{alert.title}</Alert.Heading>}
                        {alert.message}
                    </Alert>
                ))}

                {children}

                {/* Tanadagi alerts */}
                {alerts.filter(a => a.position === 'body').map((alert, i) => (
                    <Alert key={i} variant={alert.variant} className="mt-3">
                        {alert.title && <Alert.Heading>{alert.title}</Alert.Heading>}
                        {alert.message}
                    </Alert>
                ))}
            </Modal.Body>

            <Modal.Footer>
                {/* Footer'dagi alerts */}
                {alerts.filter(a => a.position === 'footer').map((alert, i) => (
                    <Alert key={i} variant={alert.variant} className="mb-3 w-100">
                        {alert.title && <Alert.Heading>{alert.title}</Alert.Heading>}
                        {alert.message}
                    </Alert>
                ))}
                {showCancel && (
                    <Button variant="secondary" onClick={onHide} disabled={isLoading}>
                        {cancelText}
                    </Button>
                )}

                {showConfirm && (
                    <Button variant={confirmVariant} onClick={onConfirm} disabled={isLoading}>
                        {isLoading ? "Saqlanmoqda..." : confirmText}
                    </Button>
                )}
            </Modal.Footer>
        </Modal>
    );
};

export default DynamicModal;