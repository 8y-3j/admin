import { Fragment } from "react";
import ReactDOM from "react-dom/client";
import App from "./pages/layout/App.jsx";
import "./index.scss";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { RouteData } from "./pages/common/arreydata/Routingdata.jsx";

import Scrolltotop from "./Scrolltotop.jsx";

import Authenticationlayout from "./pages/layout/Authenticationlayout.jsx";
import Error500 from "./pages/maincomponent/error/Error500.jsx";
// import Undermaintainance from "./pages/maincomponent/authentication/Undermaintainance.jsx";
import Error401 from "./pages/maincomponent/error/Error401.jsx";
import Error404 from "./pages/maincomponent/error/Error404.jsx";

import { AuthProvider } from "@/contexts/authContext.jsx";
import { DnsProvider } from "@/contexts/dnsContext.jsx";
import ToastProvider from "@/providers/ToastProvider.jsx";
// -----------------  App Direct Routes
import LoginPage from "@/pages/app/Login";
// -----------------  # App Direct Routes

ReactDOM.createRoot(document.getElementById("root")).render(
  <Fragment>
    <HelmetProvider>
      <BrowserRouter>
        <Scrolltotop />
        <ToastProvider>
          <AuthProvider>
            <DnsProvider>
              <Routes>
                <Route
                  path={`${import.meta.env.BASE_URL}`}
                  element={<Authenticationlayout />}
                >
                  {/* App Routes */}
                  <Route
                    index
                    path={`${import.meta.env.BASE_URL}`}
                    element={<LoginPage />}
                  />
                  <Route
                    path={`${import.meta.env.BASE_URL}/login`}
                    element={<LoginPage />}
                  />

                  {/* <Route
                  path={`${
                    import.meta.env.BASE_URL
                  }maincomponent/authentication/undermaintainance`}
                  element={<Undermaintainance />}
                /> */}
                  <Route
                    path={`${import.meta.env.BASE_URL}error401`}
                    element={<Error401 />}
                  />
                  <Route
                    path={`${import.meta.env.BASE_URL}error404`}
                    element={<Error404 />}
                  />
                  <Route
                    path={`${import.meta.env.BASE_URL}error500`}
                    element={<Error500 />}
                  />
                  <Route path="*" element={<Error500 />} />
                </Route>

                <Route path={`${import.meta.env.BASE_URL}`} element={<App />}>
                  {RouteData.map((idx) => (
                    <Route key={idx.id} path={idx.path} element={idx.element} />
                  ))}
                </Route>

                <Route path="/" element={<Navigate to="/login" />} />
              </Routes>
            </DnsProvider>
          </AuthProvider>
        </ToastProvider>
      </BrowserRouter>
    </HelmetProvider>
  </Fragment>
);
