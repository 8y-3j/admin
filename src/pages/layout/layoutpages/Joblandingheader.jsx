import { Fragment, useState } from 'react';
import Landingswitcher from './Landingswitcher';
import ALLImages from '../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';
import store from '../../common/redux/Store';
import { connect } from 'react-redux';
import { ThemeChanger } from '../../common/redux/Action';


const Joblandingheader = ({ ThemeChanger }) => {

    const [showSwitcher, setShowSwitcher] = useState(false);

    const handleSwitcherClick = () => {
      setShowSwitcher(!showSwitcher); 
    };

    function toggleNavigation() {
        if (window.innerWidth <= 992) {
            const theme = store.getState();
            ThemeChanger({ ...theme, 'toggled': "open", "datanavlayout": "horizontal"});
        }
    }


    return (
        <Fragment>
            <header className="app-header">

                <div className="main-header-container container-fluid">

                    <div className="header-content-left">

                        <div className="header-element">
                            <div className="horizontal-logo">
                                <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} className="header-logo">
                                    <img src={ALLImages('logo5')} alt="logo" className="toggle-logo" />
                                    <img src={ALLImages('logo4')} alt="logo" className="toggle-dark" />
                                </Link>
                            </div>
                        </div>

                        <div className="header-element">
                            <Link to="#" className="sidemenu-toggle header-link" data-bs-toggle="sidebar" onClick={toggleNavigation}>
                                <span className="open-toggle">
                                    <i className="ri-menu-3-line fs-20"></i>
                                </span>
                            </Link>
                        </div>

                    </div>

                    <div className="header-content-right">

                        <div className="header-element align-items-center">
                            <div className="btn-list d-lg-none d-block">
                                <Link to={`${import.meta.env.BASE_URL}common/firebase/signup`} className="btn btn-primary-light">
                                    Sign Up
                                </Link>
                                <button className="btn btn-icon btn-success switcher-icon" onClick={handleSwitcherClick}>
                                    <i className="ri-settings-3-line"></i>
                                </button>
                                <Landingswitcher show={showSwitcher} onClose={() => setShowSwitcher(false)} />
                            </div>
                        </div>

                    </div>

                </div>

            </header>
        </Fragment>
    );
};

const mapStateToProps = (state) => ({
    local_varaiable: state
});

export default connect(mapStateToProps,{ThemeChanger })(Joblandingheader);