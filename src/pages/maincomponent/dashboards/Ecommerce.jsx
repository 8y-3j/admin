import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Sales_overview_ecommerce, Top_selling_ecommerce, Total_expenses_ecommerce, Total_order_ecommerce, Total_sales_ecommerce, Total_visitors_ecommerce } from '../../common/reusedcomponent/Chartfunctionality';
import { Badge, Button, Card, Col, Dropdown, Form, Pagination, Row } from 'react-bootstrap';
import ALLImages from '../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';


const Ecommerce = () => {
    return (
        <Fragment>
            <Pageheader homepage='Ecommerce' activepage='Dashboards' page='Ecommerce' />
            <Row>
                <Col lg={6} sm={6} md={6} xl={3}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-start gap-4 flex-wrap">
                                <div>
                                    <span className="avatar avatar-lg bg-primary-transparent">
                                        <i className="ri-shopping-bag-line fs-4"></i>
                                    </span>
                                </div>
                                <div className="flex-fill d-flex align-items-center justify-content-between flex-wrap gap-3 ecommerce_sale">
                                    <div>
                                        <div className="mb-3">Total Sales</div>
                                        <div className="text-muted mb-1 fs-12">
                                            <span className="text-dark fs-20 lh-1 vertical-bottom">
                                                14,732
                                            </span>
                                        </div>
                                        <span className="fs-12 mb-0"><i className="ti ti-arrow-narrow-up fs-16 align-middle text-success"></i><Badge bg="success-transparent text-success mx-1">+4.2%</Badge></span>
                                    </div>
                                    <Total_sales_ecommerce />
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={6} sm={6} md={6} xl={3}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-start gap-4 flex-wrap">
                                <div>
                                    <span className="avatar avatar-lg bg-info-transparent">
                                        <i className="ri-bill-line fs-4"></i>
                                    </span>
                                </div>
                                <div className="flex-fill d-flex align-items-center justify-content-between flex-wrap gap-3 ecommerce_sale">
                                    <div>
                                        <div className="mb-3">Total Expenses</div>
                                        <div className="text-muted mb-1 fs-12">
                                            <span className="text-dark fs-20 lh-1 vertical-bottom">
                                                $28,346.00
                                            </span>
                                        </div>
                                        <div>
                                            <span className="fs-12 mb-0"><i className="ti ti-arrow-narrow-up fs-16 align-middle text-success"></i><Badge bg="success-transparent text-success mx-1">+12.0%</Badge></span>
                                        </div>
                                    </div>
                                    <Total_expenses_ecommerce />
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={6} sm={6} md={6} xl={3}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-start gap-4 flex-wrap">
                                <div>
                                    <span className="avatar avatar-lg bg-success-transparent">
                                        <i className="ri-user-3-line fs-4"></i>
                                    </span>
                                </div>
                                <div className="flex-fill d-flex align-items-center justify-content-between flex-wrap gap-3 ecommerce_sale">
                                    <div>
                                        <div className="mb-3">Total Visitors</div>
                                        <div className="text-muted mb-1 fs-12">
                                            <span className="text-dark fs-20 lh-1 vertical-bottom">
                                                1,29,368
                                            </span>
                                        </div>
                                        <div>
                                            <span className="fs-12 mb-0 text-danger"><i className="ti ti-arrow-narrow-down fs-16 align-middle"></i><Badge bg="danger-transparent mx-1">-7.6%</Badge></span>
                                        </div>
                                    </div>
                                    <Total_visitors_ecommerce />
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={6} sm={6} md={6} xl={3}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-start gap-4 flex-wrap">
                                <div>
                                    <span className="avatar avatar-lg bg-warning-transparent">
                                        <i className="ri-shopping-cart-2-line fs-4"></i>
                                    </span>
                                </div>
                                <div className="flex-fill d-flex align-items-center justify-content-between flex-wrap gap-3 ecommerce_sale">
                                    <div>
                                        <div className="mb-3">Total Orders</div>
                                        <div className="text-muted mb-1 fs-12">
                                            <span className="text-dark fs-20 lh-1 vertical-bottom">
                                                35,367
                                            </span>
                                        </div>
                                        <div>
                                            <span className="fs-12 mb-0 text-success"><i className="ti ti-arrow-narrow-down fs-16 align-middle"></i><Badge bg="success-transparent mx-1">+2.5%</Badge></span>
                                        </div>
                                    </div>
                                    <Total_order_ecommerce />
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col lg={12} xxl={3} xl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header>
                            <div className="card-title">
                                Visitors By Browser
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <ul className="list-unstyled browser-list mb-0">
                                <li>
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar avatar-xs">
                                                <img src={ALLImages('chrome')} alt="" />
                                            </span>
                                        </div>
                                        <div className="lh-1 flex-fill">
                                            <div className="d-flex align-items-start flex-wrap flex-xl-nowrap gap-2">
                                                <div className="w-25 me-4">
                                                    <span className="d-block fs-14 mb-2">Chrome</span>
                                                    <span className="fs-12 text-muted d-block">Google, Inc.</span>
                                                </div>
                                                <div className="progress progress-xs custom-progress-6 progress-animate mt-1" role="progressbar" aria-valuenow={80} aria-valuemin={0} aria-valuemax={100}>
                                                    <div className="progress-bar" style={{ width: "80%" }}>
                                                        <div className="progress-bar-value badge bg-primary-transparent">48%</div>
                                                    </div>
                                                </div> 
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar avatar-xs">
                                                <img src={ALLImages('edge')} alt="" />
                                            </span>
                                        </div>
                                        <div className="lh-1 flex-fill">
                                            <div className="d-flex align-items-start flex-wrap flex-xl-nowrap gap-2">
                                                <div className="w-25 me-4">
                                                    <span className="d-block fs-14 mb-2">Edge</span>
                                                    <span className="fs-12 text-muted d-block">Microsoft</span>
                                                </div>
                                                <div className="progress progress-xs custom-progress-6 progress-animate mt-1" role="progressbar" aria-valuenow={65} aria-valuemin={0} aria-valuemax={100}>
                                                    <div className="progress-bar bg-secondary" style={{ width: "65%" }}>
                                                        <div className="progress-bar-value badge bg-secondary-transparent">22%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar avatar-xs">
                                                <img src={ALLImages('firfox')} alt="" />
                                            </span>
                                        </div>
                                        <div className="lh-1 flex-fill">
                                            <div className="d-flex align-items-start flex-wrap flex-xl-nowrap gap-2">
                                                <div className="w-25 me-4">
                                                    <span className="d-block fs-14 mb-2">Firefox</span>
                                                    <span className="fs-12 text-muted d-block">Mozilla, Inc.</span>
                                                </div>
                                                <div className="progress progress-xs custom-progress-6 progress-animate mt-1" role="progressbar" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}>
                                                    <div className="progress-bar bg-warning" style={{ width: "50%" }}>
                                                        <div className="progress-bar-value badge bg-warning-transparent">13%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar avatar-xs">
                                                <img src={ALLImages('safari')} alt="" />
                                            </span>
                                        </div>
                                        <div className="lh-1 flex-fill">
                                            <div className="d-flex align-items-start flex-wrap flex-xl-nowrap gap-2">
                                                <div className="w-25 me-4">
                                                    <span className="d-block fs-14 mb-2">Safari</span>
                                                    <span className="fs-12 text-muted d-block">Apple, Inc.</span>
                                                </div>
                                                <div className="progress progress-xs custom-progress-6 progress-animate mt-1" role="progressbar" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}>
                                                    <div className="progress-bar bg-success" style={{ width: "40%" }}>
                                                        <div className="progress-bar-value badge bg-success-transparent">10%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar avatar-xs">
                                                <img src={ALLImages('Uc')} alt="" />
                                            </span>
                                        </div>
                                        <div className="lh-1 flex-fill">
                                            <div className="d-flex align-items-start flex-wrap flex-xl-nowrap gap-2">
                                                <div className="w-25 me-4">
                                                    <span className="d-block fs-14 mb-2">UCBrowser</span>
                                                    <span className="fs-12 text-muted d-block">UC , Inc.</span>
                                                </div>
                                                <div className="progress progress-xs custom-progress-6 progress-animate mt-1" role="progressbar" aria-valuenow={30} aria-valuemin={0} aria-valuemax={100}>
                                                    <div className="progress-bar bg-danger" style={{ width: "30%" }}>
                                                        <div className="progress-bar-value badge bg-danger-transparent">8%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar avatar-xs">
                                                <img src={ALLImages('opera')} alt="" />
                                            </span>
                                        </div>
                                        <div className="lh-1 flex-fill">
                                            <div className="d-flex align-items-start flex-wrap flex-xl-nowrap gap-2">
                                                <div className="w-25 me-4">
                                                    <span className="d-block fs-14 mb-2">Opera</span>
                                                    <span className="fs-12 text-muted d-block">Opera, Inc.</span>
                                                </div>
                                                <div className="progress progress-xs custom-progress-6 progress-animate mt-1" role="progressbar" aria-valuenow={20} aria-valuemin={0} aria-valuemax={100}>
                                                    <div className="progress-bar bg-info" style={{ width: "20%" }}>
                                                        <div className="progress-bar-value badge bg-info-transparent">6%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6} lg={12} md={12}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header className='justify-content-between'>
                            <div className="card-title">
                                Sales Overview
                            </div>
                            <Button size='sm' variant='outline-light' className="btn-w-xs">View All<i className="ti ti-arrow-narrow-right ms-1"></i></Button>
                        </Card.Header>
                        <Card.Body className="pt-0">
                            <Sales_overview_ecommerce />
                            <Row className="gy-4 overflow-x-auto">
                                <Col sm={6} className="mb-2">
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar bg-primary-transparent">
                                                <i className="ti ti-currency-dollar fs-5"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="fs-12 mb-1 d-block text-muted">Total revenue</span>
                                            <span className="d-block fw-medium mb-0 fs-14">$32,993</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col sm={6} className="mb-2">
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar bg-secondary-transparent">
                                                <i className="ti ti-percentage fs-5"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="fs-12 mb-1 d-block text-muted">Conversion Rate</span>
                                            <span className="d-block fw-medium mb-0 fs-14">71%</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col sm={6}>
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar bg-success-transparent">
                                                <i className="ti ti-report-analytics fs-5"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="fs-12 mb-1 d-block text-muted">Gross Profit</span>
                                            <span className="d-block fw-medium mb-0 fs-14">$1.85M</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col sm={6}>
                                    <div className="d-flex align-items-start gap-3 flex-wrap flex-xl-nowrap">
                                        <div>
                                            <span className="avatar bg-danger-transparent">
                                                <i className="ti ti-user-plus fs-5"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="fs-12 mb-1 d-block text-muted">New Customers</span>
                                            <span className="d-block fw-medium mb-0 fs-14">48,242</span>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={6} xl={12} lg={12} md={12}>
                    <Card className="custom-card">
                        <Card.Header className='justify-content-between'>
                            <div className="card-title">Top Selling Categories</div> 
                            <Dropdown>
                                <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret p-2 fs-12 text-muted">View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Download</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Import</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Export</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <Top_selling_ecommerce />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xxl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header className='justify-content-between'>
                            <div className="card-title">
                                Recent Orders
                            </div>
                            <Link to="#" className="link-primary fw-medium">View All Orders<i className="ri-arrow-right-s-line ms-1 align-middle transform-icon"></i></Link>
                        </Card.Header>
                        <Card.Body className="px-0 pt-2 pb-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap table-hover">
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
                                            <td><Link to="#" className="text-primary text-decoration-underline">#ORD789ABC</Link></td>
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
                                                <button className="btn btn-sm btn-outline-light btn-wave">
                                                    <i className="fe fe-eye text-muted align-middle me-1 d-inline-block"></i>
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td><Link to="#" className="text-primary text-decoration-underline">#ORD253SFW</Link></td>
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
                                                <button className="btn btn-sm btn-outline-light btn-wave">
                                                    <i className="fe fe-eye text-muted align-middle me-1 d-inline-block"></i>
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td><Link to="#" className="text-primary text-decoration-underline">#ORD356SKF</Link></td>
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
                                                <button className="btn btn-sm btn-outline-light btn-wave">
                                                    <i className="fe fe-eye text-muted align-middle me-1 d-inline-block"></i>
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td><Link to="#" className="text-primary text-decoration-underline">#ORD363ESD</Link></td>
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
                                                <button className="btn btn-sm btn-outline-light btn-wave">
                                                    <i className="fe fe-eye text-muted align-middle me-1 d-inline-block"></i>
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border-bottom-0">
                                                <Link to="#" className="text-primary text-decoration-underline">#ORD253KSE</Link>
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
                                                <button className="btn btn-sm btn-outline-light btn-wave">
                                                    <i className="fe fe-eye text-muted align-middle me-1 d-inline-block"></i>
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
                <Col xxl={3} xl={6}>
                    <Card className="custom-card">
                        <Card.Header className='justify-content-between'>
                            <div className="card-title">
                                Top Customers
                            </div>
                            
                            <Dropdown>
      <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className='no-caret  p-2 fs-12'> View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <ul className="list-unstyled mb-0 top-customers">
                                <li>
                                    <Link to="#">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-top justify-content-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded">
                                                        <img src={ALLImages('face4')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="mb-0 fs-14">Emma Wilson</p>
                                                    <p className="mb-0 text-muted fs-12">15 Purchases<i className="bi bi-patch-check-fill fs-14 text-primary ms-2"></i></p>
                                                </div>
                                            </div>
                                            <div className="text-end">
                                                <span className="text-muted d-block fs-12">Sale Value</span>
                                                <span className="fs-14">$1,835</span>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-top justify-content-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded">
                                                        <img src={ALLImages('face15')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="mb-0 fs-14">Robert Lewis</p>
                                                    <p className="mb-0 text-muted fs-12">18 Purchases<i className="bi bi-patch-check-fill fs-14 text-primary ms-2"></i></p>
                                                </div>
                                            </div>
                                            <div className="text-end">
                                                <span className="text-muted d-block fs-12">Sale Value</span>
                                                <span className="fs-14">$2,415</span>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-top justify-content-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded">
                                                        <img src={ALLImages('face5')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="mb-0 fs-14">Angelina Hose</p>
                                                    <p className="mb-0 text-muted fs-12">21 Purchases<i className="bi bi-patch-check-fill fs-14 text-primary ms-2"></i></p>
                                                </div>
                                            </div>
                                            <div className="text-end">
                                                <span className="text-muted d-block fs-12">Sale Value</span>
                                                <span className="fs-14">$2,341</span>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-top justify-content-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded">
                                                        <img src={ALLImages('face2')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="mb-0 fs-14">Samantha Sam</p>
                                                    <p className="mb-0 text-muted fs-12">24 Purchases<i className="bi bi-patch-check-fill fs-14 text-primary ms-2"></i></p>
                                                </div>
                                            </div>
                                            <div className="text-end">
                                                <span className="text-muted d-block fs-12">Sale Value</span>
                                                <span className="fs-14">2,624</span>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-top justify-content-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded">
                                                        <img src={ALLImages('face14')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="mb-0 fs-14">Dwayne Smith</p>
                                                    <p className="mb-0 text-muted fs-12">32 Purchases<i className="bi bi-patch-check-fill fs-14 text-primary ms-2"></i></p>
                                                </div>
                                            </div>
                                            <div className="text-end">
                                                <span className="text-muted d-block fs-12">Sale Value</span>
                                                <span className="fs-14">3,172</span>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6}>
                    <Card className="custom-card">
                        <Card.Header className='justify-content-between'>
                            <div className="card-title">
                                Top Countries By Sales
                            </div>
                            <Dropdown>
      <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"> <i className="fe fe-more-vertical"></i></Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <ul className="mb-0 list-unstyled top-countries">
                                <li>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center lh-1">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('canada')} alt="" />
                                            </span>
                                            <span className="top-country-name">Canada</span>
                                        </div>
                                        <div className="fs-14 lh-1"><span className="text-success fs-12 fw-normal me-3 d-inline-block"><i className="ti ti-arrow-narrow-up text-success ms-1 d-inline-block"></i>0.78%</span>6,192</div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center lh-1">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('french')} alt="" />
                                            </span>
                                            <span className="top-country-name">France</span>
                                        </div>
                                        <div className="fs-14 lh-1"><span className="text-success fs-12 fw-normal me-3 d-inline-block"><i className="ti ti-arrow-narrow-up text-success ms-1 d-inline-block"></i>0.12%</span>5,932</div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center lh-1">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('spain')} alt="" />
                                            </span>
                                            <span className="top-country-name">spain</span>
                                        </div>
                                        <div className="fs-14 lh-1"><span className="text-danger fs-12 fw-normal me-3 d-inline-block"><i className="ti ti-arrow-narrow-up text-danger ms-1"></i>0.54%</span>5,383</div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center lh-1">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('argentina')} alt="" />
                                            </span>
                                            <span className="top-country-name">Argentina</span>
                                        </div>
                                        <div className="fs-14 lh-1"><span className="text-success fs-12 fw-normal me-3 d-inline-block"><i className="ti ti-arrow-narrow-up text-success ms-1 d-inline-block"></i>0.25%</span>4,825</div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center lh-1">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('uae')} alt="" />
                                            </span>
                                            <span className="top-country-name">Uae</span>
                                        </div>
                                        <div className="fs-14 lh-1"><span className="text-success fs-12 fw-normal me-3 d-inline-block"><i className="ti ti-arrow-narrow-up text-success ms-1 d-inline-block"></i>0.56%</span>4,527</div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center lh-1">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('germany')} alt="" />
                                            </span>
                                            <span className="top-country-name">Germany</span>
                                        </div>
                                        <div className="fs-14 lh-1"><span className="text-danger fs-12 fw-normal me-3 d-inline-block"><i className="ti ti-arrow-narrow-up text-danger ms-1"></i>0.04%</span>4,501</div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center lh-1">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('mexico')} alt="" />
                                            </span>
                                            <span className="top-country-name">Mexico</span>
                                        </div>
                                        <div className="fs-14 lh-1"><span className="text-danger fs-12 fw-normal me-3 d-inline-block"><i className="ti ti-arrow-narrow-up text-danger ms-1"></i>0.47%</span>4,252</div>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className='justify-content-between'>
                            <div className="card-title">
                                Products Overview
                            </div>
                            <div className="d-sm-flex">
                                <div className="me-3 mb-3 mb-sm-0">
                                    <Form.Control size="sm" type="text" placeholder="Search" aria-label=".form-control-sm example" />
                                </div>
                                <Dropdown>
      <Dropdown.Toggle as='a' className="no-caret btn btn-primary btn-sm btn-wave waves-effect waves-light" variant="" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">New</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Popular</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Relevant</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <thead>
                                        <tr>
                                            <th scope="col">Name</th>
                                            <th scope="col">Product Id</th>
                                            <th scope="col">Price</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Sales</th>
                                            <th scope="col">Revenue</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages('png17')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Niker College Bag</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="fw-medium">#1734-9743</span>
                                            </td>
                                            <td>
                                                $199.99
                                            </td>
                                            <td>
                                                <Badge bg="success-transparent">Available</Badge>
                                            </td>
                                            <td>
                                                <span className="">3,903</span>
                                            </td>
                                            <td>
                                                <span className="">$67,899.24</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages('png14')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Dslr Camera (50mm f/1.9 HRM Lens)</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="fw-medium">#1234-4567</span>
                                            </td>
                                            <td>
                                                $1,299.99
                                            </td>
                                            <td>
                                                <Badge bg="success-transparent">Available</Badge>
                                            </td>
                                            <td>
                                                <span className="">12,435</span>
                                            </td>
                                            <td>
                                                <span className="">$3,24,781.92</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages('png11')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Outdoor Bomber Jacket</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="fw-medium">#1902-9883</span>
                                            </td>
                                            <td>
                                                $99.99
                                            </td>
                                            <td>
                                                <Badge bg="danger-transparent">Not Available</Badge>
                                            </td>
                                            <td>
                                                <span className="">5,143</span>
                                            </td>
                                            <td>
                                                <span className="">$76,102.76</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages('png5')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Light Blue Teddy</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="fw-medium">#8745-1232</span>
                                            </td>
                                            <td>
                                                $79.00
                                            </td>
                                            <td>
                                                <Badge bg="warning-transparent">Limited Deal</Badge>
                                            </td>
                                            <td>
                                                <span className="">	7,183</span>
                                            </td>
                                            <td>
                                                <span className="">$78,211.83</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages('jpg18')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Orange Smart Watch (24mm)</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="fw-medium">#1962-9033</span>
                                            </td>
                                            <td>
                                                $199.99
                                            </td>
                                            <td>
                                                <Badge bg="primary-transparent">In Offer</Badge>
                                            </td>
                                            <td>
                                                <span className="">10,287</span>
                                            </td>
                                            <td>
                                                <span className="">$2,32,982.99</span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <div className="d-flex align-items-center">
                                <div>
                                    Showing 5 Entries <i className="bi bi-arrow-right ms-2 fw-medium"></i>
                                </div>
                                <div className="ms-auto">
                                    <nav aria-label="Page navigation" className="pagination-style-4">
                                        <Pagination className='mb-0'>
                                            <Pagination.Item disabled>Prev</Pagination.Item>
                                            <Pagination.Item active>{1}</Pagination.Item>
                                            <Pagination.Item>{2}</Pagination.Item>
                                            <Pagination.Item className='text-primary' disabled>Next</Pagination.Item>
                                        </Pagination>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Ecommerce;