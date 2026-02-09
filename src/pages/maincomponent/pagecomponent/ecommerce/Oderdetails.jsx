import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Accordion, Button, Card, Col, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';

const Oderdetails = () => {
    return (
        <Fragment>
            <Pageheader homepage='Order Details' activepage='Ecommerce' page='Order Details' />

            <Row>
                <Col xl={9}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header className="d-flex justify-content-between">
                                    <div className="card-title">Order No - <span className="text-primary">#SPK-7832</span></div>
                                    <div><span className="badge bg-primary-transparent"> Estimated delivery : 30,Nov 2023 </span> </div>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <div className="table-responsive">
                                        <table className="table text-nowrap">
                                            <thead>
                                                <tr>
                                                    <th scope="col">Item</th>
                                                    <th scope="col">Tracking ID</th>
                                                    <th scope="col">Price</th>
                                                    <th scope="col">Quantity</th>
                                                    <th scope="col">Total Price</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-3">
                                                                <span className="avatar avatar-xxl bg-light">
                                                                    <img src={ALLImages('jpg15')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <div className="mb-1 fs-14 fw-medium">
                                                                    <Link to="#">Jam & Honey Teddy Bear, Cute, Soft Toy (33 Cm, brown, Cream)</Link>
                                                                </div>
                                                                <div className="mb-1">
                                                                    <span className="me-1">Size:</span><span className="text-muted">33mm</span>
                                                                </div>
                                                                <div className="mb-1">
                                                                    <span className="me-1">Color:</span><span className="text-muted">Brown</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><Link to="#" className="text-primary">SPK1218153635</Link></td>
                                                    <td>
                                                        <span className="fs-15 fw-medium">$1,249</span>
                                                    </td>
                                                    <td>1</td>
                                                    <td>$1,249</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-3">
                                                                <span className="avatar avatar-xxl bg-light">
                                                                    <img src={ALLImages('jpg9')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <div className="mb-1 fs-14 fw-medium">
                                                                    <Link to="#">Fashion High-Top Lace-Up Slim Heels Sandals For Women</Link>
                                                                </div>
                                                                <div className="mb-1">
                                                                    <span className="me-1">Size:</span><span className="text-muted">9</span>
                                                                </div>
                                                                <div className="mb-1">
                                                                    <span className="me-1">Color:</span><span className="text-muted">Light Gray<span className="badge bg-success ms-3">In Offer</span></span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><Link to="#" className="text-primary">SPK3789423789</Link></td>
                                                    <td>
                                                        <span className="fs-15 fw-medium">$499</span>
                                                    </td>
                                                    <td>2</td>
                                                    <td>$998</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-3">
                                                                <span className="avatar avatar-xxl bg-light">
                                                                    <img src={ALLImages('jpg13')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <div className="mb-1 fs-14 fw-medium">
                                                                    <Link to="#">
                                                                        SPK Step Out 12 L Mini Backpack (Small Size, Yellow, Water Repellant)</Link>
                                                                </div>
                                                                <div className="mb-1">
                                                                    <span className="me-1">Size:</span><span className="text-muted">Small</span>
                                                                </div>
                                                                <div className="mb-1">
                                                                    <span className="me-1">Color:</span><span className="text-muted">Yellow<span className="badge bg-info ms-3">32% Off</span></span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><Link to="#" className="text-primary">SPK1120324532</Link></td>
                                                    <td>
                                                        <span className="fs-15 fw-medium">$799</span>
                                                    </td>
                                                    <td>1</td>
                                                    <td>$799</td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={2}></td>
                                                    <td colSpan={2}>
                                                        <div className="fw-medium">Total Items :</div>
                                                    </td>
                                                    <td>
                                                        04
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={2}></td>
                                                    <td colSpan={2}>
                                                        <div className="fw-medium">Sub Total :</div>
                                                    </td>
                                                    <td>
                                                        $3,100
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={2}></td>
                                                    <td colSpan={2}>
                                                        <div className="fw-medium">Applied Coupon :</div>
                                                    </td>
                                                    <td>
                                                        <span className="badge bg-success-transparent">SPKFIR</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={2}></td>
                                                    <td colSpan={2}>
                                                        <div className="fw-medium">Delivery Fees :</div>
                                                    </td>
                                                    <td>
                                                        <span className="text-danger">+$29</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={2}></td>
                                                    <td colSpan={2}>
                                                        <div className="fw-medium">Total Saved :</div>
                                                    </td>
                                                    <td>
                                                        <span className="fs-14 fw-medium text-success">$3,799</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={2}></td>
                                                    <td colSpan={2}>
                                                        <div className="fw-medium">Total Price :</div>
                                                    </td>
                                                    <td>
                                                        <span className="fs-16 fw-medium">$3,129</span>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Card.Body>
                                <div className="card-footer border-top-0">
                                    <div className="btn-list float-end">
                                        <Button variant='primary' size='sm' className="btn-wave" onClick={() => window.print()}><i className="ri-printer-line me-1 align-middle d-inline-block"></i>Print</Button>
                                        <Button variant='secondary' size='sm' className="btn-wave"><i className="ri-share-forward-line me-1 align-middle d-inline-block"></i>Share Details</Button>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Order Tracking
                            </div>
                            <div className="ms-auto text-success">#SPK1218153635</div>
                        </Card.Header>
                        <Card.Body>
                            <div className="order-track">
                                <Accordion defaultActiveKey="0" id="basicAccordion">
                                    <Accordion.Item eventKey="0" className="border-0 bg-transparent">
                                        <Accordion.Header className="px-0 pt-0" id="headingOne">
                                            <div className="d-flex mb-0">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded">
                                                        <img src={ALLImages('png20')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <p className="fw-medium my-2 fs-14">Order Placed</p>
                                                    <span className="fs-11 text-success">Nov 03, 2023</span>
                                                </div>
                                            </div>
                                        </Accordion.Header>
                                        <div id="basicOne" className="border-top-0">
                                            <Accordion.Body className="pt-0 ps-5">
                                                <div className="fs-11">
                                                    <p className="mb-0">Order placed successfully by <Link to="#" className="font-weight-semibold text-primary">Sansa Taylor</Link></p>
                                                    <span className="text-muted op-5">Nov 03, 2023, 15:36</span>
                                                </div>
                                            </Accordion.Body>
                                        </div>
                                    </Accordion.Item>
                                </Accordion>

                                <Accordion defaultActiveKey="0" id="basicAccordion1">
                                    <Accordion.Item eventKey="0" className="border-0 bg-transparent">
                                        <Accordion.Header className="px-0 pt-0" id="headingOne">
                                            <div className="d-flex mb-0">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded">
                                                        <img src={ALLImages('png19')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <p className="fw-medium my-2 fs-14">Picked</p>
                                                    <span className="fs-12">Nov 03, 15:10</span>
                                                </div>
                                            </div>
                                        </Accordion.Header>
                                        <div id="basicTwo" className="border-top-0">
                                            <Accordion.Body className="pt-0 ps-5">
                                                <div className="fs-11">
                                                    <p className="mb-0">Your order has been picked up by <span className="font-weight-semibold">Smart Good Services</span></p>
                                                    <span className="text-muted op-5">Nov 03, 2023, 15:36</span>
                                                </div>
                                            </Accordion.Body>
                                        </div>
                                    </Accordion.Item>
                                </Accordion>

                                <Accordion defaultActiveKey="0" id="basicAccordion2">
                                    <Accordion.Item eventKey="0" className="border-0 bg-transparent">
                                        <Accordion.Header className="px-0 pt-0" id="headingThree">
                                            <div className="d-flex mb-0">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded">
                                                        <img src={ALLImages('png18')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <p className="fw-medium my-2 fs-14">Shipping</p>
                                                    <span className="fs-12">Nov 03, 15:10</span>
                                                </div>
                                            </div>
                                        </Accordion.Header>
                                        <div id="basicThree" className="border-top-0">
                                            <Accordion.Body className="pt-0 ps-5">
                                                <div className="fs-11 mb-3">
                                                    <p className="mb-0">Arrived USA <span className="font-weight-semibold">SGS Warehouse</span></p>
                                                    <span className="text-muted op-5">Nov 03, 2023, 15:36</span>
                                                </div>
                                                <div className="fs-11 mb-3">
                                                    <p className="mb-0">picked up by <span className="font-weight-semibold">SGS Agent</span> and on the way to Hyderabad</p>
                                                    <span className="text-muted op-5">Nov 03, 2023, 15:36</span>
                                                </div>
                                                <div className="fs-11">
                                                    <p className="mb-0">Arrived in Hyderabad and expected Delivery is <span className="font-weight-semibold">Apr 16, 2023</span> </p>
                                                    <span className="text-muted op-5">Nov 03, 2023, 15:36</span>
                                                </div>
                                            </Accordion.Body>
                                        </div>
                                    </Accordion.Item>
                                </Accordion>

                                <Accordion id="basicAccordion3">
                                    <Accordion.Item eventKey="0" className="border-0 bg-transparent next-step">
                                        <Accordion.Header className="px-0 pt-0" id="headingFour">
                                            <div className="d-flex mb-2">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded bg-primary-transparent text-primary border"><i className="fe fe-package fs-12"></i></span>
                                                </div>
                                                <div className="flex-fill">
                                                    <p className="fw-medium my-2 fs-14">Out For Delivery</p>
                                                    <span className="text-muted fs-12">Nov 03, 15:10 (expected)</span>
                                                </div>
                                            </div>
                                        </Accordion.Header>
                                        <div id="basicFour" className="border-top-0">
                                            <Accordion.Body className="pt-0 ps-5">
                                                <div className="fs-11">
                                                    <p className="my-2">Your order is out for devlivery</p>
                                                    <span className="text-muted op-5">Nov 03, 2023, 15:36 (expected)</span>
                                                </div>
                                            </Accordion.Body>
                                        </div>
                                    </Accordion.Item>
                                </Accordion>
                                <Accordion id="basicAccordion4">
                                    <Accordion.Item eventKey="0" className="border-0 bg-transparent next-step">
                                        <Accordion.Header className="px-0 pt-0" id="headingFive">
                                            <div className="d-flex mb-2">
                                                <div className="me-2">
                                                    <span className="avatar avatar-md avatar-rounded bg-primary-transparent text-primary border"><i className="fe fe-package fs-12"></i></span>
                                                </div>
                                                <div className="flex-fill">
                                                    <p className="fw-medium my-2 fs-14">Delivered</p>
                                                    <span className="fs-12 text-muted">Nov 03, 18:42</span>
                                                </div>
                                            </div>
                                        </Accordion.Header>
                                    </Accordion.Item>
                                </Accordion>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Oderdetails;