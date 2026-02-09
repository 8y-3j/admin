import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Form, InputGroup, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import Select from 'react-select';
import { Currency } from '../../../common/arreydata/Select2data';
import { Link } from 'react-router-dom';
import Flatpickr from "react-flatpickr";


//function for increment and decrement 
// *****************************************************

export const QuantityInput = ({ initialValue }) => {
    const [quantity, setQuantity] = useState(initialValue);

    const handleIncrement = () => {
        if (quantity < 9) {
        setQuantity((prevQuantity) => prevQuantity + 1);
    }
    };

    const handleDecrement = () => {
        if (quantity > 0) {
            setQuantity((prevQuantity) => prevQuantity - 1);
        }
    };

    return (
        <InputGroup className="border rounded flex-nowrap">
            <InputGroup.Text className="btn btn-icon btn-primary flex-fill product-quantity-minus" onClick={handleDecrement}>
                <i className="ri-subtract-line"></i>
            </InputGroup.Text>
            <span className="form-control form-control-sm border-0 text-center " aria-label="quantity">{quantity}</span>
            <InputGroup.Text className="btn btn-icon btn-primary flex-fill product-quantity-plus" onClick={handleIncrement}>
                <i className="ri-add-line"></i>
            </InputGroup.Text>
        </InputGroup>
    );
};
// *****************************************************

const Createinvoice = () => {

    return (
        <Fragment>
            <Pageheader homepage='Create Invoice' activepage='Invoice' page='Create Invoice' />
            <Row>
                <Col xl={9}>
                    <Card className="custom-card">
                        <Card.Header className="d-md-flex d-block">
                            <div className="h5 mb-0 d-sm-flex d-block align-items-center">
                                <div>
                                    <img src={ALLImages('logo5')} alt="" />
                                </div>
                                <div className="ms-sm-2 ms-0 mt-sm-0 mt-2">
                                    <Form.Control type="text" className="form-control-light form-control-sm" placeholder="Invoice Title" defaultValue="INV TITLE" />
                                </div>
                                <div className="mx-2">:</div>
                                <div className="mt-sm-0 mt-2">
                                    <Form.Control type="text" className="form-control-light form-control-sm" placeholder="Invoice ID" defaultValue="INV ID" />
                                </div>
                            </div>
                            <div className="ms-auto mt-md-0 mt-2">
                                <button className="btn btn-sm btn-primary me-2">Save As PDF<i className="ri-file-pdf-line ms-1 align-middle d-inline-block"></i></button>
                                <button className="btn btn-sm btn-icon btn-secondary-light me-2"><i className="bi bi-plus-lg"></i></button>
                                <button className="btn btn-sm btn-icon btn-success-light me-2"><i className="bi bi-download"></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-3">
                                <Col xl={12}>
                                    <Row>
                                        <Col xl={4} lg={4} md={6} sm={6}>
                                            <p className="dw-semibold mb-2">
                                                Billing From :
                                            </p>
                                            <Row className="gy-2">
                                                <Col xl={12}>
                                                    <Form.Control type="text" className="form-control-light" id="Company-Name" placeholder="Company Name" defaultValue="SPRUKO TECHNOLOGIES" />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Control as='textarea' className="form-control-light" id="company-address" placeholder="Enter Address" rows={3} />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Control type="text" className="form-control-light" id="company-mail" placeholder="Company Email" defaultValue="" />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Control type="text" className="form-control-light" id="company-phone" placeholder="Phone Number" defaultValue="" />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Control as='textarea' className="form-control-light" id="invoice-subject" placeholder="Subject" rows={4} />
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col xl={4} lg={4} md={6} sm={6} className="ms-auto mt-sm-0 mt-3">
                                            <p className="dw-semibold mb-2">
                                                Billing To :
                                            </p>
                                            <Row className="gy-2">
                                                <Col xl={12}>
                                                    <Form.Control type="text" className="form-control-light" id="customer-Name" placeholder="Customer Name" defaultValue="Toni Stark" />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Control as='textarea' className="form-control-light" id="customer-address" placeholder="Enter Address" rows={3} />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Control type="text" className="form-control-light" id="customer-mail" placeholder="Customer Email" defaultValue="" />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Control type="text" className="form-control-light" id="customer-phone" placeholder="Phone Number" defaultValue="" />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Control type="text" className="form-control-light" id="zip-code" placeholder="Zip Code" defaultValue="" />
                                                </Col>
                                                <Col xl={12} className="choices-control">
                                                    <p className="dw-semibold mb-2 mt-2">
                                                        Currency :
                                                    </p>
                                                    <Select options={Currency} className='light-select' classNamePrefix="Select2" placeholder='Selection 1' />
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>
                                </Col>
                                <Col xl={3}>
                                    <Form.Label htmlFor="invoice-number">Invoice ID</Form.Label>
                                    <Form.Control type="text" className="form-control-light" id="invoice-number" placeholder="Inv No" defaultValue="#SPK120219890" />
                                </Col>
                                <Col xl={3}>
                                    <Form.Label htmlFor="invoice-date-issued">Date Issued</Form.Label>
                                    <Flatpickr className='form-control form-control-light' placeholder='Choose date' />
                                </Col>
                                <Col xl={3}>
                                    <Form.Label htmlFor="invoice-date-due">Due Date</Form.Label>
                                    <Flatpickr className='form-control form-control-light' placeholder='Choose date' />
                                </Col>
                                <Col xl={3}>
                                    <Form.Label htmlFor="invoice-due-amount">Due Amount</Form.Label>
                                    <Form.Control type="text" className="form-control-light" id="invoice-due-amount" placeholder="Enter Amount" defaultValue="$12,983.78" />
                                </Col>
                                <Col xl={12}>
                                    <div className="table-responsive">
                                        <table className="table nowrap text-nowrap border mt-3">
                                            <thead>
                                                <tr>
                                                    <th>PRODUCT NAME</th>
                                                    <th>DESCRIPTION</th>
                                                    <th>QUANTITY</th>
                                                    <th>PRICE PER UNIT</th>
                                                    <th>TOTAL</th>
                                                    <th>ACTION</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <Form.Control type="text" className="form-control-light" placeholder="Enter Product Name" />
                                                    </td>
                                                    <td>
                                                        <Form.Control as='textarea' rows={1} className="form-control-light" placeholder="Enter Description" />
                                                    </td>
                                                    <td className="invoice-quantity-container">
                                                       
                                                        <QuantityInput initialValue={1} />
                                                    </td>
                                                    <td><Form.Control className="form-control-light" placeholder="" type="text" defaultValue="$60.00" /></td>
                                                    <td><Form.Control className="form-control-light" placeholder="" type="text" defaultValue="$120.00" /></td>
                                                    <td>
                                                        <Button variant='danger-light' size='sm' className="btn-icon"><i className="ri-delete-bin-5-line"></i></Button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <Form.Control type="text" className="form-control-light" placeholder="Enter Product Name" />
                                                    </td>
                                                    <td>
                                                        <Form.Control as='textarea' rows={1} className="form-control-light" placeholder="Enter Description"/>
                                                    </td>
                                                    <td className="invoice-quantity-container">
                                                      
                                                        <QuantityInput initialValue={3} />
                                                    </td>
                                                    <td><Form.Control className="form-control-light" placeholder="Enter Amount" type="text" /></td>
                                                    <td><Form.Control className="form-control-light" placeholder="Enter Amount" type="text" /></td>
                                                    <td>
                                                        <Button variant='danger-light' size='sm' className="btn-icon"><i className="ri-delete-bin-5-line"></i></Button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={6} className="border-bottom-0"><Link className="btn btn-light" to="#"><i className="bi bi-plus-lg"></i> Add Product</Link></td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={4}></td>
                                                    <td colSpan={2}>
                                                        <table className="table table-sm text-nowrap mb-0 table-borderless">
                                                            <tbody>
                                                                <tr>
                                                                    <th scope="row">
                                                                        <div className="fw-medium">Sub Total :</div>
                                                                    </th>
                                                                    <td>
                                                                        <Form.Control type="text" className="form-control-light invoice-amount-input" placeholder="Enter Amount" defaultValue="$1209.89" />
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th scope="row">
                                                                        <div className="fw-medium">Avail Discount :</div>
                                                                    </th>
                                                                    <td>
                                                                        <Form.Control type="text" className="form-control-light invoice-amount-input" placeholder="Enter Amount" defaultValue="$29.98" />
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th scope="row">
                                                                        <div className="fw-medium">Coupon Discount <span className="text-success">(10%)</span> :</div>
                                                                    </th>
                                                                    <td>
                                                                        <Form.Control type="text" className="form-control-light invoice-amount-input" placeholder="Enter Amount" defaultValue="$129.00" />
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th scope="row">
                                                                        <div className="fw-medium">Vat <span className="text-danger">(20%)</span> :</div>
                                                                    </th>
                                                                    <td>
                                                                        <Form.Control type="text" className="form-control-light invoice-amount-input" placeholder="Enter Amount" defaultValue="$258.00" />
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th scope="row">
                                                                        <div className="fw-medium">Due Till Date :</div>
                                                                    </th>
                                                                    <td>
                                                                        <Form.Control type="text" className="form-control-light invoice-amount-input" placeholder="Enter Amount" defaultValue="$0.00" />
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th scope="row">
                                                                        <div className="fs-14 fw-medium">Total :</div>
                                                                    </th>
                                                                    <td>
                                                                        <Form.Control type="text" className="form-control-light invoice-amount-input" placeholder="Enter Amount" defaultValue="$1,071.89" />
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Col>
                                <Col xl={12}>
                                    <div>
                                        <Form.Label htmlFor="invoice-note">Note:</Form.Label>
                                        <Form.Control as='textarea' className="form-control-light" id="invoice-note" rows={3} defaultValue='Once the invoice has been verified by the accounts payable team and recorded, the only task left is to send it for approval before releasing the payment'/>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                        <div className="card-footer text-end">
                            <Button variant='light' className="m-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>Preview</Button>
                            <Button variant='primary' className="m-1">Send Invoice <i className="ri-send-plane-2-line ms-1 align-middle d-inline-block"></i></Button>
                        </div>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Mode Of Payment
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-3">
                                <Col xl={12}>
                                    <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                        <input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
                                        <label className="btn btn-outline-light mt-sm-0 mt-1" htmlFor="btnradio2">UPI</label>
                                        <input type="radio" className="btn-check" name="btnradio" id="btnradio3" defaultChecked />
                                        <label className="btn btn-outline-light mt-sm-0 mt-1" htmlFor="btnradio3">Credit/Debit Card</label>
                                    </div>
                                </Col>
                                <Col xl={12}>
                                    <Form.Control type="text" className="form-control-light" placeholder="Card Holder Name" />
                                </Col>
                                <Col xl={12}>
                                    <Form.Control type="text" className="form-control-light" id="invoice-payment-cardname" placeholder="Card Number" defaultValue="1234 5678 9087 XXXX" />
                                    <Form.Label htmlFor="invoice-payment-cardname" className="mb-0"><Link className="text-danger fs-11" to="#">Enter valid card number*</Link></Form.Label>
                                </Col>
                                <Col xl={12}>
                                    <Form.Control type="text" className="form-control-light mb-2" placeholder="Enter OTP" />
                                </Col>
                                <Col xl={12}>
                                    <div className="alert alert-success" role="alert">
                                        Please Make sure to pay the invoice bill within 30 days.
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Createinvoice;