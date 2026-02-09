import { Fragment } from 'react';
import { Accordion, Card, Col, Form, Row } from 'react-bootstrap';
import Pageheader from '../../layout/layoutpages/Pageheader';

const Faqs = () => {
    return (
        <Fragment>
            <Pageheader homepage='Faqs' activepage='Pages' page='Faqs' />

            <Row className="justify-content-center mb-5">
                <Col xl={12}>
                    <Row className="justify-content-center">
                        <Col xl={6}>
                            <div className="text-center p-3 faq-header mb-4">
                                <h5 className="mb-1 text-primary op-5 fw-medium">F.A.Q's</h5>
                                <h4 className="mb-1 fw-medium">Frequently Asked Questions</h4>
                                <p className="fs-15 text-muted op-7">We have shared some of the most frequently asked questions to help you out! </p>
                            </div>
                        </Col>
                    </Row>
                </Col>
                <Col xl={10}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header>
                                    <div className="card-title">
                                        General Topics ?
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <Accordion className='accordion-customicon1 accordion-primary' defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header>Where can I subscribe to your newsletter?</Accordion.Header>
                                            <Accordion.Body>
                                                <strong>This is the first item's accordion body.</strong> It is shown by
                                                default, until the collapse plugin adds the appropriate classes that we
                                                use to style each element
                                                <code> .accordion-body</code>, though the transition does limit overflow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header>Where can in edit my address?</Accordion.Header>
                                            <Accordion.Body>
                                                <strong>This is the first item's accordion body.</strong> It is shown by
                                                default, until the collapse plugin adds the appropriate classes that we
                                                use to style each element
                                                <code> .accordion-body</code>, though the transition does limit overflow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header>What are your opening hours?</Accordion.Header>
                                            <Accordion.Body>
                                                <strong>This is the first item's accordion body.</strong> It is shown by
                                                default, until the collapse plugin adds the appropriate classes that we
                                                use to style each element
                                                <code> .accordion-body</code>, though the transition does limit overflow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="3">
                                            <Accordion.Header>Do I have the right to return an item?</Accordion.Header>
                                            <Accordion.Body>
                                                <strong>This is the first item's accordion body.</strong> It is shown by
                                                default, until the collapse plugin adds the appropriate classes that we
                                                use to style each element
                                                <code> .accordion-body</code>, though the transition does limit overflow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header>
                                    <div className="card-title">
                                        Customer Support ?
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <Accordion className='accordion-customicon1 accordion-primary' defaultActiveKey="1">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header>What is the order procedure?</Accordion.Header>
                                            <Accordion.Body>
                                                <strong>This is the first item's accordion body.</strong> It is shown by
                                                default, until the collapse plugin adds the appropriate classes that we
                                                use to style each element
                                                <code> .accordion-body</code>, though the transition does limit overflow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header>How and when do I receive the invoices?</Accordion.Header>
                                            <Accordion.Body>
                                                <strong>This is the first item's accordion body.</strong> It is shown by
                                                default, until the collapse plugin adds the appropriate classes that we
                                                use to style each element
                                                <code> .accordion-body</code>, though the transition does limit overflow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header>Which method of ordering is best for me?</Accordion.Header>
                                            <Accordion.Body>
                                                <strong>This is the first item's accordion body.</strong> It is shown by
                                                default, until the collapse plugin adds the appropriate classes that we
                                                use to style each element
                                                <code> .accordion-body</code>, though the transition does limit overflow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="3">
                                            <Accordion.Header> What does an order cost?</Accordion.Header>
                                            <Accordion.Body>
                                                <strong>This is the first item's accordion body.</strong> It is shown by
                                                default, until the collapse plugin adds the appropriate classes that we
                                                use to style each element
                                                <code> .accordion-body</code>, though the transition does limit overflow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header>
                                    <div className="card-title">
                                        Still Have Questions ?
                                        <span className="subtitle fw-normal text-muted d-block fs-12">
                                            You can post your questions here,our support team is always active.
                                        </span>
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <Row className="gy-3">
                                        <Col xl={6}>
                                            <Form.Label htmlFor="user-name">Your Name</Form.Label>
                                            <Form.Control type="text" className="form-control-light" id="user-name" placeholder="Enter Your Name" />
                                        </Col>
                                        <Col xl={6}>
                                            <Form.Label htmlFor="user-email">Email Id</Form.Label>
                                            <Form.Control type="text" className="form-control-light" id="user-email" placeholder="Enter Email" />
                                        </Col>
                                        <Col xl={12}>
                                            <Form.Label htmlFor="text-area">Textarea</Form.Label>
                                            <Form.Control as='textarea' className="form-control form-control-light" placeholder="Enter your question here" id="text-area" rows={2}></Form.Control>
                                        </Col>
                                    </Row>
                                </Card.Body>
                                <div className="card-footer">
                                    <button className="btn btn-primary btn-wave float-end">Send</button>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Faqs;