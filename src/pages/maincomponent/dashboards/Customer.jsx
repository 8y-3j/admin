import { Fragment } from 'react';
import ALLImages from '../../common/arreydata/Imagedata';
import { Badge, Card, Col, Pagination, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';


const Customer = () => {

    return (
        <Fragment>
            <HelmetProvider>
                <Helmet
                    htmlAttributes={{
                        lang: "en",
                        dir: "ltr",
                        "data-nav-layout": "horizontal",
                        "data-theme-mode": "light",
                        "data-header-styles": "light",
                        "data-menu-styles": "light",
                        "data-nav-style": "menu-click",
                        "data-toggled": "close",
                    }}
                >
                    <body className="customer-dashboard"></body>
                </Helmet>
            </HelmetProvider>
            <div className="d-flex align-items-center justify-content-between my-4 page-header-breadcrumb flex-wrap gap-2">
                <div>
                    <p className="fw-medium fs-20 mb-0">Welcome, Ms Chaorlette</p>
                    <p className="fs-13 text-muted mb-0">Let's check your today's stats!</p>
                </div>
                <div className="btn-list">
                    <button className="btn btn-primary-light btn-wave waves-effect waves-light">
                        <i className="bx bx-crown align-middle"></i> Plan Upgrade
                    </button>
                    <button className="btn btn-secondary-light btn-wave waves-effect waves-light">
                        <i className="ri-upload-cloud-line align-middle"></i> Export Report
                    </button>
                </div>
            </div>
            <Row>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body className="p-0">

                            <aside className="customer-sidebar">

                                <div className="main-customer-sidebar">

                                    <nav className="main-customer-menu-container nav nav-pills flex-column sub-open">
                                        <ul className="main-customer-menu">
                                            <li className="slide p-4 text-center border-bottom">
                                                <div className="text-center mb-2">
                                                    <span className="avatar avatar-xxl avatar-rounded online">
                                                        <img src={ALLImages('face4')} alt="" className="img-fluid" />
                                                    </span>
                                                </div>
                                                <h5 className="fw-medium mb-1">Chaorlette</h5>
                                                <span className="text-muted">chaorletteflair@gmail.com</span>
                                            </li>

                                            <li className='slide'>
                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/customer/`} className='side-menu__item active'>
                                                    <i className="bi bi-house side-menu__icon"></i>
                                                    <span className="side-menu__label">Dashboard</span>
                                                </Link>
                                            </li>

                                            <li className="slide">
                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/order/`} className="side-menu__item">
                                                    <i className="bi bi-bag side-menu__icon"></i>
                                                    <span className="side-menu__label">Orders</span>
                                                </Link>
                                            </li>

                                            <li className="slide">
                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/email/mailsetting/`} className="side-menu__item">
                                                    <i className="bi bi-gear side-menu__icon"></i>
                                                    <span className="side-menu__label">Settings</span>
                                                </Link>
                                            </li>

                                            <li className="slide">
                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/faqs/`} className="side-menu__item">
                                                    <i className="bi bi-headset side-menu__icon"></i>
                                                    <span className="side-menu__label">Support</span>
                                                </Link>
                                            </li>

                                            <li className="slide">
                                                <Link to={`${import.meta.env.BASE_URL}common/firebase/signin`} className="side-menu__item">
                                                    <i className="bi bi-box-arrow-right side-menu__icon"></i>
                                                    <span className="side-menu__label">Sign out</span>
                                                </Link>
                                            </li>

                                        </ul>
                                    </nav>


                                </div>


                            </aside>

                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={9}>
                    <Row>
                        <Col xl={4}>
                            <Card className="custom-card">
                                <Link to="#" className="stretched-link"></Link>
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3">
                                        <div>
                                            <span className="avatar avatar-xl bg-primary-transparent">
                                                <i className="bi bi-bag-check fs-4"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="d-block text-muted mb-1">Total Orders</span>
                                            <h4 className="mb-0">32,189</h4>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={4}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <Link to='#' className="stretched-link"></Link>
                                    <div className="d-flex align-items-center gap-3">
                                        <div>
                                            <span className="avatar avatar-xl bg-success-transparent">
                                                <i className="bi bi-currency-dollar fs-4"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="d-block text-muted mb-1">Total Amount Spent</span>
                                            <h4 className="mb-0">$15,289k</h4>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={4}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <Link to='#' className="stretched-link"></Link>
                                    <div className="d-flex align-items-center gap-3">
                                        <div>
                                            <span className="avatar avatar-xl bg-info-transparent">
                                                <i className="bi bi-ticket-perforated fs-4"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="d-block text-muted mb-1">Total Tickets</span>
                                            <h4 className="mb-0">283</h4>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        Recent Orders
                                    </div>
                                    <Link to='#' className="btn btn-primary-light">View All Orders<i className="ri-arrow-right-s-line ms-1 align-middle"></i></Link>
                                </Card.Header>
                                <Card.Body className="px-0 pt-2 pb-0">
                                    <div className="table-responsive">
                                        <table className="table text-nowrap">
                                            <thead>
                                                <tr>
                                                    <th scope="col">Order ID</th>
                                                    <th scope="col">Payment Mode</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Amount Paid</th>
                                                    <th scope="col">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td><Link to='#' className="text-primary text-decoration-underline">#ORD789ABC</Link></td>
                                                    <td>
                                                        <div>
                                                            <span className="d-block mb-1">Rupay Card ****2783</span>
                                                            <span className="d-block fs-12 text-muted fw-normal">Card Payment</span>
                                                        </div>
                                                    </td>
                                                    <td><Badge bg="success-transparent">Completed</Badge></td>
                                                    <td>
                                                        <div>
                                                            <span className="d-block mb-1">$1,234.78</span>
                                                            <span className="d-block fs-12 text-muted fw-normal">Nov 22,2023</span>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <button className="btn btn-sm btn-ghost-light text-default border btn-wave">
                                                            <i className="fe fe-eye text-muted align-middle me-1"></i>
                                                            View
                                                        </button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td><Link to='#' className="text-primary text-decoration-underline">#ORD253SFW</Link></td>
                                                    <td>
                                                        <div>
                                                            <span className="d-block mb-1 fw-normal">Digital Wallet</span>
                                                            <span className="d-block fs-12 text-muted">Online Transaction</span>
                                                        </div>
                                                    </td>
                                                    <td><Badge bg="warning-transparent">Pending</Badge></td>
                                                    <td>
                                                        <div>
                                                            <span className="d-block mb-1">$623.99</span>
                                                            <span className="d-block fs-12 text-muted fw-normal">Nov 22,2023</span>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <button className="btn btn-sm btn-ghost-light text-default border btn-wave">
                                                            <i className="fe fe-eye text-muted align-middle me-1"></i>
                                                            View
                                                        </button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td><Link to='#' className="text-primary text-decoration-underline">#ORD356SKF</Link></td>
                                                    <td>
                                                        <div>
                                                            <span className="d-block mb-1 fw-normal">Mastro Card ****7893</span>
                                                            <span className="d-block fs-12 text-muted">Card Payment</span>
                                                        </div>
                                                    </td>
                                                    <td><Badge bg="danger-transparent">Cancelled</Badge></td>
                                                    <td>
                                                        <div>
                                                            <span className="d-block mb-1">$1,324</span>
                                                            <span className="d-block fs-12 text-muted fw-normal">Nov 21,2023</span>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <button className="btn btn-sm btn-ghost-light text-default border btn-wave">
                                                            <i className="fe fe-eye text-muted align-middle me-1"></i>
                                                            View
                                                        </button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td><Link to='#' className="text-primary text-decoration-underline">#ORD363ESD</Link></td>
                                                    <td>
                                                        <div>
                                                            <span className="d-block mb-1 fw-normal">Cash On Delivery</span>
                                                            <span className="d-block fs-12 text-muted">Pay On Delivery</span>
                                                        </div>
                                                    </td>
                                                    <td><Badge bg="success-transparent">Completed</Badge></td>
                                                    <td>
                                                        <div>
                                                            <span className="d-block mb-1">$1,123.49</span>
                                                            <span className="d-block fs-12 text-muted fw-normal">Nov 20,2023</span>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <button className="btn btn-sm btn-ghost-light text-default border btn-wave">
                                                            <i className="fe fe-eye text-muted align-middle me-1"></i>
                                                            View
                                                        </button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="border-bottom-0">
                                                        <Link to='#' className="text-primary text-decoration-underline">#ORD253KSE</Link>
                                                    </td>
                                                    <td className="border-bottom-0">
                                                        <div>
                                                            <span className="d-block mb-1 fw-normal">Visa Card ****2563</span>
                                                            <span className="d-block fs-12 text-muted">Card Payment</span>
                                                        </div>
                                                    </td>
                                                    <td className="border-bottom-0"><Badge bg="success-transparent">Completed</Badge></td>
                                                    <td className="border-bottom-0">
                                                        <div>
                                                            <span className="d-block mb-1">$1,289</span>
                                                            <span className="d-block fs-12 text-muted fw-normal">Nov 18,2023</span>
                                                        </div>
                                                    </td>
                                                    <td className="border-bottom-0">
                                                        <button className="btn btn-sm btn-ghost-light text-default border btn-wave">
                                                            <i className="fe fe-eye text-muted align-middle me-1"></i>
                                                            View
                                                        </button>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Pagination className='justify-content-end'>
                            <Pagination.Item disabled>Previous</Pagination.Item>
                            <Pagination.Item>{1}</Pagination.Item>
                            <Pagination.Item>{2}</Pagination.Item>
                            <Pagination.Item>{3}</Pagination.Item>
                            <Pagination.Item className='text-primary' disabled>Next</Pagination.Item>
                        </Pagination>
                    </Row>
                </Col>
            </Row>

        </Fragment>
    );
};

export default Customer;