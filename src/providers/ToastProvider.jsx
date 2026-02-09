import { createContext, useContext, useState } from "react";
import { Toast, ToastContainer } from "react-bootstrap";
import { config } from "@/constants/config";
import ALLImages from "@/pages/common/arreydata/Imagedata";

export const TOAST_TYPE = {
  success: "success",
  error: "danger",
  warning: "warning",
  primary: "primary",
  secondary: "secondary",
};

const initialState = {
  type: "success",
  title: "",
  message: "",
  delay: 3000,
};

const toastContextDefaultValue = {
  params: initialState,
  success: () => {},
  error: () => {},
};

const ToastContext = createContext(toastContextDefaultValue);

export const useToast = () => {
  return useContext(ToastContext);
};

const ToastProvider = (props) => {
  const [show, setShow] = useState(false);
  const [params, setParams] = useState(initialState);

  const success = (message, title = '', delay = 3000) => {
    setParams({
      type: TOAST_TYPE.success,
      title: title || config.appName,
      message,
      delay,
    });
    setShow(true);
  };

  const error = (message, title = '', delay = 3000) => {
    setParams({
      type: TOAST_TYPE.error,
      title: title || config.appName,
      message,
      delay,
    });
    setShow(true);
  };

  return (
    <ToastContext.Provider value={{ params, success, error }}>
      {props.children}
      <ToastContainer
        className="top-0 end-0 p-3"
        position="top-end"
        style={{ position: "fixed" }}
      >
        <Toast
          className="position-fixed top-0 end-0 me-4 mt-4 colored-toast"
          bg={`${params.type}`}
          onClose={() => setShow(false)}
          show={show}
          delay={params.delay}
          autohide
        >
          <Toast.Header closeButton={true} className={`text-default mb-0 bg-${params.type}`}>
            <img
              src={ALLImages("logo3")}
              className="rounded me-2"
              alt="toast"
            />
            <strong className="me-auto">{params.title}</strong>
          </Toast.Header>
          <Toast.Body>{params.message}</Toast.Body>
        </Toast>
      </ToastContainer>
    </ToastContext.Provider>
  );
};

export default ToastProvider;
