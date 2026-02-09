import { Fragment, useEffect, useRef, useState } from 'react';
import { Dropdown, DropdownDivider, ListGroup, Form } from 'react-bootstrap';
import { MENUITEMS } from '../../common/arreydata/Sidemenudata';
import { NotificationsData, shoppingcartData } from '../../common/arreydata/Commondata';
import { Link, useLocation } from 'react-router-dom';
import ALLImages from '../../common/arreydata/Imagedata';

const Customerdashboardheader = () => {

    //Search function

    const [searchInput, setSearchInput] = useState('');
    const [showListGroup, setShowListGroup] = useState(false);
    const menuItems = MENUITEMS;

    const filterMenuItems = (items) => {
        return items.reduce((filteredItems, item) => {
            if (item.menusub) {
                const filteredChildren = filterMenuItems(item.children || []);
                if (filteredChildren.length > 0) {
                    filteredItems.push({ ...item, children: filteredChildren });
                }
            } else if (
                item.title &&
                (item.title.toLowerCase().includes(searchInput.toLowerCase()) ||
                    searchInput.toLowerCase().includes(item.title.toLowerCase()))
            ) {
                filteredItems.push(item);
            }

            return filteredItems;
        }, []);
    };

    const handleListItemClick = () => {
        setShowListGroup(false);
    };

    const flattenMenuItems = (items) => {
        return items.reduce((flattenedItems, item) => {
            flattenedItems.push(item);

            if (item.children) {
                flattenedItems = flattenedItems.concat(flattenMenuItems(item.children));
            }

            return flattenedItems;
        }, []);
    };

    const filteredMenuItems = filterMenuItems(menuItems);
    const flattenedFilteredMenuItems = flattenMenuItems(filteredMenuItems);

    const listGroupRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (listGroupRef.current && !listGroupRef.current.contains(event.target)) {
                setShowListGroup(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [listGroupRef]);

    //full screen function
    const [isFullScreen, setIsFullScreen] = useState(false);

    const openFullscreen = () => {
        const elem = document.documentElement;

        if (
            !document.fullscreenElement &&
            !document.webkitFullscreenElement &&
            !document.msFullscreenElement
        ) {
            requestFullscreen(elem);
        } else {
            exitFullscreen();
        }
    };

    const requestFullscreen = (elem) => {
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
        setIsFullScreen(true);
    };

    const exitFullscreen = () => {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        setIsFullScreen(false);
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            if (
                document.fullscreenElement ||
                document.webkitFullscreenElement ||
                document.msFullscreenElement
            ) {
                setIsFullScreen(true);
            } else {
                setIsFullScreen(false);
            }
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

    //Dropdown dashboard functionality
    const [selectedItem, setSelectedItem] = useState('Sales Dashboard');

    const handleItemClick = (title) => {
        setSelectedItem(title);
    };

    const location = useLocation();

    useEffect(() => {
        const handleMenuItemClick = (event) => {
            const target = event.target;
            const parentDropdown = document.querySelector(".dashboard-dropdown")?.parentElement;
            const headerDashboardsButton = parentDropdown?.querySelector('.header-dashboards-button');
            if (target.href && location.pathname === target.href && headerDashboardsButton) {
                headerDashboardsButton.innerHTML = `
                    ${target.innerText} Dashboard
                    <i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i>
                `;
            }
        };

        document.querySelectorAll(".dashboard-dropdown .dropdown-item").forEach((ele) => {
            ele.addEventListener('click', handleMenuItemClick);
        });

        return () => {
            document.querySelectorAll(".dashboard-dropdown .dropdown-item").forEach((ele) => {
                ele.removeEventListener('click', handleMenuItemClick);
            });
        };
    }, [location.pathname]);

    //Dark Model

    const ToggleDark = () => {
        const element = document.documentElement;

        // Toggling between light and dark theme
        if (element.getAttribute('data-theme-mode') === 'light') {
            element.setAttribute('data-theme-mode', 'dark');
            element.setAttribute('data-header-styles', 'dark');
            element.setAttribute('data-menu-styles', 'dark');
        } else {
            element.setAttribute('data-theme-mode', 'light');
            element.setAttribute('data-header-styles', 'light');
            element.setAttribute('data-menu-styles', 'light');
        }
    };

    const toggleSidebar = () => {
        const element = document.documentElement;

        if (element.getAttribute('data-nav-layout') === 'horizontal' && element.getAttribute('data-toggled') === 'close') {
            element.setAttribute('data-toggled', 'open');
        }
    };

    //shopping cart function

    const [data1, setData1] = useState([]);
    const [remainingCount1, setRemainingCount1] = useState(shoppingcartData.length);
    const [totalPrice, setTotalPrice] = useState(0);

    const Remove1 = (id, price) => {
        if (!data1.includes(id)) {
            setData1((i) => [...i, id]);
            setRemainingCount1((prevCount) => prevCount - 1);
            setTotalPrice((prevTotal) => prevTotal - price);
        }
    };

    // Calculate total price on component mount or when data1 changes
    useEffect(() => {
        const total = shoppingcartData.reduce((acc, item) => {
            if (!data1.includes(item.id)) {
                return acc + parseFloat(item.price.replace('$', '').replace(',', ''));
            }
            return acc;
        }, 0);
        setTotalPrice(total);
    }, [data1]);

    //Notification cart functionality

    const [data, setData] = useState([]);
    const [remainingCount, setRemainingCount] = useState(NotificationsData.length);

    const Remove = (id) => {
        if (!data.includes(id)) {
            setData((i) => [...i, id]);
            setRemainingCount((prevCount) => prevCount - 1);
        }
    };

    return (

        <Fragment>
            <header className="app-header">

                <div className="main-header-container container-fluid">
                    <div className="d-flex">
                        <div className="header-content-left">
                            <div className="header-element">
                                <div className="horizontal-logo">
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} className="header-logo">
                                        <img src={ALLImages('logo2')} alt="logo" className="desktop-logo" />
                                        <img src={ALLImages('logo5')} alt="logo" className="toggle-logo" />
                                        <img src={ALLImages('logo1')} alt="logo" className="desktop-dark" />
                                        <img src={ALLImages('logo4')} alt="logo" className="toggle-dark" />
                                    </Link>
                                </div>
                            </div>



                            <div className="header-element mx-lg-0 mx-2" onClick={toggleSidebar}>
                                <Link aria-label="Hide Sidebar" className="sidemenu-toggle header-link animated-arrow hor-toggle horizontal-navtoggle" to="#"><span></span></Link>
                            </div>


                        </div>
                        <div className="header-content-left">
                            <div className="header-element header-search d-md-block d-none">
                                <Form.Control type="text" className="header-search-bar form-control border-0 bg-body" placeholder="Search for Results..." defaultValue={searchInput}
                                    onChange={(e) => { setSearchInput(e.target.value); setShowListGroup(!!e.target.value); }} />
                                <Link to="#" className="header-search-icon border-0"><i className="bi bi-search"></i></Link>
                                {showListGroup && (
                                    <div ref={listGroupRef}>
                                        {flattenedFilteredMenuItems.length > 0 ? (
                                            <ListGroup className='search_drop'>
                                                {flattenedFilteredMenuItems.map((item, index) => (
                                                    <ListGroup.Item key={index} onClick={handleListItemClick}>
                                                        <Link to={item.path ?? `${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`}>{item.title}</Link>
                                                    </ListGroup.Item>
                                                ))}
                                            </ListGroup>
                                        ) : (
                                            <p className='not_found'>No results found</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="header-content-left">
                        <Dropdown className="header-element ms-lg-1 ms-xl-3 d-lg-block d-none my-auto" autoClose="outside">
                                <Dropdown.Toggle as="a" className='btn bg-body header-dashboards-button text-start d-flex align-items-center justify-content-between' variant="" id="dropdown-basic">{selectedItem} <i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block float-end"></i></Dropdown.Toggle>
                                <Dropdown.Menu className='dashboard-dropdown'>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} onClick={() => handleItemClick('Sales Dashboard')}>Sales Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/analytics/`} onClick={() => handleItemClick('Analytics Dashboard')}>Analytics Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/ecommerce/`} onClick={() => handleItemClick('Ecommerce Dashboard')}>Ecommerce Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/crm/`} onClick={() => handleItemClick('CRM Dashboard')}>CRM Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/hrm/`} onClick={() => handleItemClick('HRM Dashboard')}>HRM Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/nft/`} onClick={() => handleItemClick('NFT Dashboard')}>NFT Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/crypto/`} onClick={() => handleItemClick('Crypto Dashboard')}>Crypto Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/jobs/`} onClick={() => handleItemClick('Jobs Dashboard')}>Jobs Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/project/`} onClick={() => handleItemClick('Projects Dashboard')}>Projects Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/course/`} onClick={() => handleItemClick('Courses Dashboard')}>Courses Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/stock/`} onClick={() => handleItemClick('Stocks Dashboard')}>Stocks Dashboard</Link>
                                    <Link className={`dropdown-item dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/personal/`} onClick={() => handleItemClick('Personal Dashboard')}>Personal Dashboard</Link>
                                    <Link className={`dropdown-item border-bottom-0 dashboards-dropdown-item`} to={`${import.meta.env.BASE_URL}maincomponent/dashboards/customer/`} onClick={() => handleItemClick('Customer Dashboard')}>Customer Dashboard</Link>
                                </Dropdown.Menu>
                            </Dropdown>

                        </div>
                    </div>


                    <ul className="header-content-right">


                        <li className="header-element d-md-none d-block">
                            <Link to="#" className="header-link" data-bs-toggle="modal" data-bs-target="#header-responsive-search"><i className="bi bi-search header-link-icon"></i> </Link>
                        </li>

                        {/* Country Flag */}

                        <Dropdown className="header-element country-selector" autoClose="outside">
                            <Dropdown.Toggle className='header-link no-caret' as='a' variant="" id="dropdown-basic"> <img src={ALLImages('usa')} alt="img" className="rounded-circle" /> </Dropdown.Toggle>
                            <Dropdown.Menu className='main-header-dropdown' align='end'>
                                <Dropdown.Item className='d-flex align-items-center'><span className="avatar avatar-xs lh-1 me-2"> <img src={ALLImages('usa')} alt="img" /> </span> English</Dropdown.Item>
                                <Dropdown.Item className='d-flex align-items-center'><span className="avatar avatar-xs lh-1 me-2"> <img src={ALLImages('spain')} alt="img" /> </span> Spanish</Dropdown.Item>
                                <Dropdown.Item className='d-flex align-items-center'><span className="avatar avatar-xs lh-1 me-2"> <img src={ALLImages('french')} alt="img" /> </span> French</Dropdown.Item>
                                <Dropdown.Item className='d-flex align-items-center'><span className="avatar avatar-xs lh-1 me-2"> <img src={ALLImages('germany')} alt="img" /> </span> German</Dropdown.Item>
                                <Dropdown.Item className='d-flex align-items-center'><span className="avatar avatar-xs lh-1 me-2"> <img src={ALLImages('italy')} alt="img" /> </span> Italian</Dropdown.Item>
                                <Dropdown.Item className='d-flex align-items-center'><span className="avatar avatar-xs lh-1 me-2"> <img src={ALLImages('russia')} alt="img" /> </span> Russian</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>



                        <li className="header-element header-theme-mode">

                            <Link to="#" className="header-link layout-setting" onClick={ToggleDark}>
                                <span className="light-layout">

                                    <i className="bi bi-moon header-link-icon"></i>

                                </span>
                                <span className="dark-layout">

                                    <i className="bi bi-brightness-high header-link-icon"></i>

                                </span>
                            </Link>

                        </li>

                        {/* Shopping Cart dropdown */}
                        <Dropdown className="header-element cart-dropdown" autoClose="outside">
                            <Dropdown.Toggle className="header-link" variant="" as='a' id="dropdown-basic"><i className="bi bi-cart2 header-link-icon"></i><span className="badge bg-primary rounded-pill header-icon-badge" id="cart-icon-badge">{remainingCount1}</span></Dropdown.Toggle>

                            <Dropdown.Menu className="main-header-dropdown" align='end'>
                                <div className="p-3">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <p className="mb-0 fs-16">Cart Items<span className="badge bg-success-transparent ms-1 fs-12 rounded-circle" id="cart-data">{remainingCount1}</span></p>
                                        <span><span className="text-muted me-1">Total:</span><span className="text-primary fw-medium">${totalPrice.toFixed(2)}</span></span>
                                    </div>
                                </div>
                                <DropdownDivider />

                                <div className="list-unstyled mb-0">
                                    {remainingCount1 === 0 ? (
                                        <div className="p-5 empty-item">
                                            <div className="text-center">
                                                <span className="avatar avatar-xl avatar-rounded bg-primary-transparent">
                                                    <i className="ri-shopping-cart-2-line fs-2"></i>
                                                </span>
                                                <h6 className="fw-medium mb-1 mt-3">Your Cart is Empty</h6>
                                                <span className="mb-3 fw-normal fs-13 d-block">Add some items to make me happy :)</span>
                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/product/`} className="btn btn-primary btn-wave btn-sm m-1" data-abc="true">continue shopping <i className="bi bi-arrow-right ms-1"></i></Link>
                                            </div>
                                        </div>
                                    ) : (
                                        shoppingcartData.map((item) => (
                                            <Fragment key={item.id}>
                                                {!data1.includes(item.id) && (
                                                    <Dropdown.Item>
                                                        <div className="d-flex align-items-start cart-dropdown-item">
                                                            <img src={item.imgSrc} alt="img" className="avatar me-3" />
                                                            <div className="flex-grow-1">
                                                                <div className="d-flex align-items-start justify-content-between mb-0">
                                                                    <div className="mb-0 fs-13 text-dark">
                                                                        <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/cart/`}>{item.itemName}</Link>
                                                                    </div>
                                                                    <div>
                                                                        <span className="fw-medium mb-1">{item.price}</span>
                                                                        <Link to="#" className="header-cart-remove float-end dropdown-item-close" onClick={() => Remove1(item.id, parseFloat(item.price.replace('$', '').replace(',', '')))}><i className="ti ti-x"></i></Link>
                                                                    </div>
                                                                </div>
                                                                <div className="min-w-fit-content d-flex align-items-start justify-content-between">
                                                                    <ul className="header-product-item d-flex">
                                                                        <li>Quantity: {item.quantity}</li>
                                                                        <li><span className={`badge ${item.stockStatus == 'Out Of Stock' ? 'bg-danger-transparent' : 'bg-light text-default'} border`}>{item.stockStatus}</span></li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Dropdown.Item>
                                                )}
                                            </Fragment>
                                        ))

                                    )}
                                </div>
                                {remainingCount1 > 0 && (
                                    <div className="p-3 empty-header-item border-top">
                                        <div className="text-center">
                                            <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/checkout/`} className="link-primary text-decoration-underline">Proceed to checkout</Link>
                                        </div>
                                    </div>
                                )}

                            </Dropdown.Menu>
                        </Dropdown>

                        {/* Notification dropdown */}
                        <Dropdown className="header-element notifications-dropdown d-xl-block d-none" autoClose="outside">
                            <Dropdown.Toggle className="header-link" variant="" as='a' id="dropdown-basic"> <i className="bi bi-bell header-link-icon"></i> <span className="header-icon-pulse bg-secondary rounded pulse pulse-secondary"></span> </Dropdown.Toggle>

                            <Dropdown.Menu className="main-header-dropdown" align='end'>
                                <div className="p-3">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <p className="mb-0 fs-16">Notifications</p>
                                        <span className="badge bg-secondary-transparent" id="notifiation-data">{remainingCount} Unread</span>
                                    </div>
                                </div>
                                <div className="list-unstyled mb-0">

                                    {remainingCount === 0 && (
                                        <div className="p-5 empty-item1">
                                            <div className="text-center">
                                                <span className="avatar avatar-xl avatar-rounded bg-secondary-transparent">
                                                    <i className="ri-notification-off-line fs-2"></i>
                                                </span>
                                                <h6 className="fw-medium mt-3">No New Notifications</h6>
                                            </div>
                                        </div>
                                    )}

                                    {NotificationsData.map((notify) => (
                                        <Fragment key={notify.id}>
                                            {!data.includes(notify.id) && (
                                                <Dropdown.Item>
                                                    <div className="d-flex align-items-center">
                                                        <div className="pe-2 lh-1">
                                                            <span className={`avatar ${notify.id == 4 ? 'bg-danger-transparent' : ''} avatar-rounded`}>
                                                                {notify.id == 4 ? (
                                                                    <i className="ti ti-circle-check fs-18"></i>
                                                                ) : (
                                                                    <img src={notify.avatarSrc} alt="" />
                                                                )}

                                                            </span>
                                                        </div>
                                                        <div className="flex-grow-1 d-flex align-items-center justify-content-between">
                                                            <div>
                                                                <p className="mb-0 fw-medium"><Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/notification/`}>{notify.name}</Link></p>
                                                                <span className="text-muted fw-normal fs-12 header-notification-text">{notify.message}</span>
                                                            </div>
                                                            <div>
                                                                <Link to="#" className="min-w-fit-content text-muted me-1 dropdown-item-close1" onClick={() => Remove(notify.id)}><i className="ti ti-x fs-16"></i></Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Dropdown.Item>
                                            )}
                                        </Fragment>
                                    ))}
                                </div>
                                {remainingCount > 0 && (
                                    <div className="p-3 empty-header-item1 border-top">
                                        <div className="text-center">
                                            <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/notification/`} className="link-primary text-decoration-underline">View All</Link>
                                        </div>
                                    </div>
                                )}
                            </Dropdown.Menu>

                        </Dropdown>

                        {/* Fullscreen Button */}

                        <li className="header-element header-fullscreen">
                            <Link to="#" className="header-link" onClick={openFullscreen}>
                                <i className={`bi bi-fullscreen${isFullScreen ? '-exit' : ''} header-link-icon`}></i>
                            </Link>
                        </li>

                        {/* Profile Dropdown */}

                        <Dropdown className="header-element" autoClose="outside">
                            <Dropdown.Toggle as='a' className="header-link no-caret" variant="" id="mainHeaderProfile">
                                <div className="d-flex align-items-center">
                                    <div className="me-sm-2 me-0">
                                        <img src={ALLImages('face9')} alt="img" className="avatar avatar-sm avatar-rounded" />
                                    </div>
                                    <div className="d-xl-block d-none lh-1">
                                        <span className="fw-medium lh-1">Mr. Stark</span>
                                    </div>
                                </div>
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="main-header-dropdown pt-0 overflow-hidden header-profile-dropdown" align='end'>
                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/profile/`} className='dropdown-item d-flex align-items-center'><i className="bi bi-person fs-18 me-2 op-7"></i>Profile</Link>
                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/email/mailapp/`} className='dropdown-item d-flex align-items-center'><i className="bi bi-envelope fs-16 me-2 op-7"></i>Inbox <span className="ms-auto badge bg-light border text-default">19</span></Link>
                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/todolist/`} className='dropdown-item d-flex align-items-center'><i className="bi bi-check-square fs-16 me-2 op-7"></i>Task Manager</Link>
                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/email/mailsetting/`} className='dropdown-item d-flex align-items-center'><i className="bi bi-gear fs-16 me-2 op-7"></i>Settings</Link>
                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/chat/`} className='dropdown-item d-flex align-items-center'><i className="bi bi-headset fs-18 me-2 op-7"></i>Support</Link>
                                <Link to={`${import.meta.env.BASE_URL}common/firebase/signin`} className='dropdown-item d-flex align-items-center'><i className="bi bi-box-arrow-right fs-18 me-2 op-7"></i>Log Out</Link>
                            </Dropdown.Menu>
                        </Dropdown>
                    </ul>


                </div>


            </header>
        </Fragment>
    );
};

export default Customerdashboardheader;