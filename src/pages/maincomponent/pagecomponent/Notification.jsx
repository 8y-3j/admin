import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Card, Col, ListGroup, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ALLImages from '../../common/arreydata/Imagedata';

const Notification = () => {
    return (
        <Fragment>
            <Pageheader homepage='Notifications' activepage='Pages' page='Notifications' />
            <div className="container-lg">
                <Row className="justify-content-center">
                    <Col xxl={8} xl={12} lg={12} md={12} sm={12}>
                        <Card className="custom-card border-0">
                            <Card.Body className="p-0">

                                <ListGroup as='ul' className="mb-0 notification-container">
                                    <ListGroup.Item as='li' className='un-read'>
                                        <div>
                                            <Link to="#">
                                                <div className="d-flex align-items-top mt-0 flex-wrap">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md online me-3 avatar-rounded">
                                                            <img alt="avatar" src={ALLImages('face4')} />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <div className="d-flex align-items-center gap-1">
                                                            <div className="mt-sm-0 mt-2">
                                                                <p className="mb-0 fs-14 fw-medium">Sophia</p>
                                                                <p className="mb-0 text-muted">Project assigned by the manager all<span className="badge bg-primary-transparent fw-medium mx-1">files</span>and<span className="badge bg-primary-transparent fw-medium mx-1">folders</span>were included</p>
                                                                <span className="mb-0 d-block text-muted fs-12">12 mins ago</span>
                                                            </div>
                                                            <div className="ms-auto">
                                                                <span className="float-end badge bg-light text-muted">
                                                                    24,Oct 2023
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    </ListGroup.Item>
                                    <ListGroup.Item as='li' className='read'>
                                        <div>
                                            <Link to="#">
                                                <div className="d-flex align-items-top mt-0 flex-wrap">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md offline me-3 avatar-rounded">
                                                            <img alt="avatar" src={ALLImages('face15')} />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <div className="d-flex align-items-center gap-1">
                                                            <div className="mt-sm-0 mt-2">
                                                                <p className="mb-0 fs-14 fw-medium">William</p>
                                                                <p className="mb-0 text-muted">Admin and other team accepted your work request</p>
                                                                <span className="mb-0 d-block text-muted fs-12">17 mins ago</span>
                                                            </div>
                                                            <div className="ms-auto">
                                                                <span className="float-end badge bg-white text-default">
                                                                    30,Sep 2023
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    </ListGroup.Item>
                                    <ListGroup.Item as='li' className='read'>
                                        <div>
                                            <Link to="#">
                                                <div className="d-flex align-items-top mt-0 flex-wrap">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md offline me-3 avatar-rounded">
                                                            <img alt="avatar" src={ALLImages('face11')} />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <div className="d-flex align-items-center gap-1">
                                                            <div className="mt-sm-0 mt-2">
                                                                <p className="mb-0 fs-14 fw-medium">Steven</p>
                                                                <p className="mb-0 text-muted">Temporary data will be <span className="badge bg-danger-transparent fw-medium mx-1">deleted</span> once dedicated time complated</p>
                                                                <span className="mb-0 d-block text-muted fs-12">4 hrs ago</span>
                                                            </div>
                                                            <div className="ms-auto">
                                                                <span className="float-end badge bg-white text-default">
                                                                    11,Sep 2023
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    </ListGroup.Item>
                                    <ListGroup.Item as='li' className='read'>
                                        <div>
                                            <Link to="#">
                                                <div className="d-flex align-items-top mt-0 flex-wrap">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md online me-3 avatar-rounded">
                                                            <img alt="avatar" src={ALLImages('face5')} />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <div className="d-flex align-items-center gap-1">
                                                            <div className="mt-sm-0 mt-2">
                                                                <p className="mb-0 fs-14 fw-medium">Scarlett</p>
                                                                <p className="mb-0 text-muted">Approved date for sanction of loan is verified <i className="ri-checkbox-circle-line text-success ms-1 fs-16 align-middle"></i></p>
                                                                <span className="mb-0 d-block text-muted fs-12">5 hrs ago</span>
                                                            </div>
                                                            <div className="ms-auto">
                                                                <span className="float-end badge bg-white text-default">
                                                                    18,Sep 2023
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    </ListGroup.Item>
                                    <ListGroup.Item as='li' className='read'>
                                        <div>
                                            <Link to="#">
                                                <div className="d-flex align-items-top mt-0 flex-wrap">
                                                    <div className="avatar avatar-md bg-primary online me-3 avatar-rounded">
                                                        VI
                                                    </div>
                                                    <div className="flex-fill">
                                                        <div className="d-flex align-items-center gap-1">
                                                            <div className="mt-sm-0 mt-2">
                                                                <p className="mb-0 fs-14 fw-medium">Victoria</p>
                                                                <p className="mb-0 text-muted">Social network accounts are at risk check your <span className="badge bg-success-transparent fw-medium mx-1">login</span> details</p>
                                                                <span className="mb-0 d-block text-muted fs-12">9 hrs ago</span>
                                                            </div>
                                                            <div className="ms-auto">
                                                                <span className="float-end badge bg-white text-default">
                                                                    15,Sep 2023
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    </ListGroup.Item>
                                    <ListGroup.Item as='li' className='read'>
                                        <div>
                                            <Link to="#">
                                                <div className="d-flex align-items-top mt-0 flex-wrap">
                                                    <div className="avatar avatar-md online me-3 avatar-rounded">
                                                        <img alt="avatar" src={ALLImages('face2')} />
                                                    </div>
                                                    <div className="flex-fill">
                                                        <div className="d-flex align-items-center gap-1">
                                                            <div className="mt-sm-0 mt-2">
                                                                <p className="mb-0 fs-14 fw-medium">Amelia</p>
                                                                <p className="mb-0 text-muted">Changed the password of gmail 4 hrs ago. <span className="badge bg-secondary">Update</span></p>
                                                                <span className="mb-0 d-block text-muted fs-12">12 hrs ago</span>
                                                            </div>
                                                            <div className="ms-auto">
                                                                <span className="float-end badge bg-white text-default">
                                                                    12,Sep 2023
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    </ListGroup.Item>
                                    <ListGroup.Item as='li' className='read'>
                                        <div>
                                            <Link to="#">
                                                <div className="d-flex align-items-top mt-0 flex-wrap">
                                                    <div className="avatar avatar-md online me-3 avatar-rounded">
                                                        <img alt="avatar" src={ALLImages('face14')} />
                                                    </div>
                                                    <div className="flex-fill">
                                                        <div className="d-flex align-items-center gap-1">
                                                            <div className="mt-sm-0 mt-2">
                                                                <p className="mb-0 fs-14 fw-medium">David</p>
                                                                <p className="mb-0 text-muted">Tried calling you 5 times but was not reachable.</p>
                                                                <span className="mb-0 d-block text-muted fs-12">25 mins ago</span>
                                                            </div>
                                                            <div className="ms-auto">
                                                                <span className="float-end badge bg-white text-default">
                                                                    12,Sep 2023
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    </ListGroup.Item>
                                </ListGroup>
                            </Card.Body>
                        </Card>
                        <div className="text-center">
                            <button className="btn btn-info-transparent btn-loader my-3 mx-auto">
                                <span className="me-2">Loading</span>
                                <span className="loading"><i className="ri-loader-4-line fs-16"></i></span>
                            </button>
                        </div>
                    </Col>
                </Row>
            </div>
        </Fragment>
    );
};

export default Notification;