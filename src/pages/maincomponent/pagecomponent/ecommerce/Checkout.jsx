import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, ButtonGroup, Card, Col, FloatingLabel, Form, InputGroup, ListGroup, Modal, Nav, Row, Tab } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { shippingMethods } from '../../../common/arreydata/Commondata';
import Select from 'react-select'
import { City, State } from '../../../common/arreydata/Select2data';
import { Link } from 'react-router-dom';


const Checkout = () => {

    //modal function

    const [modalshow, setShowmodal] = useState(false);

    const handlemodalClose = () => setShowmodal(false);
    const handlemodalShow = () => setShowmodal(true);

    //Shipping check method

    const [selectedMethod, setSelectedMethod] = useState('shipping-method1');
    const handleFormCheckClick = (id) => {
        setSelectedMethod(id);
    };

    // function for triggering the button to nav-link eventkey
    const [activeTab, setActiveTab] = useState('first');

    const handleTabChange = (key) => {
        setActiveTab(key);
    };

    const handlePersonalDetailsClick = () => {
        handleTabChange('second');
    };

    const handleBackToShippingClick = () => {
        handleTabChange('first');
    };

    const handleContinueToPaymentClick = () => {
        handleTabChange('third');
    };

    const handleBackToPersonalInfoClick = () => {
        handleTabChange('second');
    };

    const handleContinuePaymentClick = () => {
        handleTabChange('fourth');
    };
    //Toggle button_group function
    const [selectedOption, setSelectedOption] = useState('btnradio3');

    const handleButtonClick = (id) => {
        setSelectedOption(id);
    };
    //saved card Checked function

    const [selectedCard, setSelectedCard] = useState('XXXX-XXXX-XXXX-7646');

    const handleCardSelection = (cardNumber) => {
        setSelectedCard(cardNumber);
    };

    return (
        <Fragment>
            <Pageheader homepage='Checkout' activepage='Ecommerce' page='Checkout' />

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body>
                            <Tab.Container id="left-tabs-example" activeKey={activeTab} onSelect={() => handleTabChange}>
                                <Nav as='ul' variant="pills" className='checkout-nav tab-style-2 d-sm-flex d-block border-bottom border-block-end-dashed mb-4'>
                                    <Nav.Item as='li'><Nav.Link eventKey="first" onClick={() => handleTabChange("first")}><i className="ri-truck-line me-2 align-middle"></i>Shipping</Nav.Link></Nav.Item>
                                    <Nav.Item as='li'><Nav.Link eventKey="second" onClick={() => handleTabChange("second")}><i className="ri-user-3-line me-2 align-middle"></i>Personal Details</Nav.Link></Nav.Item>
                                    <Nav.Item as='li'><Nav.Link eventKey="third" onClick={() => handleTabChange("third")}><i className="ri-bank-card-line me-2 align-middle"></i>Payment</Nav.Link></Nav.Item>
                                    <Nav.Item as='li'><Nav.Link eventKey="fourth" onClick={() => handleTabChange("fourth")}><i className="ri-checkbox-circle-line me-2 align-middle"></i>Confirmation</Nav.Link></Nav.Item>
                                </Nav>
                                <Row>
                                    <Col xl={9}>
                                        <Card className="custom-card shadow-none border">
                                            <Card.Body className="p-0 product-checkout">
                                                <Tab.Content>
                                                    <Tab.Pane className="border-0 p-0" eventKey="first">
                                                        <div className="p-4">
                                                            <p className="mb-1 fw-medium text-muted op-5 fs-20">01</p>
                                                            <div className="fs-15 fw-medium d-sm-flex d-block align-items-center justify-content-between mb-3">
                                                                <div>Shipping Address :</div>
                                                                <div className="mt-sm-0 mt-2">
                                                                    <Button variant='primary-ghost' size='sm' onClick={handlemodalShow}><i className="ri-add-line me-1 align-middle fs-14 fw-medium d-inline-block"></i>Add New Address</Button>

                                                                    <Modal show={modalshow} size='lg' onHide={handlemodalClose} centered animation={true}>
                                                                        <Modal.Header>
                                                                            <Modal.Title as='h6'>New Address</Modal.Title>
                                                                            <Button variant='' type="button" className="btn-close" onClick={handlemodalClose}></Button>
                                                                        </Modal.Header>
                                                                        <Modal.Body>
                                                                            <Row className="gy-3">
                                                                                <Col xl={6}>
                                                                                    <Form.Label htmlFor="fullname-new">Full Name</Form.Label>
                                                                                    <Form.Control type="text" id="fullname-new" placeholder="Full Name" />
                                                                                </Col>
                                                                                <Col xl={6}>
                                                                                    <Form.Label htmlFor="email-new">Email</Form.Label>
                                                                                    <Form.Control type="email" id="email-new" placeholder="email" />
                                                                                </Col>
                                                                                <Col xl={6}>
                                                                                    <Form.Label htmlFor="phonenumber-new">Phone Number</Form.Label>
                                                                                    <Form.Control type="number" id="phonenumber-new" placeholder="Phone" />
                                                                                </Col>
                                                                                <Col xl={6}>
                                                                                    <Form.Label htmlFor="address-new">Address</Form.Label>
                                                                                    <Form.Control type="text" id="address-new" placeholder="Address" />
                                                                                </Col>
                                                                                <Col xl={12}>
                                                                                    <Row>
                                                                                        <Col xl={3}>
                                                                                            <Form.Label htmlFor="pincode-new">Pincode</Form.Label>
                                                                                            <Form.Control type="number" id="pincode-new" placeholder="Pincode" />
                                                                                        </Col>
                                                                                        <Col xl={3}>
                                                                                            <Form.Label htmlFor="city-new">City</Form.Label>
                                                                                            <Form.Control type="text" id="city-new" placeholder="City" />
                                                                                        </Col>
                                                                                        <Col xl={3}>
                                                                                            <Form.Label htmlFor="state-new">State</Form.Label>
                                                                                            <Form.Control type="text" id="state-new" placeholder="State" />
                                                                                        </Col>
                                                                                        <Col xl={3}>
                                                                                            <Form.Label htmlFor="country-new">Country</Form.Label>
                                                                                            <Form.Control type="text" id="country-new" placeholder="Country" />
                                                                                        </Col>
                                                                                    </Row>
                                                                                </Col>
                                                                            </Row>
                                                                        </Modal.Body>
                                                                        <Modal.Footer>
                                                                            <Button variant="light" onClick={handlemodalClose}>Close</Button>
                                                                            <Button variant="secondary">Save Changes</Button>
                                                                        </Modal.Footer>
                                                                    </Modal>
                                                                </div>
                                                            </div>
                                                            <Row className="gy-4 mb-4">
                                                                <Col xl={6}>
                                                                    <FloatingLabel controlId="floatingTextarea" label="Full Name" className="" >
                                                                        <Form.Control type="text" placeholder="Name" defaultValue="Stark Tony" />
                                                                    </FloatingLabel>
                                                                </Col>
                                                                <Col xl={6}>
                                                                    <FloatingLabel controlId="floatingTextarea" label="Email" className="" >
                                                                        <Form.Control type="email" placeholder="name@example.com" defaultValue="tonistark2413@gmail.com" />
                                                                    </FloatingLabel>
                                                                </Col>
                                                                <Col xl={6}>
                                                                    <FloatingLabel controlId="floatingTextarea" label="Phone No" className="" >
                                                                        <Form.Control type='tel' placeholder="1234-XX-XXXX" defaultValue="(123) 322-2342" isValid />
                                                                    </FloatingLabel>
                                                                </Col>
                                                                <Col xl={6}>
                                                                    <FloatingLabel controlId="floatingTextarea" label="Address" className="" >
                                                                        <Form.Control as='textarea' type='text' placeholder="Address Here" defaultValue="1234 Elm Street,Anytown, USA" />
                                                                    </FloatingLabel>
                                                                    <Form.Check className='text-success mt-1' label=' Same as Billing Address ?' required defaultChecked isValid />
                                                                </Col>
                                                                <Col xl={12}>
                                                                    <Row className="gy-2">
                                                                        <Col xl={3}>
                                                                            <FloatingLabel controlId="floatingTextarea" label="Pin Code" className="" >
                                                                                <Form.Control type='text' placeholder="pin code" defaultValue="123 456" isValid />
                                                                            </FloatingLabel>
                                                                        </Col>
                                                                        <Col xl={3}>
                                                                            <FloatingLabel controlId="floatingTextarea" label="City" className="" >
                                                                                <Form.Control type='text' placeholder="Name" defaultValue="Anytown" />
                                                                            </FloatingLabel>
                                                                        </Col>
                                                                        <Col xl={3}>
                                                                            <FloatingLabel controlId="floatingTextarea" label="State" className="" >
                                                                                <Form.Control type='text' placeholder="Name" defaultValue="New California, Texas" />
                                                                            </FloatingLabel>
                                                                        </Col>
                                                                        <Col xl={3}>
                                                                            <FloatingLabel controlId="floatingTextarea" label="Country" className="" >
                                                                                <Form.Control type='text' placeholder="Name" defaultValue="USA" />
                                                                            </FloatingLabel>
                                                                        </Col>
                                                                    </Row>
                                                                </Col>
                                                            </Row>
                                                            <Row className="gy-3">
                                                                <p className="fs-15 fw-medium mb-1">Shipping Methods :</p>
                                                                {shippingMethods.map((method) => (
                                                                    <Col xl={6} key={method.id}>
                                                                        <div className="form-check shipping-method-container mb-0">
                                                                            <input id={method.id} name="shipping-methods" type="radio" className="form-check-input" defaultChecked={selectedMethod === method.id} onClick={() => handleFormCheckClick(method.id)} />
                                                                            <div className="form-check-label">
                                                                                <div className="d-sm-flex align-items-center justify-content-between">
                                                                                    <div className="me-2">
                                                                                        <span className="avatar avatar-md">
                                                                                            <img src={method.image} alt="" />
                                                                                        </span>
                                                                                    </div>
                                                                                    <div className="shipping-partner-details me-sm-5 me-0">
                                                                                        <p className="mb-0 fw-medium">{method.name}</p>
                                                                                        <p className="text-muted fs-11 mb-0">{method.deliveryDate}</p>
                                                                                    </div>
                                                                                    <div className="fw-medium me-sm-5 me-0">{method.price}</div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                ))}
                                                            </Row>
                                                        </div>
                                                        <div className="px-4 py-3 border-top border-block-start-dashed d-sm-flex justify-content-end">
                                                            <Button variant="success-light" onClick={handlePersonalDetailsClick}>Personal Details<i className="ri-user-3-line ms-2 align-middle d-inline-block"></i></Button>
                                                        </div>
                                                    </Tab.Pane>
                                                    <Tab.Pane className="border-0 p-0" eventKey="second">
                                                        <div className="p-4">
                                                            <p className="mb-1 fw-medium text-muted op-5 fs-20">02</p>
                                                            <div className="fs-15 fw-medium d-sm-flex d-block align-items-center justify-content-between mb-3">
                                                                <div>Personal Details :</div>
                                                            </div>
                                                            <Row className="gy-4">
                                                                <Col xl={6}>
                                                                    <Form.Label htmlFor="firstname-personal">First Name</Form.Label>
                                                                    <Form.Control type="text" id="firstname-personal" placeholder="First Name" defaultValue="Toni" />
                                                                </Col>
                                                                <Col xl={6}>
                                                                    <Form.Label htmlFor="lastname-personal">Last Name</Form.Label>
                                                                    <Form.Control type="text" id="lastname-personal" placeholder="Last Name" defaultValue="Stark" />
                                                                </Col>
                                                                <Col xl={6}>
                                                                    <Form.Label htmlFor="email-personal">Email</Form.Label>
                                                                    <Form.Control type="email" id="email-personal" placeholder="xyz@example.com" defaultValue="" />
                                                                </Col>
                                                                <Col xl={6}>
                                                                    <Form.Label htmlFor="phoneno-personal">Phone no</Form.Label>
                                                                    <Form.Control type="text" id="phoneno-personal" placeholder="(555)-555-1234" defaultValue="" />
                                                                </Col>
                                                                <Col xxl={2}>
                                                                    <Form.Label htmlFor="pincode-personal">Pincode</Form.Label>
                                                                    <Form.Control type="text" id="pincode-personal" placeholder="200017" defaultValue="" />
                                                                </Col>
                                                                <Col xxl={4}>
                                                                    <Form.Label htmlFor="choices-single-default">City</Form.Label>
                                                                    <Select options={City} classNamePrefix="Select2" placeholder='Choose one' defaultValue={City[0]} />
                                                                </Col>
                                                                <Col xxl={4}>
                                                                    <Form.Label htmlFor="choices-single-default1">State</Form.Label>
                                                                    <Select options={State} classNamePrefix="Select2" placeholder='Choose one' defaultValue={State[0]} />
                                                                </Col>
                                                                <Col xxl={2}>
                                                                    <Form.Label htmlFor="country-personal">Country</Form.Label>
                                                                    <Form.Control type="text" id="country-personal" placeholder="Country" defaultValue="USA" />
                                                                </Col>
                                                                <Col xl={12}>
                                                                    <Form.Label htmlFor="text-area">Address</Form.Label>
                                                                    <Form.Control as='textarea' id="text-area" rows={4} />
                                                                    <div className="form-check mt-1">
                                                                        <input className="form-check-input form-checked-outline form-checked-success" type="checkbox" value="" id="invalidCheck1" defaultChecked />
                                                                        <label className="form-check-label text-success fs-12" htmlFor="invalidCheck1">
                                                                        Same as Shipping Address Address ?
                                                                        </label>
                                                                    </div>
                                                                </Col>
                                                            </Row>
                                                        </div>
                                                        <div className="px-4 py-3 border-top border-block-start-dashed d-sm-flex justify-content-between">
                                                            <Button variant='danger-light' className="m-1" id="back-shipping-trigger" onClick={handleBackToShippingClick}><i className="ri-truck-line me-2 align-middle d-inline-block"></i>Back To Shipping</Button>
                                                            <Button variant='success-light' className="m-1" id="payment-trigger" onClick={handleContinueToPaymentClick}>Continue To Payment<i className="bi bi-credit-card-2-front align-middle ms-2 d-inline-block"></i></Button>
                                                        </div>
                                                    </Tab.Pane>
                                                    <Tab.Pane className="border-0 p-0" eventKey="third">
                                                        <div className="p-4">
                                                            <p className="mb-1 fw-medium text-muted op-5 fs-20">03</p>
                                                            <div className="fs-15 fw-medium d-sm-flex d-block align-items-center justify-content-between mb-3">
                                                                <div>Payment Details :</div>
                                                            </div>
                                                            <Row>
                                                                <Col xl={12}>
                                                                    <div className="mb-3">
                                                                        <label className="form-label">Delivery Address</label>
                                                                        <InputGroup>
                                                                            <Form.Control placeholder="Address" aria-label="address" aria-describedby="payment-address" defaultValue="1234 Elm Street,Anytown, USA,12345" />
                                                                            <Button variant='info-light' className="input-group-text" id="payment-address">Change</Button>
                                                                        </InputGroup>
                                                                    </div>
                                                                    <Card className="custom-card border shadow-none mb-3">
                                                                        <Card.Header>
                                                                            <div className="card-title">
                                                                                Payment Methods
                                                                            </div>
                                                                        </Card.Header>
                                                                        <Card.Body>
                                                                            <ButtonGroup className="mb-3 d-sm-flex d-block" role="group" aria-label="Basic radio toggle button group">
                                                                                <input type="radio" className="btn-check" name="btnradio" id="btnradio1" checked={selectedOption === 'btnradio1'} onChange={() => handleButtonClick('btnradio1')} />
                                                                                <label className="btn btn-outline-light text-default mt-sm-0 mt-1" htmlFor="btnradio1">
                                                                                    C.O.D (Cash on delivery)
                                                                                </label>

                                                                                <input type="radio" className="btn-check" name="btnradio" id="btnradio2" checked={selectedOption === 'btnradio2'} onChange={() => handleButtonClick('btnradio2')} />
                                                                                <label className="btn btn-outline-light text-default mt-sm-0 mt-1" htmlFor="btnradio2">
                                                                                    UPI
                                                                                </label>

                                                                                <input type="radio" className="btn-check" name="btnradio" id="btnradio3" checked={selectedOption === 'btnradio3'} onChange={() => handleButtonClick('btnradio3')} />
                                                                                <label className="btn btn-outline-light text-default mt-sm-0 mt-1" htmlFor="btnradio3">
                                                                                    Credit/Debit Card
                                                                                </label>
                                                                            </ButtonGroup>
                                                                            <Row className="gy-3">
                                                                                <Col xl={12}>
                                                                                    <Form.Label htmlFor="payment-card-number">Card Number</Form.Label>
                                                                                    <Form.Control type="text" id="payment-card-number" placeholder="Card Number" defaultValue="1245 - 5447 - 8934 - XXXX" />
                                                                                </Col>
                                                                                <Col xl={12}>
                                                                                    <Form.Label htmlFor="payment-card-name">Name On Card</Form.Label>
                                                                                    <Form.Control type="text" id="payment-card-name" placeholder="Name On Card" defaultValue="Toni Stark" />
                                                                                </Col>
                                                                                <Col xl={4}>
                                                                                    <Form.Label htmlFor="payment-cardexpiry-date">Expiration Date</Form.Label>
                                                                                    <Form.Control type="text" id="payment-cardexpiry-date" placeholder="MM/YY" defaultValue="08/2024" />
                                                                                </Col>
                                                                                <Col xl={4}>
                                                                                    <Form.Label htmlFor="payment-cvv">CVV</Form.Label>
                                                                                    <Form.Control type="text" id="payment-cvv" placeholder="XXX" defaultValue="341" />
                                                                                </Col>
                                                                                <Col xl={4}>
                                                                                    <Form.Label htmlFor="payment-security">O.T.P</Form.Label>
                                                                                    <Form.Control type="text" id="payment-security" placeholder="XXXXXX" defaultValue="183467" />
                                                                                    <Form.Label htmlFor="payment-security" className="mt-1 text-success fs-11"><sup><i className="ri-star-s-fill"></i></sup>Do not share O.T.P with anyone</Form.Label>
                                                                                </Col>
                                                                                <Col xl={12}>
                                                                                    <Form.Check label='Save this card' type="checkbox" defaultChecked isValid />
                                                                                </Col>
                                                                            </Row>
                                                                        </Card.Body>
                                                                        <div className="card-footer">
                                                                            <Row className="gy-3">
                                                                                <p className="fs-15 fw-medium mb-1">Saved Cards :</p>
                                                                                <Col xl={6}>
                                                                                    <div className="form-check payment-card-container mb-0 lh-1">
                                                                                        <input id="payment-card1" name="payment-cards" type="radio" className="form-check-input"
                                                                                            defaultChecked={selectedCard === 'XXXX-XXXX-XXXX-7646'} onClick={() => handleCardSelection('XXXX-XXXX-XXXX-7646')} />
                                                                                        <div className="form-check-label">
                                                                                            <div className="d-sm-flex d-block align-items-center justify-content-between">
                                                                                                <div className="me-2 lh-1">
                                                                                                    <span className="avatar avatar-md">
                                                                                                        <img src={ALLImages('png26')} alt="" />
                                                                                                    </span>
                                                                                                </div>
                                                                                                <div className="saved-card-details">
                                                                                                    <p className="mb-0 fw-medium">XXXX - XXXX - XXXX - 7646</p>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </Col>
                                                                                <Col xl={6}>
                                                                                    <div className="form-check payment-card-container mb-0 lh-1">
                                                                                        <input id="payment-card2" name="payment-cards" type="radio" className="form-check-input"
                                                                                            defaultChecked={selectedCard === 'XXXX-XXXX-XXXX-9556'} onClick={() => handleCardSelection('XXXX-XXXX-XXXX-9556')} />
                                                                                        <div className="form-check-label">
                                                                                            <div className="d-sm-flex d-block align-items-center justify-content-between">
                                                                                                <div className="me-2 lh-1">
                                                                                                    <span className="avatar avatar-md">
                                                                                                        <img src={ALLImages('png27')} alt="" />
                                                                                                    </span>
                                                                                                </div>
                                                                                                <div className="saved-card-details">
                                                                                                    <p className="mb-0 fw-medium">XXXX - XXXX - XXXX - 9556</p>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </Col>
                                                                            </Row>
                                                                        </div>
                                                                    </Card>
                                                                </Col>
                                                            </Row>
                                                        </div>
                                                        <div className="px-4 py-3 border-top border-block-start-dashed d-sm-flex justify-content-between">
                                                            <Button variant='danger-light' className="m-1" id="back-personal-trigger" onClick={handleBackToPersonalInfoClick}><i className="ri-user-3-line me-2 align-middle d-inline-block"></i>Back To Personal Info</Button>
                                                            <Button variant='success-light' className="m-1" id="continue-payment-trigger" onClick={handleContinuePaymentClick}>Continue Payment<i className="bi bi-credit-card-2-front align-middle ms-2 d-inline-block"></i></Button>
                                                        </div>
                                                    </Tab.Pane>
                                                    <Tab.Pane className="border-0 p-0" eventKey="fourth">
                                                        <div className="p-5 checkout-payment-success my-3">
                                                            <div className="mb-5">
                                                                <h5 className="text-success fw-medium">Payment Successful...&#129309;</h5>
                                                            </div>
                                                            <div className="mb-5">
                                                                <img src={ALLImages('png24')} alt="" className="img-fluid" />
                                                            </div>
                                                            <div className="mb-4">
                                                                <p className="mb-1 fs-14">You can track your order with Order Id <b>SPK#1FR</b> from <Link className="link-success" to="#"><u>Track Order</u></Link></p>
                                                                <p className="text-muted">Thankyou for shopping with us.</p>
                                                            </div>
                                                            <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/product/`} className="btn btn-success">Continue Shopping<i className="bi bi-cart ms-2"></i></Link>
                                                        </div>
                                                    </Tab.Pane>
                                                </Tab.Content>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col xl={3}>
                                        <Card className="custom-card shadow-none border">
                                            <Card.Header>
                                                <div className="card-title me-1">Order Summary</div><span className="badge bg-primary-transparent rounded-pill">02</span>
                                            </Card.Header>
                                            <Card.Body className="p-0">
                                                <ListGroup className="mb-0 border-0 rounded-0">
                                                    <ListGroup.Item className="border-top-0 border-start-0 border-end-0">
                                                        <div className="d-flex align-items-center flex-wrap">
                                                            <div className="me-2">
                                                                <span className="avatar avatar-lg bg-light">
                                                                    <img src={ALLImages('jpg13')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="flex-fill">
                                                                <p className="mb-0 fw-medium">Saferi Bag</p>
                                                                <p className="mb-0 text-muted fs-12">Quantity : 2  <span className="badge bg-success-transparent ms-3">30% Off</span></p>
                                                            </div>
                                                            <div>
                                                                <p className="mb-0 text-end">
                                                                    <Link aria-label="anchor" to="#">
                                                                        <i className="ri-close-line fs-16 text-muted"></i>
                                                                    </Link>
                                                                </p>
                                                                <p className="mb-0 fs-14 fw-medium">$189<span className="ms-1 text-muted fs-11 d-inline-block"><s>$329</s></span></p>
                                                            </div>
                                                        </div>
                                                    </ListGroup.Item>
                                                    <ListGroup.Item className='border-bottom border-block-end-dashed border-start-0 border-end-0'>
                                                        <div className="d-flex align-items-center flex-wrap">
                                                            <div className="me-2">
                                                                <span className="avatar avatar-lg bg-light">
                                                                    <img src={ALLImages('jpg11')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="flex-fill">
                                                                <p className="mb-0 fw-medium">Diplex Camera</p>
                                                                <p className="mb-0 text-muted fs-12">Quantity : 1  <span className="badge bg-success-transparent ms-3">10% Off</span></p>
                                                            </div>
                                                            <div>
                                                                <p className="mb-0 text-end">
                                                                    <Link aria-label="anchor" to="#">
                                                                        <i className="ri-close-line fs-16 text-muted"></i>
                                                                    </Link>
                                                                </p>
                                                                <p className="mb-0 fs-14 fw-medium">$129<span className="ms-1 text-muted fs-11 d-inline-block"><s>$139</s></span></p>
                                                            </div>
                                                        </div>
                                                    </ListGroup.Item>
                                                </ListGroup>
                                                <div className="p-3 border-bottom border-block-end-dashed">
                                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                                        <div className="fs-12 fw-medium bg-primary-transparent p-1 px-2 rounded">SPRUKO25</div>
                                                        <div className="text-success">COUPON APPLIED</div>
                                                    </div>
                                                </div>
                                                <div className="p-3 border-bottom border-block-end-dashed">
                                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                                        <div className="text-muted op-7">Sub Total</div>
                                                        <div className="fw-medium fs-14">$318</div>
                                                    </div>
                                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                                        <div className="text-muted op-7">Discount</div>
                                                        <div className="fw-medium fs-14 text-success">10% - $31.8</div>
                                                    </div>
                                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                                        <div className="text-muted op-7">Delivery Charges</div>
                                                        <div className="fw-medium fs-14 text-danger">- $29</div>
                                                    </div>
                                                    <div className="d-flex align-items-center justify-content-between">
                                                        <div className="text-muted op-7">Service Tax (18%)</div>
                                                        <div className="fw-medium fs-14">- $45.29</div>
                                                    </div>
                                                </div>
                                                <div className="p-3">
                                                    <div className="d-flex align-items-center justify-content-between">
                                                        <div className="fs-15">Total :</div>
                                                        <div className="fw-medium fs-16 text-dark"> $1,387</div>
                                                    </div>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            </Tab.Container>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Checkout;