import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Col, Container, Row } from 'react-bootstrap';
import ALLImages from '../../common/arreydata/Imagedata';

const Timeline = () => {
    return (
        <Fragment>
            <Pageheader homepage='Timeline' activepage='Pages' page='Timeline' />
            <div className="timeline mb-5">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="timeline-container">
                                <div className="timeline-end">
                                    <span className="avatar avatar-lg bg-primary-transparent backdrop-blur text-center">
                                        <span className="fs-13">2023</span>
                                    </span>
                                </div>
                                <div className="timeline-continue">
                                    <Row className="timeline-right">
                                        <Col md={6}>
                                            <p className="timeline-date">
                                                21 Nov 2023
                                            </p>
                                            <span className="timeline-time fs-12 text-muted fw-medium d-block">
                                                12:37PM
                                            </span>
                                        </Col>
                                        <Col md={6}>
                                            <div className="timeline-box d-flex gap-3 align-items-start">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('face11')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="timeline-text">
                                                    <h6 className="fw-medium mb-1">Christopher</h6>
                                                    <p className="mb-0 text-muted">Project assigned by the manager all<span className="badge bg-primary-transparent fw-medium mx-1">files</span>and<span className="badge bg-primary-transparent fw-medium mx-1">folders</span>were included</p>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row className="timeline-left">
                                        <Col md={6}>
                                            <div className="timeline-box d-flex gap-3 align-items-start ms-md-auto">
                                                <div className="timeline-text flex-fill">
                                                    <h6 className="fw-medium mb-1">Isabella</h6>
                                                    <p className="mb-0 text-muted">Admin and other team accepted your work request</p>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('face4')} alt="" />
                                                    </span>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col md={6}>
                                            <p className="timeline-date">
                                                30 Nov 2023
                                            </p>
                                            <span className="timeline-time fs-12 text-muted fw-medium d-block text-start">
                                                10:15AM
                                            </span>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <div className="col-12">
                                            <div className="timeline-year">
                                                <span className="avatar avatar-lg bg-success-transparent backdrop-blur text-center">
                                                    <span className="fs-13">2024</span>
                                                </span>
                                            </div>
                                        </div>
                                    </Row>
                                    <Row className="timeline-right">
                                        <Col md={6}>
                                            <p className="timeline-date">
                                                01 Jan 2024
                                            </p>
                                            <span className="timeline-time fs-12 text-muted fw-medium d-block">
                                                17:25PM
                                            </span>
                                        </Col>
                                        <Col md={6}>
                                            <div className="timeline-box d-flex gap-3 align-items-start">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('face7')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="timeline-text">
                                                    <h6 className="fw-medium mb-1">Scarlett</h6>
                                                    <p className="mb-0 text-muted">Temporary data will be <span className="badge bg-danger-transparent fw-medium mx-1">deleted</span> once dedicated time complated</p>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row className="timeline-left">
                                        <Col md={6}>
                                            <div className="timeline-box d-flex gap-3 align-items-start ms-md-auto">
                                                <div className="timeline-text flex-fill">
                                                    <h6 className="fw-medium mb-1">Richard</h6>
                                                    <p className="mb-0 text-muted">Approved date for sanction of loan is verified <i className="ri-checkbox-circle-line text-success ms-1 fs-16 align-middle"></i></p>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('face9')} alt="" />
                                                    </span>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col md={6}>
                                            <p className="timeline-date">
                                                19 Dec 2024
                                            </p>
                                            <span className="timeline-time fs-12 text-muted fw-medium d-block text-start">
                                                11:55AM
                                            </span>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <div className="col-12">
                                            <div className="timeline-year">
                                                <span className="avatar avatar-lg bg-danger-transparent backdrop-blur text-center">
                                                    <span className="fs-13"> 2024</span>
                                                </span>
                                            </div>
                                        </div>
                                    </Row>
                                    <Row className="timeline-right">
                                        <Col md={6}>
                                            <p className="timeline-date">
                                                25 Nov 2024
                                            </p>
                                            <span className="timeline-time fs-12 text-muted fw-medium d-block">
                                                07:45AM
                                            </span>
                                        </Col>
                                        <Col md={6}>
                                            <div className="timeline-box d-flex gap-3 align-items-start">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('face14')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="timeline-text">
                                                    <h6 className="fw-medium mb-1">Benjamin</h6>
                                                    <p className="mb-0 text-muted">Social network accounts are at risk check your <span className="badge bg-success-transparent fw-medium mx-1">login</span> details</p>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row className="timeline-left">
                                        <Col md={6}>
                                            <div className="timeline-box d-flex gap-3 align-items-start ms-md-auto">
                                                <div className="timeline-text flex-fill">
                                                    <h6 className="fw-medium mb-1">Olivia</h6>
                                                    <p className="mb-0 text-muted">Changed the password of gmail 4 hrs ago. <span className="badge bg-secondary">Update</span></p>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('face2')} alt="" />
                                                    </span>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col md={6}>
                                            <p className="timeline-date">
                                                16 Dec 2024
                                            </p>
                                            <span className="timeline-time fs-12 text-muted fw-medium d-block text-start">
                                                15:56PM
                                            </span>
                                        </Col>
                                    </Row>
                                </div>
                                <div className="timeline-start">
                                    <span className="avatar avatar-lg bg-warning-transparent backdrop-blur text-center">
                                        <span className="fs-13">2024</span>
                                    </span>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
        </Fragment>
    );
};

export default Timeline;