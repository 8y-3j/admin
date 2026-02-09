import { Fragment } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Provider } from "react-redux";
import ScrollTop from "./layoutpages/ScrollTop";
import { Outlet } from "react-router-dom";
import Header from "./layoutpages/Header";
import Sidebar from "./layoutpages/Sidebar";
import Footer from "./layoutpages/Footer";
import store from "../common/redux/Store";

const App = () => {
  return (
    <Fragment>
      <Provider store={store}>
        <HelmetProvider>
          <Helmet
            htmlAttributes={{
              lang: "en",
              dir: "ltr",
              "data-nav-layout": "vertical",
              "data-theme-mode": "light",
              "data-header-styles": "light",
              "data-menu-styles": "light",
              "data-vertical-style": "overlay",
            }}
          >
            <body className=""></body>
          </Helmet>
        </HelmetProvider>
        <div className="page">
          <Header />
          <Sidebar />
          <div className="main-content app-content">
            <div className="container-fluid">
              <Outlet />
            </div>
          </div>
          <Footer />
        </div>
      </Provider>

      <ScrollTop />
      <div id="responsive-overlay"></div>
    </Fragment>
  );
};

export default App;
