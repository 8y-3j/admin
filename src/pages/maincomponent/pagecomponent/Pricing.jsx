import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Card, Col, Nav, Row, Tab } from 'react-bootstrap';


const Pricing = () => {
    return (
        <Fragment>
            <Pageheader homepage='Pricing' activepage='Pages' page='Pricing' />

            <Row className="d-flex align-items-center justify-content-center mb-5">
                <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                    <Card className="custom-card pricing-card p-4">
                        <Card.Body className="p-0">
                            <div className="pb-4">
                                <h5 className="fw-medium mb-1">Business</h5>
                                <span className="fs-12 mb-1 text-muted d-block">For Basic Business purpose !</span>
                                <span className="mb-1 fw-medium d-block">Best price is $29</span>
                            </div>
                            <ul className="list-unstyled pricing-body text-muted mb-0">
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Storage Capacity<span className="badge bg-light text-default border ms-2">1Tb</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$12</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm1" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$9</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm2" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Visitors Monitoring
                                        </span>
                                        <span className="ms-auto fw-medium text-default">Free</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm3" />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">24/7</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm4" />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$10</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm5" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Ios &amp; Android ready
                                        </span>
                                        <span className="ms-auto fw-medium text-default">Free</span>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                        <div className="card-footer border-top-0 text-center p-0 pt-3">
                            <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                <span className="fs-13 fw-medium">Vat Tax</span>
                                <span className="fs-16 fw-medium">$10</span>
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <span className="fs-13 fw-medium">Total</span>
                                <span className="fs-4 fw-medium text-primary">$29</span>
                            </div>
                            <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                <span className="ms-4 me-4">Select</span>
                            </button>
                        </div>
                    </Card>
                </Col>
                <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                    <Card className="custom-card pricing-card p-4 border border-primary overflow-hidden">
                        <Card.Body className="p-0">
                            <span className="pricing-new shadow">New</span>
                            <div className="pb-4 d-fle align-items-start">
                                <div>
                                    <h5 className="fw-medium mb-1">Advanced</h5>
                                    <span className="fs-12 mb-1 text-muted d-block">For Advanced business purpose !</span>
                                    <span className="mb-1 fw-medium d-block">Best price is $599</span>
                                </div>
                            </div>
                            <ul className="list-unstyled pricing-body text-muted mb-0">
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 bg-primary-transparent border border-primary">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm6" defaultChecked />
                                        </div>
                                        <span className="ms-2 d-flex-align-items-center my-auto">
                                            Storage Capacity<span className="badge bg-success-transparent border border-success ms-2">5Tb</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$140</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm7" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$100</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm8" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Visitors Monitoring
                                        </span>
                                        <span className="ms-auto fw-medium text-default">Free</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border bg-primary-transparent border-primary">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm9" defaultChecked />
                                        </div>
                                        <span className="ms-2 d-flex-align-items-center my-auto">
                                            Online Support<span className="badge bg-success-transparent border border-success ms-2">24/7</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">245</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm10" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$154</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm11" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Ios &amp; Android ready
                                        </span>
                                        <span className="ms-auto fw-medium text-default">Free</span>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                        <div className="card-footer border-top-0 text-center p-0 pt-3">
                            <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                <span className="fs-13 fw-medium">Vat Tax</span>
                                <span className="fs-16 fw-medium">$49</span>
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <span className="fs-13 fw-medium">Total</span>
                                <span className="fs-4 fw-medium text-primary">$599</span>
                            </div>
                            <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                <span className="ms-4 me-4">Select</span>
                            </button>
                        </div>
                    </Card>
                </Col>
                <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                    <Card className="custom-card pricing-card p-4">
                        <Card.Body className="p-0">
                            <div className="pb-4">
                                <h5 className="fw-medium mb-1">Regular</h5>
                                <span className="fs-12 mb-1 text-muted d-block">For Regular business purpose !</span>
                                <span className="mb-1 fw-medium d-block">Best price is $79</span>
                            </div>
                            <ul className="list-unstyled pricing-body text-muted mb-0">
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm12" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Storage Capacity<span className="badge bg-light text-default border ms-2">2Tb</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$29</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm13" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$10</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm14" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Visitors Monitoring
                                        </span>
                                        <span className="ms-auto fw-medium text-default">Free</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm15" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$30</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm16" />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$10</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm17" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Ios &amp; Android ready
                                        </span>
                                        <span className="ms-auto fw-medium text-default">Free</span>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                        <div className="card-footer border-top-0 text-center p-0 pt-3">
                            <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                <span className="fs-13 fw-medium">Vat Tax</span>
                                <span className="fs-16 fw-medium">$29</span>
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <span className="fs-13 fw-medium">Total</span>
                                <span className="fs-4 fw-medium text-primary">$79</span>
                            </div>
                            <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                <span className="ms-4 me-4">Select</span>
                            </button>
                        </div>
                    </Card>
                </Col>
                <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                    <Card className="custom-card pricing-card p-4">
                        <Card.Body className="p-0">
                            <div className="pb-4">
                                <h5 className="fw-medium mb-1">Premium</h5>
                                <span className="fs-12 mb-1 text-muted d-block">For Premium business purpose !</span>
                                <span className="mb-1 fw-medium d-block">Best price is $129</span>
                            </div>
                            <ul className="list-unstyled pricing-body text-muted mb-0">
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm18" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Storage Capacity<span className="badge bg-light text-default border ms-2">3Tb</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$59</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm19" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$20</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm20" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Visitors Monitoring
                                        </span>
                                        <span className="ms-auto fw-medium text-default">Free</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm21" />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$40</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm22" />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                        </span>
                                        <span className="ms-auto fw-medium text-default">$20</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center p-2 rounded-3 border">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" value="" id="checkebox-sm23" defaultChecked />
                                        </div>
                                        <span className="ms-2 my-auto">
                                            Ios &amp; Android ready
                                        </span>
                                        <span className="ms-auto fw-medium text-default">Free</span>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                        <div className="card-footer border-top-0 text-center p-0 pt-3">
                            <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                <span className="fs-13 fw-medium">Vat Tax</span>
                                <span className="fs-16 fw-medium">$10</span>
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <span className="fs-13 fw-medium">Total</span>
                                <span className="fs-4 fw-medium text-primary">$129</span>
                            </div>
                            <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                <span className="ms-4 me-4">Select</span>
                            </button>
                        </div>
                    </Card>
                </Col>
            </Row>
            <Row>
                <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                    <Col xl={12}>
                        <div className="d-flex justify-content-center mb-4">

                            <Nav as='ul' variant="pills" className='mb-3 tab-style-6 bg-primary-transparent'>
                                <Nav.Item as='li'>
                                    <Nav.Link eventKey="first">Monthly</Nav.Link>
                                </Nav.Item>
                                <Nav.Item as='li'>
                                    <Nav.Link eventKey="second">Yearly</Nav.Link>
                                </Nav.Item>
                            </Nav>
                        </div>
                    </Col>
                    <Col xl={12}>
                        <Tab.Content>
                            <Tab.Pane eventKey="first" className="p-0 border-0">
                                <Row className="d-flex align-items-center justify-content-center">
                                    <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                                        <Card className="custom-card pricing-card p-4">
                                            <Card.Body className="p-0">
                                                <div className="pb-4">
                                                    <h5 className="fw-medium mb-1">Business</h5>
                                                    <span className="fs-12 mb-1 text-muted d-block">For Basic Business purpose !</span>
                                                    <span className="mb-1 fw-medium d-block">Best price is $29</span>
                                                </div>
                                                <ul className="list-unstyled pricing-body text-muted mb-0">
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm24" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Storage Capacity<span className="badge bg-light text-default border ms-2">1Tb</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$12</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm25" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$9</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm26" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Visitors Monitoring
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm27" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">24/7</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm28" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$10</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm29" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Ios &amp; Android ready
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </Card.Body>
                                            <div className="card-footer border-top-0 text-center p-0 pt-3">
                                                <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                                    <span className="fs-13 fw-medium">Vat Tax</span>
                                                    <span className="fs-16 fw-medium">$10</span>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <span className="fs-13 fw-medium">Total</span>
                                                    <span className="fs-4 fw-medium text-primary">$29</span>
                                                </div>
                                                <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                                    <span className="ms-4 me-4">Select</span>
                                                </button>
                                            </div>
                                        </Card>
                                    </Col>
                                    <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                                        <Card className="custom-card pricing-card p-4 border border-primary overflow-hidden">
                                            <Card.Body className="p-0">
                                                <span className="pricing-new shadow">New</span>
                                                <div className="pb-4 d-fle align-items-start">
                                                    <div>
                                                        <h5 className="fw-medium mb-1">Advanced</h5>
                                                        <span className="fs-12 mb-1 text-muted d-block">For Advanced business purpose !</span>
                                                        <span className="mb-1 fw-medium d-block">Best price is $599</span>
                                                    </div>
                                                </div>
                                                <ul className="list-unstyled pricing-body text-muted mb-0">
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 bg-primary-transparent border border-primary">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm30" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 d-flex-align-items-center my-auto">
                                                                Storage Capacity<span className="badge bg-success-transparent border border-success ms-2">5Tb</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$140</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm31" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$100</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm32" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Visitors Monitoring
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border bg-primary-transparent border-primary">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm33" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 d-flex-align-items-center my-auto">
                                                                Online Support<span className="badge bg-success-transparent border border-success ms-2">24/7</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">245</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm34" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$154</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm35" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Ios &amp; Android ready
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </Card.Body>
                                            <div className="card-footer border-top-0 text-center p-0 pt-3">
                                                <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                                    <span className="fs-13 fw-medium">Vat Tax</span>
                                                    <span className="fs-16 fw-medium">$49</span>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <span className="fs-13 fw-medium">Total</span>
                                                    <span className="fs-4 fw-medium text-primary">$599</span>
                                                </div>
                                                <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                                    <span className="ms-4 me-4">Select</span>
                                                </button>
                                            </div>
                                        </Card>
                                    </Col>
                                    <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                                        <Card className="custom-card pricing-card p-4">
                                            <Card.Body className="p-0">
                                                <div className="pb-4">
                                                    <h5 className="fw-medium mb-1">Regular</h5>
                                                    <span className="fs-12 mb-1 text-muted d-block">For Regular business purpose !</span>
                                                    <span className="mb-1 fw-medium d-block">Best price is $79</span>
                                                </div>
                                                <ul className="list-unstyled pricing-body text-muted mb-0">
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm36" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Storage Capacity<span className="badge bg-light text-default border ms-2">2Tb</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$29</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm37" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$10</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm38" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Visitors Monitoring
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm39" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$30</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm40" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$10</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm41" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Ios &amp; Android ready
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </Card.Body>
                                            <div className="card-footer border-top-0 text-center p-0 pt-3">
                                                <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                                    <span className="fs-13 fw-medium">Vat Tax</span>
                                                    <span className="fs-16 fw-medium">$29</span>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <span className="fs-13 fw-medium">Total</span>
                                                    <span className="fs-4 fw-medium text-primary">$79</span>
                                                </div>
                                                <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                                    <span className="ms-4 me-4">Select</span>
                                                </button>
                                            </div>
                                        </Card>
                                    </Col>
                                    <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                                        <Card className="custom-card pricing-card p-4">
                                            <Card.Body className="p-0">
                                                <div className="pb-4">
                                                    <h5 className="fw-medium mb-1">Premium</h5>
                                                    <span className="fs-12 mb-1 text-muted d-block">For Premium business purpose !</span>
                                                    <span className="mb-1 fw-medium d-block">Best price is $129</span>
                                                </div>
                                                <ul className="list-unstyled pricing-body text-muted mb-0">
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm42" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Storage Capacity<span className="badge bg-light text-default border ms-2">3Tb</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$59</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm43" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$20</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm44" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Visitors Monitoring
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm45" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$40</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm46" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$20</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm47" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Ios &amp; Android ready
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </Card.Body>
                                            <div className="card-footer border-top-0 text-center p-0 pt-3">
                                                <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                                    <span className="fs-13 fw-medium">Vat Tax</span>
                                                    <span className="fs-16 fw-medium">$10</span>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <span className="fs-13 fw-medium">Total</span>
                                                    <span className="fs-4 fw-medium text-primary">$129</span>
                                                </div>
                                                <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                                    <span className="ms-4 me-4">Select</span>
                                                </button>
                                            </div>
                                        </Card>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane eventKey="second" className="p-0 border-0">
                                <Row className="d-flex align-items-center justify-content-center">
                                    <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                                        <Card className="custom-card pricing-card p-4">
                                            <Card.Body className="p-0">
                                                <div className="pb-4">
                                                    <h5 className="fw-medium mb-1">Business</h5>
                                                    <span className="fs-12 mb-1 text-muted d-block">For Basic Business purpose !</span>
                                                    <span className="mb-1 fw-medium d-block">Best price is $329</span>
                                                </div>
                                                <ul className="list-unstyled pricing-body text-muted mb-0">
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm48" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Storage Capacity<span className="badge bg-light text-default border ms-2">1Tb</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$12</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm49" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$9</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm50" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Visitors Monitoring
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm51" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">24/7</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm52" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$10</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm53" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Ios &amp; Android ready
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </Card.Body>
                                            <div className="card-footer border-top-0 text-center p-0 pt-3">
                                                <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                                    <span className="fs-13 fw-medium">Vat Tax</span>
                                                    <span className="fs-16 fw-medium">$29</span>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <span className="fs-13 fw-medium">Total</span>
                                                    <span className="fs-4 fw-medium text-primary">$329</span>
                                                </div>
                                                <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                                    <span className="ms-4 me-4">Select</span>
                                                </button>
                                            </div>
                                        </Card>
                                    </Col>
                                    <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                                        <Card className="custom-card pricing-card p-4 border border-primary overflow-hidden">
                                            <Card.Body className="p-0">
                                                <span className="pricing-new shadow">New</span>
                                                <div className="pb-4 d-fle align-items-start">
                                                    <div>
                                                        <h5 className="fw-medium mb-1">Advanced</h5>
                                                        <span className="fs-12 mb-1 text-muted d-block">For Advanced business purpose !</span>
                                                        <span className="mb-1 fw-medium d-block">Best price is $6,999</span>
                                                    </div>
                                                </div>
                                                <ul className="list-unstyled pricing-body text-muted mb-0">
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 bg-primary-transparent border border-primary">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm54" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 d-flex-align-items-center my-auto">
                                                                Storage Capacity<span className="badge bg-success-transparent border border-success ms-2">5Tb</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$140</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm55" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$100</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm56" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Visitors Monitoring
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border bg-primary-transparent border-primary">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm57" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 d-flex-align-items-center my-auto">
                                                                Online Support<span className="badge bg-success-transparent border border-success ms-2">24/7</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">245</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm58" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$154</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm59" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Ios &amp; Android ready
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </Card.Body>
                                            <div className="card-footer border-top-0 text-center p-0 pt-3">
                                                <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                                    <span className="fs-13 fw-medium">Vat Tax</span>
                                                    <span className="fs-16 fw-medium">$129</span>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <span className="fs-13 fw-medium">Total</span>
                                                    <span className="fs-4 fw-medium text-primary">$6,999</span>
                                                </div>
                                                <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                                    <span className="ms-4 me-4">Select</span>
                                                </button>
                                            </div>
                                        </Card>
                                    </Col>
                                    <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                                        <Card className="custom-card pricing-card p-4">
                                            <Card.Body className="p-0">
                                                <div className="pb-4">
                                                    <h5 className="fw-medium mb-1">Regular</h5>
                                                    <span className="fs-12 mb-1 text-muted d-block">For Regular business purpose !</span>
                                                    <span className="mb-1 fw-medium d-block">Best price is $899</span>
                                                </div>
                                                <ul className="list-unstyled pricing-body text-muted mb-0">
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm60" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Storage Capacity<span className="badge bg-light text-default border ms-2">2Tb</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$29</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm61" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$10</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm62" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Visitors Monitoring
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm63" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$30</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm64" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$10</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm65" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Ios &amp; Android ready
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </Card.Body>
                                            <div className="card-footer border-top-0 text-center p-0 pt-3">
                                                <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                                    <span className="fs-13 fw-medium">Vat Tax</span>
                                                    <span className="fs-16 fw-medium">$59</span>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <span className="fs-13 fw-medium">Total</span>
                                                    <span className="fs-4 fw-medium text-primary">$899</span>
                                                </div>
                                                <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                                    <span className="ms-4 me-4">Select</span>
                                                </button>
                                            </div>
                                        </Card>
                                    </Col>
                                    <Col lg={8} xl={6} xxl={3} md={8} sm={12}>
                                        <Card className="custom-card pricing-card p-4">
                                            <Card.Body className="p-0">
                                                <div className="pb-4">
                                                    <h5 className="fw-medium mb-1">Premium</h5>
                                                    <span className="fs-12 mb-1 text-muted d-block">For Premium business purpose !</span>
                                                    <span className="mb-1 fw-medium d-block">Best price is $1,129</span>
                                                </div>
                                                <ul className="list-unstyled pricing-body text-muted mb-0">
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm66" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Storage Capacity<span className="badge bg-light text-default border ms-2">3Tb</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$59</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm67" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Daily Updates<span className="badge bg-light text-default border ms-2">Unlimited</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$20</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm68" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Visitors Monitoring
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm69" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Online Support<span className="badge bg-light text-default border ms-2">24/7</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$40</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm70" />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Email Account<span className="badge bg-light text-default border ms-2">365 d</span>
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">$20</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="d-flex align-items-center p-2 rounded-3 border">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="checkebox-sm71" defaultChecked />
                                                            </div>
                                                            <span className="ms-2 my-auto">
                                                                Ios &amp; Android ready
                                                            </span>
                                                            <span className="ms-auto fw-medium text-default">Free</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </Card.Body>
                                            <div className="card-footer border-top-0 text-center p-0 pt-3">
                                                <div className="d-flex align-items-center justify-content-between mb-2 pt-2">
                                                    <span className="fs-13 fw-medium">Vat Tax</span>
                                                    <span className="fs-16 fw-medium">$49</span>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <span className="fs-13 fw-medium">Total</span>
                                                    <span className="fs-4 fw-medium text-primary">$1,129</span>
                                                </div>
                                                <button type="button" className="btn btn-lg btn-primary d-grid w-100">
                                                    <span className="ms-4 me-4">Select</span>
                                                </button>
                                            </div>
                                        </Card>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                        </Tab.Content>
                    </Col>
                </Tab.Container>
            </Row>
        </Fragment>
    );
};

export default Pricing;