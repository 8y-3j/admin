import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, Form, OverlayTrigger, Pagination, Row, Tooltip } from 'react-bootstrap';
import { TransactionCrypto } from '../../../common/arreydata/Commondata';
import CountUp from 'react-countup';
import { Transactions_Statistics } from '../../../common/reusedcomponent/Chartfunctionality';


const Transaction = () => {
    return (
        <Fragment>
            <Pageheader homepage='Transactions' activepage='Crypto' page='Transactions' />

            <Row>
                <Col xl={9}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Transaction History
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <div>
                                    <Form.Control size="sm" type="text" placeholder="Search Here" aria-label=".form-control-sm example" />
                                </div>
                                <Dropdown>
                                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-primary btn-sm btn-wave waves-effect waves-light" id="dropdown-basic">
                                        Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i>
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">This Week</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">This Month</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">This Year</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                                <div>
                                    <button className="btn btn-secondary btn-sm btn-wave">View All</button>
                                </div>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th scope="col">Sender</th>
                                            <th scope="col">Transaction Hash</th>
                                            <th scope="col">Coin</th>
                                            <th scope="col">Date</th>
                                            <th scope="col">Amount</th>
                                            <th scope="col">Receiver</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {TransactionCrypto.map((idx, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <span className="avatar avatar-sm avatar-rounded bg-light">
                                                        <i className={`ti ${idx.arrowIcon} ${idx.arrowColor} fw-medium fs-16`}></i>
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={idx.avatarSrc} alt="" />
                                                        </span>
                                                        <div className="fw-medium">{idx.name}</div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span>{idx.hashid}</span>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={idx.cryptoSrc} alt="" />
                                                        </span>
                                                        <div className="fw-medium">{idx.cryptoName}</div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span>{idx.timestamp}</span>
                                                </td>
                                                <td>
                                                    <span className={`text-${idx.id == 2 || idx.id == 6 || idx.id == 9 ? 'danger' : 'success'}`}>{idx.value}</span>
                                                </td>
                                                <td>
                                                    <span>{idx.owner}</span>
                                                </td>
                                                <td>
                                                    <span className={`badge ${idx.statusColor}`}>{idx.status}</span>
                                                </td>
                                                <td>
                                                    <OverlayTrigger overlay={<Tooltip>download</Tooltip>}><button className="btn btn-primary-light btn-icon btn-sm"><i className="ri-download-2-line"></i></button></OverlayTrigger>
                                                    <OverlayTrigger overlay={<Tooltip>Delete</Tooltip>}><button className="btn btn-danger-light btn-icon ms-1 btn-sm task-delete-btn"><i className="ri-delete-bin-5-line"></i></button></OverlayTrigger>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <nav aria-label="Page navigation">
                                <Pagination className="mb-0 float-end">
                                    <Pagination.Item disabled>Prev</Pagination.Item>
                                    <Pagination.Item active>{1}</Pagination.Item>
                                    <Pagination.Item>{2}</Pagination.Item>
                                    <Pagination.Item>Next</Pagination.Item>
                                </Pagination>
                            </nav>
                        </div>
                    </Card>
                </Col>
                <div className="col-xl-3">
                    <Card className="custom-card">
                        <div className="card-body">
                            <div className="row gy-3">
                                <div className="col-xxl-6 pe-xxl-0">
                                    <div className="p-3 border border-dashed border-2 rounded text-center">
                                        <div className="svg-icon-background bg-primary-transparent mb-3 svg-primary mx-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 24 24"><path d="M13,16H7a1,1,0,0,0,0,2h6a1,1,0,0,0,0-2ZM9,10h2a1,1,0,0,0,0-2H9a1,1,0,0,0,0,2Zm12,2H18V3a1,1,0,0,0-.5-.87,1,1,0,0,0-1,0l-3,1.72-3-1.72a1,1,0,0,0-1,0l-3,1.72-3-1.72a1,1,0,0,0-1,0A1,1,0,0,0,2,3V19a3,3,0,0,0,3,3H19a3,3,0,0,0,3-3V13A1,1,0,0,0,21,12ZM5,20a1,1,0,0,1-1-1V4.73L6,5.87a1.08,1.08,0,0,0,1,0l3-1.72,3,1.72a1.08,1.08,0,0,0,1,0l2-1.14V19a3,3,0,0,0,.18,1Zm15-1a1,1,0,0,1-2,0V14h2Zm-7-7H7a1,1,0,0,0,0,2h6a1,1,0,0,0,0-2Z" /></svg>
                                        </div>
                                        <div className="flex-fill">
                                            <h6 className="mb-2 fs-12">New</h6>
                                            <div className="pb-0 mt-0">
                                                <div>
                                                    <h4 className="fs-18 fw-medium mb-2 d-flex align-items-center justify-content-center"><CountUp duration={2.75} end={42} /><span className="badge bg-primary fw-normal ms-2 fs-10">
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
                                </div>
                                <div className="col-xxl-6">
                                    <div className="p-3 border border-dashed border-2 rounded text-center">
                                        <div className="svg-icon-background bg-success-transparent mb-3 svg-success mx-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11.5,20h-6a1,1,0,0,1-1-1V5a1,1,0,0,1,1-1h5V7a3,3,0,0,0,3,3h3v5a1,1,0,0,0,2,0V9s0,0,0-.06a1.31,1.31,0,0,0-.06-.27l0-.09a1.07,1.07,0,0,0-.19-.28h0l-6-6h0a1.07,1.07,0,0,0-.28-.19.29.29,0,0,0-.1,0A1.1,1.1,0,0,0,11.56,2H5.5a3,3,0,0,0-3,3V19a3,3,0,0,0,3,3h6a1,1,0,0,0,0-2Zm1-14.59L15.09,8H13.5a1,1,0,0,1-1-1ZM7.5,14h6a1,1,0,0,0,0-2h-6a1,1,0,0,0,0,2Zm4,2h-4a1,1,0,0,0,0,2h4a1,1,0,0,0,0-2Zm-4-6h1a1,1,0,0,0,0-2h-1a1,1,0,0,0,0,2Zm13.71,6.29a1,1,0,0,0-1.42,0l-3.29,3.3-1.29-1.3a1,1,0,0,0-1.42,1.42l2,2a1,1,0,0,0,1.42,0l4-4A1,1,0,0,0,21.21,16.29Z" /></svg>
                                        </div>
                                        <div className="flex-fill">
                                            <h6 className="mb-2 fs-12">Completed</h6>
                                            <div>
                                                <h4 className="fs-18 fw-medium mb-2 d-flex align-items-center justify-content-center"><CountUp end={320} /><span className="badge bg-success ms-2 fs-10">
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
                                </div>
                                <div className="col-xxl-6 pe-xxl-0">
                                    <div className="p-3 border border-dashed border-2 rounded text-center">
                                        <div className="svg-icon-background bg-warning-transparent mb-3 svg-warning mx-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><path d="M19,12h-7V5c0-0.6-0.4-1-1-1c-5,0-9,4-9,9s4,9,9,9s9-4,9-9C20,12.4,19.6,12,19,12z M12,19.9c-3.8,0.6-7.4-2.1-7.9-5.9C3.5,10.2,6.2,6.6,10,6.1V13c0,0.6,0.4,1,1,1h6.9C17.5,17.1,15.1,19.5,12,19.9z M15,2c-0.6,0-1,0.4-1,1v6c0,0.6,0.4,1,1,1h6c0.6,0,1-0.4,1-1C22,5.1,18.9,2,15,2z M16,8V4.1C18,4.5,19.5,6,19.9,8H16z" /></svg>
                                        </div>
                                        <div className="flex-fill">
                                            <h6 className="mb-2 fs-12">Pending</h6>
                                            <div>
                                                <h4 className="fs-18 fw-medium mb-2 d-flex align-items-center justify-content-center"><CountUp duration={2.75} end={81} /><span className="badge bg-warning ms-2 fs-10">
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
                                </div>
                                <div className="col-xxl-6">
                                    <div className="p-3 border border-dashed border-2 rounded text-center">
                                        <div className="svg-icon-background bg-light mb-3 svg-dark mx-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><path d="M19,12h-7V5c0-0.6-0.4-1-1-1c-5,0-9,4-9,9s4,9,9,9s9-4,9-9C20,12.4,19.6,12,19,12z M12,19.9c-3.8,0.6-7.4-2.1-7.9-5.9C3.5,10.2,6.2,6.6,10,6.1V13c0,0.6,0.4,1,1,1h6.9C17.5,17.1,15.1,19.5,12,19.9z M15,2c-0.6,0-1,0.4-1,1v6c0,0.6,0.4,1,1,1h6c0.6,0,1-0.4,1-1C22,5.1,18.9,2,15,2z M16,8V4.1C18,4.5,19.5,6,19.9,8H16z" /></svg>
                                        </div>
                                        <div className="flex-fill">
                                            <h6 className="mb-2 fs-12">Inprogress</h6>
                                            <div>
                                                <h4 className="fs-18 fw-medium mb-2 d-flex align-items-center justify-content-center"><CountUp duration={2.75} end={33} />K<span className="badge bg-light text-default ms-2 fs-10">
                                                    1,105
                                                </span> </h4>
                                                <p className="text-muted fs-11 mb-0 lh-1">
                                                    <span className="text-success me-1 fw-medium d-inline-block">
                                                        <i className="ri-arrow-down-s-line me-1 align-middle"></i>0.46%
                                                    </span>
                                                    <span>this month</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4">
                                <p className="fs-15 fw-medium">Transactions Statistics<span className="text-muted fw-normal">(Last 6 months) :</span></p>
                               <Transactions_Statistics/>
                            </div>
                        </div>
                    </Card>
                </div>
            </Row>
        </Fragment>
    );
};

export default Transaction;