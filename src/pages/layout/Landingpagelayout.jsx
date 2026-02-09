import { Fragment } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from '../common/redux/Store';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Landingheader from './layoutpages/Landingheader';
import Landingsidebar from './layoutpages/Landingsidebar';
import Joblandingheader from './layoutpages/Joblandingheader';
import Joblandingsidebar from './layoutpages/Joblandingsidebar';
import ScrollTop from './layoutpages/ScrollTop';



const Landingpagelayout = () => {

  const location = useLocation();
  const isJobLanding = location.pathname.includes('joblanding');

  return (
    <Fragment>
      <Provider store={store}>
        <HelmetProvider>
          <Helmet
            htmlAttributes={{
              lang: "en",
              dir: "ltr",
              "data-nav-layout": "horizontal",
              "data-nav-style": "menu-click",
              "dataMenuPosition": 'fixed',
              "data-theme-mode": "light",
            }}
          >
            <body className={`landing-body ${isJobLanding ? 'jobs-landing' : ''}`}></body>
          </Helmet>
        </HelmetProvider>
        <div className='landing-page-wrapper'>
          {isJobLanding ? (
            <Fragment>
              <Joblandingheader />
              <Joblandingsidebar />
            </Fragment>
          ) : (
            <Fragment>
              <Landingheader />
              <Landingsidebar />
            </Fragment>
          )}
          <div className='main-content landing-main px-0'>
            <Outlet />
          </div>
        </div>
      </Provider>
      <ScrollTop />
    </Fragment>
  );
};

export default Landingpagelayout;