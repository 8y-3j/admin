import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, Pagination, Row } from 'react-bootstrap';
import { invoiceData } from '../../../common/arreydata/Commondata';
import { Invoice_status } from '../../../common/reusedcomponent/Chartfunctionality';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';


const Invoicelist = () => {

    //Delete function

    const [invoicedata, setInvoiceData] = useState(invoiceData);
    const handleDelete = (invoiceId) => {
        const updatedinvoiceData = invoicedata.filter((invoice) => invoice.id !== invoiceId);
        setInvoiceData(updatedinvoiceData);
    };
    return (
        <Fragment>
            <Pageheader homepage='Invoice List' activepage='Invoice' page='Invoice List' />

            <Row>
                <Col xxl={9} xl={7}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Manage Invoices
                            </div>
                            <div className="d-flex">
                                <button className="btn btn-sm btn-primary btn-wave waves-light"><i className="ri-add-line fw-medium align-middle me-1"></i> Create Invoice</button>
                                <Dropdown className='ms-2'>
                                    <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-secondary-light btn-sm btn-wave waves-light" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">All Invoices</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">Paid Invoices</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">Pending Invoices</Dropdown.Item>
                                        <Dropdown.Item href="#/action-4">Overdue Invoices</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <thead>
                                        <tr>
                                            <th scope="col">Client</th>
                                            <th scope="col">Invoice ID</th>
                                            <th scope="col">Issued Date</th>
                                            <th scope="col">Amount</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Due Date</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {invoicedata.length === 0 ? (<tr className='text-center'><td colSpan={7}>Invoice list is Empty</td></tr>) : (
                                            invoicedata.map((invoice, index) => (
                                                <tr key={index} className="invoice-list">
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-2 lh-1">
                                                                <span className="avatar avatar-sm avatar-rounded">
                                                                    <img src={invoice.avatarSrc} alt="" />
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <p className="mb-0 fw-medium">{invoice.name}</p>
                                                                <p className="mb-0 fs-11 text-muted">{invoice.email}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Link to="#" className="fw-medium text-primary"> {invoice.invoiceNumber} </Link>
                                                    </td>
                                                    <td>{invoice.date}</td>
                                                    <td>${invoice.amount}</td>
                                                    <td>
                                                        <span className={`badge ${invoice.statusClass}`}>{invoice.status}</span>
                                                    </td>
                                                    <td>{invoice.dueDate}</td>
                                                    <td>
                                                        <button className="btn btn-primary-light btn-icon btn-sm">
                                                            <i className="ri-printer-line"></i>
                                                        </button>
                                                        <button className="btn btn-danger-light btn-icon ms-1 btn-sm invoice-btn" onClick={() => handleDelete(invoice.id)}>
                                                            <i className="ri-delete-bin-5-line"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}

                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <nav aria-label="Page navigation">
                                <Pagination className="mb-0 float-end">
                                    <Pagination.Item disabled>Previous</Pagination.Item>
                                    <Pagination.Item>{1}</Pagination.Item>
                                    <Pagination.Item active>{2}</Pagination.Item>
                                    <Pagination.Item>{3}</Pagination.Item>
                                    <Pagination.Item>Next</Pagination.Item>
                                </Pagination>
                            </nav>
                        </div>
                    </Card>
                </Col>
                <Col xxl={3} xl={5}>
                    <Card className="custom-card">
                        <Card.Body>
                            <Row className="gy-3">
                                <Col xl={6} className="pe-xl-0">
                                    <div className="p-3 border border-dashed border-2 rounded text-center">
                                        <div className="svg-icon-background bg-primary-transparent mb-3 svg-primary mx-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 24 24"><path d="M13,16H7a1,1,0,0,0,0,2h6a1,1,0,0,0,0-2ZM9,10h2a1,1,0,0,0,0-2H9a1,1,0,0,0,0,2Zm12,2H18V3a1,1,0,0,0-.5-.87,1,1,0,0,0-1,0l-3,1.72-3-1.72a1,1,0,0,0-1,0l-3,1.72-3-1.72a1,1,0,0,0-1,0A1,1,0,0,0,2,3V19a3,3,0,0,0,3,3H19a3,3,0,0,0,3-3V13A1,1,0,0,0,21,12ZM5,20a1,1,0,0,1-1-1V4.73L6,5.87a1.08,1.08,0,0,0,1,0l3-1.72,3,1.72a1.08,1.08,0,0,0,1,0l2-1.14V19a3,3,0,0,0,.18,1Zm15-1a1,1,0,0,1-2,0V14h2Zm-7-7H7a1,1,0,0,0,0,2h6a1,1,0,0,0,0-2Z" /></svg>
                                        </div>
                                        <div className="flex-fill">
                                            <h6 className="mb-2 fs-12">Total Amount</h6>
                                            <div className="pb-0 mt-0">
                                                <div>
                                                    <h4 className="fs-18 fw-medium mb-2 d-flex align-items-center justify-content-center flex-wrap">$<CountUp end={192} />.87K<span className="badge bg-primary fw-normal ms-2 fs-10">
                                                        12,345
                                                    </span> </h4>
                                                    <p className="text-muted fs-11 mb-0 lh-1">
                                                        <span className="text-success me-1 fw-medium d-inline-block">
                                                            <i className="ri-arrow-up-s-line me-1 align-middle"></i>3.25%
                                                        </span>
                                                        <span>this month</span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                                <Col xl={6}>
                                    <div className="p-3 border border-dashed border-2 rounded text-center">
                                        <div className="svg-icon-background bg-success-transparent mb-3 svg-success mx-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11.5,20h-6a1,1,0,0,1-1-1V5a1,1,0,0,1,1-1h5V7a3,3,0,0,0,3,3h3v5a1,1,0,0,0,2,0V9s0,0,0-.06a1.31,1.31,0,0,0-.06-.27l0-.09a1.07,1.07,0,0,0-.19-.28h0l-6-6h0a1.07,1.07,0,0,0-.28-.19.29.29,0,0,0-.1,0A1.1,1.1,0,0,0,11.56,2H5.5a3,3,0,0,0-3,3V19a3,3,0,0,0,3,3h6a1,1,0,0,0,0-2Zm1-14.59L15.09,8H13.5a1,1,0,0,1-1-1ZM7.5,14h6a1,1,0,0,0,0-2h-6a1,1,0,0,0,0,2Zm4,2h-4a1,1,0,0,0,0,2h4a1,1,0,0,0,0-2Zm-4-6h1a1,1,0,0,0,0-2h-1a1,1,0,0,0,0,2Zm13.71,6.29a1,1,0,0,0-1.42,0l-3.29,3.3-1.29-1.3a1,1,0,0,0-1.42,1.42l2,2a1,1,0,0,0,1.42,0l4-4A1,1,0,0,0,21.21,16.29Z" /></svg>
                                        </div>
                                        <div className="flex-fill">
                                            <h6 className="mb-2 fs-12">Total Paid</h6>
                                            <div>
                                                <h4 className="fs-18 fw-medium mb-2 d-flex align-items-center justify-content-center flex-wrap">$<CountUp end={68.83} />K<span className="badge bg-success ms-2 fs-10">
                                                    4,176
                                                </span> </h4>
                                                <p className="text-muted fs-11 mb-0 lh-1">
                                                    <span className="text-danger me-1 fw-medium d-inline-block">
                                                        <i className="ri-arrow-down-s-line me-1 align-middle"></i>1.16%
                                                    </span>
                                                    <span>this month</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                                <Col xl={6} className="pe-xl-0">
                                    <div className="p-3 border border-dashed border-2 rounded text-center">
                                        <div className="svg-icon-background bg-warning-transparent mb-3 svg-warning mx-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><path d="M19,12h-7V5c0-0.6-0.4-1-1-1c-5,0-9,4-9,9s4,9,9,9s9-4,9-9C20,12.4,19.6,12,19,12z M12,19.9c-3.8,0.6-7.4-2.1-7.9-5.9C3.5,10.2,6.2,6.6,10,6.1V13c0,0.6,0.4,1,1,1h6.9C17.5,17.1,15.1,19.5,12,19.9z M15,2c-0.6,0-1,0.4-1,1v6c0,0.6,0.4,1,1,1h6c0.6,0,1-0.4,1-1C22,5.1,18.9,2,15,2z M16,8V4.1C18,4.5,19.5,6,19.9,8H16z" /></svg>
                                        </div>
                                        <div className="flex-fill">
                                            <h6 className="mb-2 fs-12">Pending Invoices</h6>
                                            <div>
                                                <h4 className="fs-18 fw-medium mb-2 d-flex align-items-center justify-content-center flex-wrap">$<CountUp end={81.57} />K<span className="badge bg-warning ms-2 fs-10">
                                                    7,064
                                                </span> </h4>
                                                <p className="text-muted fs-11 mb-0 lh-1">
                                                    <span className="text-success me-1 fw-medium d-inline-block">
                                                        <i className="ri-arrow-up-s-line me-1 align-middle"></i>0.25%
                                                    </span>
                                                    <span>this month</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                                <Col xl={6}>
                                    <div className="p-3 border border-dashed border-2 rounded text-center">
                                        <div className="svg-icon-background bg-light mb-3 svg-dark mx-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><path d="M19,12h-7V5c0-0.6-0.4-1-1-1c-5,0-9,4-9,9s4,9,9,9s9-4,9-9C20,12.4,19.6,12,19,12z M12,19.9c-3.8,0.6-7.4-2.1-7.9-5.9C3.5,10.2,6.2,6.6,10,6.1V13c0,0.6,0.4,1,1,1h6.9C17.5,17.1,15.1,19.5,12,19.9z M15,2c-0.6,0-1,0.4-1,1v6c0,0.6,0.4,1,1,1h6c0.6,0,1-0.4,1-1C22,5.1,18.9,2,15,2z M16,8V4.1C18,4.5,19.5,6,19.9,8H16z" /></svg>
                                        </div>
                                        <div className="flex-fill">
                                            <h6 className="mb-2 fs-12">Overdue Invoices

                                            </h6>
                                            <div>
                                                <h4 className="fs-18 fw-medium mb-2 d-flex align-items-center justify-content-center flex-wrap">$<CountUp end={32.47} />K<span className="badge bg-light text-default ms-2 fs-10">
                                                    1,105
                                                </span> </h4>
                                                <p className="text-muted fs-11 mb-0 lh-1">
                                                    <span className="text-success me-1 fw-semibold d-inline-block">
                                                        <i className="ri-arrow-down-s-line me-1 align-middle"></i>0.46%
                                                    </span>
                                                    <span>this month</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                            <div className="mt-4">
                                <p className="fs-15 mb-4 fw-medium">Invoice Status <span className="text-muted fw-normal">(Last 6 months) :</span></p>
                                <Invoice_status/>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Invoicelist;