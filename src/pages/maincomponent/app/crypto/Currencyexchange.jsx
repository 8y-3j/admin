import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import Select from 'react-select'
import { Vaccemcies, bitcoinData } from '../../../common/arreydata/Select2data';
import ALLImages from '../../../common/arreydata/Imagedata';
import { BTC_Currency_Chart, DASH_Currency_Chart, EOS_Currency_Chart, ETH_Currency_Chart, GLM_Currency_Chart, LTC_Currency_Chart, Monero_Currency_Chart, XRS_Currency_Chart } from '../../../common/reusedcomponent/Chartfunctionality';


const Currencyexchange = () => {
    return (
        <Fragment>
            <Pageheader homepage='Currency Exchange' activepage='Crypto' page='Currency Exchange' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card currency-exchange-card">
                        <Card.Body className="p-5 d-flex align-items-center justify-content-center">
                            <Container>
                                <h3 className="text-fixed-white text-center">Buy and Sell Coins without additional fees</h3>
                                <span className="d-block fs-16 text-fixed-white text-center op-8 mb-4">
                                    Buy now and get +50% extra bonus Minimum pre-sale amount 100 Crypto Coin. We accept BTC crypto-currency..
                                </span>
                                <div className="p-3 mb-4 rounded currency-exchange-area">
                                    <Row className="gy-3">
                                        <Col xxl={3} className="col-12">
                                            <Form.Control type="text" defaultValue="0.0453" placeholder="Enter Amount" />
                                        </Col>
                                        <Col xxl={2} className="col-12">
                                            <div>
                                                <Select options={Vaccemcies} classNamePrefix="Select2" defaultValue={Vaccemcies[0]} />
                                            </div>
                                        </Col>
                                        <Col xxl={2} className="col-12">
                                            <div className="fs-2 text-fixed-white text-center op-8 lh-1">
                                                =
                                            </div>
                                        </Col>
                                        <Col xxl={3} className="col-12">
                                            <Form.Control type="text" defaultValue="1350.93" placeholder="Exchange Amount" />
                                        </Col>
                                        <Col xxl={2} className="col-12">
                                            <Select options={bitcoinData} classNamePrefix="Select2" defaultValue={bitcoinData[0]} />
                                        </Col>
                                    </Row>
                                </div>
                                <div className="text-center">
                                    <button className="btn btn-success btn-wave">Exchange Now</button>
                                </div>
                            </Container>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row className="justify-content-center">
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body >
                            <div className="d-flex align-items-top justify-content-between flex-wrap">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-xs">
                                                <img src={ALLImages('svg11')} alt="" />
                                            </span>
                                        </div>
                                        <h6 className="fw-medium mb-0">Bitcoin - BTC</h6>
                                    </div>
                                    <span className="fs-25 d-flex align-items-center">24.3% <span className="fs-12 text-warning op-7 ms-2">+0.59<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span><span className="badge bg-success-transparent fs-10 ms-2">24H</span></span>
                                </div>
                                <div className="text-end">
                                    <span className="d-block fs-14 mb-1 text-primary">0.00434</span>
                                    <span className="d-block text-success fw-medium">$30.29</span>
                                </div>
                            </div>
                        </Card.Body>
                        <BTC_Currency_Chart/>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between flex-wrap">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-xs">
                                                <img src={ALLImages('svg1')} alt="" />
                                            </span>
                                        </div>
                                        <h6 className="fw-medium mb-0">Etherium - ETH</h6>
                                    </div>
                                    <span className="fs-25 d-flex align-items-center">17.67% <span className="fs-12 text-warning op-7 ms-2">+1.30<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></span>
                                </div>
                                <div className="text-end">
                                    <span className="d-block fs-14 mb-1 text-secondary">1.2923</span>
                                    <span className="d-block text-success fw-medium">$2,283.73</span>
                                </div>
                            </div>
                        </Card.Body>
                        <ETH_Currency_Chart/>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between flex-wrap">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-xs">
                                                <img src={ALLImages('svg12')} alt="" />
                                            </span>
                                        </div>
                                        <h6 className="fw-medium mb-0">Dash - DASH</h6>
                                    </div>
                                    <span className="fs-25 d-flex align-items-center">17.67% <span className="fs-12 text-warning op-7 ms-2">+1.30<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></span>
                                </div>
                                <div className="text-end">
                                    <span className="d-block fs-14 mb-1 text-success">1.2923</span>
                                    <span className="d-block text-success fw-medium">$2,283.73</span>
                                </div>
                            </div>
                        </Card.Body>
                        <DASH_Currency_Chart/>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between flex-wrap">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-xs">
                                                <img src={ALLImages('svg13')} alt="" />
                                            </span>
                                        </div>
                                        <h6 className="fw-medium mb-0">Litecoin - LTC</h6>
                                    </div>
                                    <span className="fs-25 d-flex align-items-center">17.67% <span className="fs-12 text-warning op-7 ms-2">+1.30<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></span>
                                </div>
                                <div className="text-end">
                                    <span className="d-block fs-14 mb-1 text-warning">1.2923</span>
                                    <span className="d-block text-success fw-medium">$2,283.73</span>
                                </div>
                            </div>
                        </Card.Body>
                        <LTC_Currency_Chart/>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between flex-wrap">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-xs">
                                                <img src={ALLImages('svg14')} alt="" />
                                            </span>
                                        </div>
                                        <h6 className="fw-medium mb-0">Ripple - XRS</h6>
                                    </div>
                                    <span className="fs-25 d-flex align-items-center">17.67% <span className="fs-12 text-warning op-7 ms-2">+1.30<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></span>
                                </div>
                                <div className="text-end">
                                    <span className="d-block fs-14 mb-1 text-pink">1.2923</span>
                                    <span className="d-block text-success fw-medium">$2,283.73</span>
                                </div>
                            </div>
                        </Card.Body>
                    <XRS_Currency_Chart/>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between flex-wrap">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-xs">
                                                <img src={ALLImages('svg15')} alt="" />
                                            </span>
                                        </div>
                                        <h6 className="fw-medium mb-0">Golem - GLM</h6>
                                    </div>
                                    <span className="fs-25 d-flex align-items-center">17.67% <span className="fs-12 text-warning op-7 ms-2">+1.30<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></span>
                                </div>
                                <div className="text-end">
                                    <span className="d-block fs-14 mb-1 text-purple">1.2923</span>
                                    <span className="d-block text-success fw-medium">$2,283.73</span>
                                </div>
                            </div>
                        </Card.Body>
                        <GLM_Currency_Chart/>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between flex-wrap">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-xs">
                                                <img src={ALLImages('svg16')} alt="" />
                                            </span>
                                        </div>
                                        <h6 className="fw-medium mb-0">Monero</h6>
                                    </div>
                                    <span className="fs-25 d-flex align-items-center">17.67% <span className="fs-12 text-warning op-7 ms-2">+1.30<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></span>
                                </div>
                                <div className="text-end">
                                    <span className="d-block fs-14 mb-1 text-danger">1.2923</span>
                                    <span className="d-block text-success fw-medium">$2,283.73</span>
                                </div>
                            </div>
                        </Card.Body>
                        <Monero_Currency_Chart/>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between flex-wrap">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-xs">
                                                <img src={ALLImages('svg17')} alt="" />
                                            </span>
                                        </div>
                                        <h6 className="fw-medium mb-0">EOS</h6>
                                    </div>
                                    <span className="fs-25 d-flex align-items-center">17.67% <span className="fs-12 text-warning op-7 ms-2">+1.30<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></span>
                                </div>
                                <div className="text-end">
                                    <span className="d-block fs-14 mb-1 text-info">1.2923</span>
                                    <span className="d-block text-success fw-medium">$2,283.73</span>
                                </div>
                            </div>
                        </Card.Body>
                        <EOS_Currency_Chart/>
                    </Card>
                </Col>
                <Col xl={12}>
                    <div className="text-center my-4">
                        <button className="btn btn-primary-light" type="button">
                            <span className="spinner-border spinner-border-sm align-middle me-1" role="status"
                                aria-hidden="true"></span>
                            Loading...
                        </button>
                    </div>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Currencyexchange;