import { Fragment, useEffect, useState } from 'react';
import ALLImages from '../../common/arreydata/Imagedata';
import { JobLandingMenuData } from '../../common/arreydata/Sidemenudata';
import Landingswitcher from './Landingswitcher';
import { Link } from 'react-router-dom';

const Joblandingsidebar = () => {

    //Switcher function

    const [showSwitcher, setShowSwitcher] = useState(false);

    const handleSwitcherClick = () => {
        setShowSwitcher(!showSwitcher);
    };

    //sticky to top function

    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollThreshold = 100
            const isScrolled = window.scrollY > scrollThreshold;
            setIsSticky(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);


    const [menuData, setMenuData] = useState(JobLandingMenuData);

    const handleToggle = (index) => {
        const updatedMenuData = [...menuData];
        const clickedItem = updatedMenuData[index];

        if (clickedItem.type === 'sub') {
            clickedItem.isOpen = !clickedItem.isOpen;
            setMenuData(updatedMenuData);
        }
    };

    const onScroll = () => {
        const sections = document.querySelectorAll('.side-menu__item');
        const scrollPos =
            window.scrollY ||
            document.documentElement.scrollTop ||
            (document.querySelector('body')?.scrollTop || 0);

        sections.forEach((elem) => {
            const value = elem.getAttribute('href') ?? '';
            const targetId = value.substring(1); // Remove '#' from the value
            const refElement = document.getElementById(targetId);

            if (refElement) {
                const scrollTopMinus = scrollPos + 73;
                if (
                    refElement.offsetTop <= scrollTopMinus &&
                    refElement.offsetTop + refElement.offsetHeight > scrollTopMinus
                ) {
                    elem.classList.add('active');
                } else {
                    elem.classList.remove('active');
                }
            }
        });
    };

    const handleClick = (e) => {
        e.preventDefault();
        const target = e.currentTarget.getAttribute('href');

        if (target && target.startsWith('#')) {
            const location = document.getElementById(target.substring(1))?.offsetTop;

            if (location !== undefined) {
                window.scrollTo({
                    left: 0,
                    top: location - 64,
                    behavior: 'smooth',
                });
            }
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', onScroll);

        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    useEffect(() => {
        const pageLinks = document.querySelectorAll('.side-menu__item');
        pageLinks.forEach((elem) => {
            elem.addEventListener('click', handleClick);
        });

        return () => {
            pageLinks.forEach((elem) => {
                elem.removeEventListener('click', handleClick);
            });
        };
    }, []);

    return (
        <Fragment>
            <aside className={`app-sidebar sticky ${isSticky ? 'sticky-pin' : ''}`} id="sidebar">

                <div className="container-xl">
                    <div className="main-sidebar">

                        <nav className="main-menu-container nav nav-pills sub-open">
                            <div className="landing-logo-container">
                                <div className="horizontal-logo">
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} className="header-logo">
                                        <img src={ALLImages('logo2')} alt="logo" className="desktop-logo" />
                                        <img src={ALLImages('logo1')} alt="logo" className="desktop-dark" />
                                    </Link>
                                </div>
                            </div>
                            <div className="slide-left" id="slide-left"><svg xmlns="http://www.w3.org/2000/svg" fill="#7b8191" width="24" height="24" viewBox="0 0 24 24"> <path d="M13.293 6.293 7.586 12l5.707 5.707 1.414-1.414L10.414 12l4.293-4.293z"></path> </svg></div>

                            <ul className="main-menu">
                                {menuData.map((menuItem, index1) => (

                                    <li className={`slide ${menuItem.type === 'sub' && menuItem.isOpen ? 'has-sub open' : ''}`} key={index1} >
                                        {['link'].includes(menuItem.type) && (
                                            <a className="side-menu__item" href={menuItem.path} onClick={() => handleToggle(index1)}>
                                                <span className={`side-menu__label ${menuItem.type === 'sub' ? 'me-3' : ''}`}>{menuItem.label}</span>
                                                {menuItem.type === 'sub' && <i className="fe fe-chevron-right side-menu__angle"></i>}
                                            </a>
                                        )}

                                        {menuItem.type === 'sub' && menuItem.children && (
                                            <ul className={`slide-menu child1 ${menuItem.isOpen ? 'd-block' : 'd-none'}`}>
                                                {menuItem.children.map((subItem, index2) => (
                                                    <li className="slide" key={index2}>
                                                        {['link', 'sub'].includes(subItem.type) && (
                                                            <a className="side-menu__item" href={subItem.path} onClick={() => handleToggle(index2)}>
                                                                {subItem.label}
                                                            </a>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>

                                ))}
                            </ul>

                            <div className="slide-right" id="slide-right"><svg xmlns="http://www.w3.org/2000/svg" fill="#7b8191" width="24" height="24" viewBox="0 0 24 24"> <path d="M10.707 17.707 16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z"></path> </svg></div>
                            <div className="d-lg-flex d-none">
                                <div className="btn-list d-lg-flex d-none mt-lg-2 mt-xl-0 mt-0">
                                    <Link to={`${import.meta.env.BASE_URL}common/firebase/signup`} className="btn btn-wave btn-primary">
                                        Sign Up
                                    </Link>
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/jobpost/`} className="btn btn-wave btn-secondary">
                                        Job Post
                                    </Link>
                                    <button className="btn btn-wave btn-icon btn-light switcher-icon" onClick={handleSwitcherClick}>
                                        <i className="ri-settings-3-line"></i>
                                    </button>
                                    <Landingswitcher show={showSwitcher} onClose={() => setShowSwitcher(false)} />
                                </div>
                            </div>
                        </nav>

                    </div>
                </div>

            </aside>
        </Fragment>
    );
};

export default Joblandingsidebar;