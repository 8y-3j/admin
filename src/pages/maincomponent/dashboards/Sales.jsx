import { Fragment } from 'react';
import { Customer_activity, Earning_report, New_Customer, Order_received, Revenue_generated, Total_sales, Visitors } from '../../common/reusedcomponent/Chartfunctionality';
import ALLImages from '../../common/arreydata/Imagedata';
import { recent_orderData } from '../../common/arreydata/Commondata';
import { Card, Col, Dropdown, OverlayTrigger, ProgressBar, Row, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Sales = () => {
    return (
        <Fragment>
            <div className="d-flex align-items-center justify-content-between my-4 page-header-breadcrumb flex-wrap gap-2">
                <div>
                    <p className="fw-medium fs-20 mb-0">Welcome, Mr. Stark</p>
                    <p className="fs-13 text-muted mb-0">Let's check your today's stats!</p>
                </div>
                <div className="btn-list">
                    <button className="btn btn-primary-light btn-wave">
                        <i className='bx bx-crown align-middle'></i> Plan Upgrade
                    </button>
                    <button className="btn btn-secondary-light btn-wave">
                        <i className="ri-upload-cloud-line align-middle"></i> Export Report
                    </button>
                </div>
            </div>
            <Row>
                <Col md={12} xl={12}>
                    <Row>
                        <Col md={6} lg={3} xl={3}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body className="p-0">
                                    <div className="mb-2 p-3 pb-0">
                                        <div className="flex-fill fs-15">Total Sales</div>
                                    </div>
                                    <div className="d-flex align-items-center ps-3">
                                        <div className="flex-fill">
                                            <div className="fs-25 fw-normal mb-2">$170k+</div>
                                            <p className="mb-0">
                                                <i className="ri-arrow-up-line text-primary fs-15 align-middle"></i>
                                                <span className="text-primary fs-12"> 26.35% last month</span>
                                            </p>
                                        </div>
                                        <Total_sales />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={6} lg={3} xl={3}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body className="p-0">
                                    <div className="mb-2 p-3 pb-0">
                                        <div className="flex-fill fs-15">Revenue Generated</div>
                                    </div>
                                    <div className="d-flex align-items-center ps-3">
                                        <div className="flex-fill">
                                            <div className="fs-25 fw-normal mb-2">$115k</div>
                                            <p className="mb-0">
                                                <i className="ri-arrow-down-line text-danger fs-15 align-middle"></i>
                                                <span className="text-danger fs-12"> 11.35% last month</span>
                                            </p>
                                        </div>
                                        <Revenue_generated />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={6} lg={3} xl={3}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body className="p-0">
                                    <div className="mb-2 p-3 pb-0">
                                        <div className="flex-fill fs-15">New Customers</div>
                                    </div>
                                    <div className="d-flex align-items-center ps-3">
                                        <div className="flex-fill">
                                            <div className="fs-25 fw-normal mb-2">1500+</div>
                                            <p className="mb-0">
                                                <i className="ri-arrow-up-line text-secondary fs-15 align-middle"></i>
                                                <span className="text-secondary fs-12"> 26.35% last month</span>
                                            </p>
                                        </div>
                                        <New_Customer />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={6} lg={3} xl={3}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body className="p-0">
                                    <div className="mb-2 p-3 pb-0">
                                        <div className="flex-fill fs-15">Orders Received</div>
                                    </div>
                                    <div className="d-flex align-items-center ps-3">
                                        <div className="flex-fill">
                                            <div className="fs-25 fw-normal mb-2">30k+</div>
                                            <p className="mb-0">
                                                <i className="ri-arrow-up-line text-info fs-15 align-middle"></i>
                                                <span className="text-info fs-12"> 16.35% last month</span>
                                            </p>
                                        </div>
                                        <Order_received />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <Row>
                <Col lg={12} xxl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">Visitors By Country</div>
                            <Dropdown>
                                <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className='no-caret'> <i className="ri-more-fill fs-18 text-muted"></i> </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <ul className="list-unstyled visitors-country">
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="flex-fill">
                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                                <span className="d-block fs-14">U.S.A</span>
                                                <span className="d-block fs-12 text-muted">559/896</span>
                                            </div>
                                            <ProgressBar className="progress-xs" animated now={85} />
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="flex-fill">
                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                                <span className="d-block fs-14">Germany</span>
                                                <span className="d-block fs-12 text-muted">358/786</span>
                                            </div>
                                            <ProgressBar variant='secondary' className="progress-xs" animated now={80} />
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="flex-fill">
                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                                <span className="d-block fs-14">Russia</span>
                                                <span className="d-block fs-12 text-muted">296/786</span>
                                            </div>
                                            <ProgressBar variant='warning' className="progress-xs" animated now={75} />
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="flex-fill">
                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                                <span className="d-block fs-14">Brazil</span>
                                                <span className="d-block fs-12 text-muted">185/786</span>
                                            </div>
                                            <ProgressBar variant='info' className="progress-xs" animated now={70} />
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="flex-fill">
                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                                <span className="d-block fs-14">France</span>
                                                <span className="d-block fs-12 text-muted">095/786</span>
                                            </div>
                                            <ProgressBar variant='danger' className="progress-xs" animated now={65} />
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="flex-fill">
                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                                <span className="d-block fs-14">China</span>
                                                <span className="d-block fs-12 text-muted">068/786</span>
                                            </div>
                                            <ProgressBar variant='success' className="progress-xs" animated now={60} />
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="text-center">
                                <Link to="#" className="text-secondary">Full Details <i className="ri-share-box-line align-middle"></i></Link>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col lg={12} xxl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Earning Reports
                            </div>
                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                <input type="radio" className="btn-check" name="btnradio" id="btnradio1" defaultChecked />
                                <label className="btn btn-outline-light" htmlFor="btnradio1">Week</label>
                                <input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
                                <label className="btn btn-outline-light" htmlFor="btnradio2">Month</label>
                                <input type="radio" className="btn-check" name="btnradio" id="btnradio3" />
                                <label className="btn btn-outline-light" htmlFor="btnradio3">Year</label>
                            </div>
                            </Card.Header>
                                <Card.Body>
                                    <Earning_report />
                                </Card.Body>
                            </Card>
                            </Col>
                            <Col md={12} xl={12} xxl={3}>
                                <Card className="custom-card overflow-hidden">
                                    <Card.Header className="justify-content-between">
                                        <div className="card-title">Visitors</div>
                                        <Dropdown>
                                            <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className='no-caret p-2 fs-12 text-muted'>Sort By <i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#/action-1">This Week</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">Last Week</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">This Month</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </Card.Header>
                                    <Card.Body className="p-0 pt-2">
                                        <Visitors />
                                        <Row className="border-top border-block-start-dashed">
                                            <div className="col border-end border-inline-end-dashed">
                                                <div className="text-center p-3">
                                                    <span className="fs-14 visit-gender male">Male</span>
                                                    <div className="mt-1">
                                                        <span className="fs-18">1,654</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col border-end border-inline-end-dashed">
                                                <div className="text-center p-3">
                                                    <span className="fs-14 visit-gender female">Female</span>
                                                    <div className="mt-1">
                                                        <span className="fs-18">1,234</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Row>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={12} xl={12} xxl={8}>
                                <Card className="custom-card overflow-hidden">
                                    <Card.Header className="justify-content-between">
                                        <div className="card-title">Recent Orders</div>
                                        <Dropdown>
                                            <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-primary-light">Sort By <i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#/action-1">This Week</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">Last Week</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">This Month</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </Card.Header>
                                    <Card.Body className="p-0">
                                        <div className="table-responsive">
                                            <table className="table text-nowrap table-hover">
                                                <thead>
                                                    <tr>
                                                        <th className="text-center">S.No</th>
                                                        <th className="crm-table-th1">Customer</th>
                                                        <th className="crm-table-th2">Order ID</th>
                                                        <th className="crm-table-th2">Date</th>
                                                        <th className="crm-table-th2">Price</th>
                                                        <th className="crm-table-th2">Status</th>
                                                        <th className="crm-table-th2">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {recent_orderData.map((idx) => (
                                                        <tr key={idx.id}>
                                                            <td className={`text-center ${idx.id == 7 ? 'border-bottom-0' : ''}`}>{idx.id}</td>
                                                            <td className={`${idx.id == 7 ? 'border-bottom-0' : ''}`}>
                                                                <div className="d-flex align-items-center">
                                                                    <div className="avatar avatar-md avatar-rounded me-2">
                                                                        <img src={idx.preview} alt="img" />
                                                                    </div>
                                                                    <div>
                                                                        <h6 className="mb-0 fs-14">{idx.username}</h6>
                                                                        <p className="mb-0 text-muted">{idx.mailid}</p>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className={`${idx.id == 7 ? 'border-bottom-0' : ''}`}>{idx.orderid}</td>
                                                            <td className={`${idx.id == 7 ? 'border-bottom-0' : ''}`}>{idx.date}</td>
                                                            <td className={`${idx.id == 7 ? 'border-bottom-0' : ''}`}>{idx.price}</td>
                                                            <td className={`${idx.id == 7 ? 'border-bottom-0' : ''}`}>
                                                                <span className={`badge bg-${idx.color}-transparent ps-3 fs-11 order-status ${idx.customclass}`}>{idx.status}</span>
                                                            </td>
                                                            <td className={`${idx.id == 7 ? 'border-bottom-0' : ''}`}>
                                                                <div className="d-flex align-items-center">
                                                                    <OverlayTrigger overlay={<Tooltip>Edit</Tooltip>}><Link to="#" className="btn btn-icon btn-sm btn-primary-light btn-wave me-3"><i className="ri-pencil-line"></i></Link></OverlayTrigger>
                                                                    <OverlayTrigger overlay={<Tooltip>Download</Tooltip>}><Link to="#" className="btn btn-icon btn-sm btn-secondary-light btn-wave"><i className="ri-download-line"></i></Link></OverlayTrigger>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col md={12} xl={12} xxl={4} >
                                <Card className="custom-card overflow-hidden">
                                    <Card.Header className="justify-content-between">
                                        <div className="card-title">
                                            Customers Activity
                                        </div>
                                    </Card.Header>
                                    <Card.Body className="p-0 crm-card-chart">
                                        <Customer_activity />
                                        <Row className="border-bottom pb-3">
                                            <div className="col ps-3 p-0">
                                                <div className="text-center">
                                                    <span className="fs-18 customer-count new">1586</span>
                                                    <div className="fs-14">New Customers</div>
                                                </div>
                                            </div>
                                            <div className="col pe-3 p-0">
                                                <div className="text-center">
                                                    <span className="fs-18 customer-count return">486</span>
                                                    <div className="fs-14">Return Customers</div>
                                                </div>
                                            </div>
                                        </Row>
                                        <div>
                                            <ul className="list-group list-group-flush">
                                                <li className="list-group-item">
                                                    <Link to="#">
                                                        <div className="d-flex align-items-center">
                                                            <div className="avatar avatar-md online avatar-rounded me-2">
                                                                <img src={ALLImages('face12')} alt="img" />
                                                            </div>
                                                            <div className="flex-fill">
                                                                <span className="fs-14">Charlette</span>
                                                                <div className="fs-12 text-muted">New Account Created</div>
                                                            </div>
                                                            <div>
                                                                <span>5 mins ago</span>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </li>
                                                <li className="list-group-item">
                                                    <Link to="#">
                                                        <div className="d-flex align-items-center">
                                                            <div className="avatar avatar-md online avatar-rounded me-2">
                                                                <img src={ALLImages('face14')} alt="img" />
                                                            </div>
                                                            <div className="flex-fill">
                                                                <span className="fs-14">Nicholas James</span>
                                                                <div className="fs-12 text-muted">Upgraded to Premium</div>
                                                            </div>
                                                            <div>
                                                                <span>15 min ago</span>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </li>
                                                <li className="list-group-item">
                                                    <Link to="#">
                                                        <div className="d-flex align-items-center">
                                                            <div className="avatar avatar-md avatar-rounded me-2">
                                                                <img src={ALLImages('face16')} alt="img" />
                                                            </div>
                                                            <div className="flex-fill">
                                                                <span className="fs-14">Gabe Lackman</span>
                                                                <div className="fs-12 text-muted">New Device LoggedIn</div>
                                                            </div>
                                                            <div>
                                                                <span>31 min ago</span>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </li>
                                                <li className="list-group-item">
                                                    <Link to="#">
                                                        <div className="d-flex align-items-center">
                                                            <div className="avatar avatar-md online avatar-rounded me-2">
                                                                <img src={ALLImages('face9')} alt="img" />
                                                            </div>
                                                            <div className="flex-fill">
                                                                <span className="fs-14">Manuel Labor</span>
                                                                <div className="fs-12 text-muted">New Account Created</div>
                                                            </div>
                                                            <div>
                                                                <span>1 hour ago</span>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </Card.Body>
                                    <div className="card-footer">
                                        <div className="text-center">
                                            <Link to="#">
                                                <span className="text-secondary">View All <i className="ri-share-box-line align-middle"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </Card>
                            </Col>
                        </Row>


                    </Fragment >
                    );
};

                    export default Sales;