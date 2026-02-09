import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Badge, Card, Col, Dropdown, Pagination, Row } from 'react-bootstrap';
import { Application_statistics_Hrm, Job_application_overview_Hrm, Total_Employee_Hrm } from '../../common/reusedcomponent/Chartfunctionality';
import ALLImages from '../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';

const Hrm = () => {
    return (
        <Fragment>
            <Pageheader homepage='HRM' activepage='Dashboards' page='HRM' />
            <Row>
                <Col xl={6}>
                    <Card className="custom-card ecommerce_sale">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">Job Applications Overview</div>
                            <div className="d-flex align-items-center gap-2">
                                <span className="text-muted">Year - </span>

                                <Dropdown>
                                    <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className='no-caret btn btn-light btn-sm border'>2023<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">2022</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">2021</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">2020</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <Row>
                                <Col xl={5}>
                                    <Row className="p-3 pb-0 pe-xl-0 gy-4">
                                        <Col xl={12}>
                                            <div className="d-flex align-items-start gap-3">
                                                <div>
                                                    <span className="avatar bg-light text-primary">
                                                        <i className="ri-palette-line fs-5"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block mb-1">Software Developer</span>
                                                    <div className="d-flex gap-2 align-items-center justify-content-between">
                                                        <h5 className="mb-0">254</h5>
                                                        <Badge bg="success-transparent">+0.12%</Badge>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={12}>
                                            <div className="d-flex align-items-start gap-3">
                                                <div>
                                                    <span className="avatar bg-light text-secondary">
                                                        <i className="ri-file-cloud-line fs-5"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block mb-1">Network Engineer</span>
                                                    <div className="d-flex gap-2 align-items-center justify-content-between">
                                                        <h5 className="mb-0">48</h5>
                                                        <Badge bg="success-transparent">+0.74%</Badge>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={12}>
                                            <div className="d-flex align-items-start gap-3">
                                                <div>
                                                    <span className="avatar bg-light text-info">
                                                        <i className="ri-computer-line fs-5"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block mb-1">Systems Admin</span>
                                                    <div className="d-flex gap-2 align-items-center justify-content-between">
                                                        <h5 className="mb-0">83</h5>
                                                        <Badge bg="danger-transparent">-0.47%</Badge>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={12}>
                                            <div className="d-flex align-items-start gap-3 mb-2">
                                                <div>
                                                    <span className="avatar bg-light text-danger">
                                                        <i className="ri-database-2-line fs-5"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block mb-1">Database Admin</span>
                                                    <div className="d-flex gap-2 align-items-center justify-content-between">
                                                        <h5 className="mb-0">12</h5>
                                                        <Badge bg="success-transparent">+0.05%</Badge>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Col>
                                <Col xl={7}>
                                    <Job_application_overview_Hrm />
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={6}>
                    <Row>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="mb-4 d-flex justify-content-between align-items-start">
                                        <span className="avatar bg-primary-transparent">
                                            <i className="ri-group-line fs-5"></i>
                                        </span>
                                       <Dropdown>
                                                <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-sm btn-icon btn-light"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                    </div>
                                    <span className="d-block fs-14 mb-3 text-muted">Total Employees</span>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <h4 className="mb-0">12,384</h4>
                                        <Badge bg="success-transparent"><i className="ri-arrow-up-s-line me-1 align-middle"></i>0.25%</Badge>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="mb-4 d-flex justify-content-between align-items-start">
                                        <span className="avatar bg-secondary-transparent">
                                            <i className="ri-user-follow-line fs-5"></i>
                                        </span>
                                       <Dropdown>
                                                <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-sm btn-icon btn-light"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                    </div>
                                    <span className="d-block fs-14 mb-3 text-muted">Active Employees</span>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <h4 className="mb-0">12,337</h4>
                                        <Badge bg="success-transparent"><i className="ri-arrow-up-s-line me-1 align-middle"></i>0.25%</Badge>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="mb-4 d-flex justify-content-between align-items-start">
                                        <span className="avatar bg-info-transparent">
                                            <i className="ri-user-5-line fs-5"></i>
                                        </span>
                                       <Dropdown>
                                                <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-sm btn-icon btn-light"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                    </div>
                                    <span className="d-block fs-14 mb-3 text-muted">Employees On Leave</span>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <h4 className="mb-0">47</h4>
                                        <Badge bg="success-transparent"><i className="ri-arrow-up-s-line me-1 align-middle"></i>1.83%</Badge>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="mb-4 d-flex justify-content-between align-items-start">
                                        <span className="avatar bg-danger-transparent">
                                            <i className="ri-user-unfollow-line fs-5"></i>
                                        </span>
                                       <Dropdown>
                                                <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-sm btn-icon btn-light"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                    </div>
                                    <span className="d-block fs-14 mb-3 text-muted">Resigned Employees</span>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <h4 className="mb-0">174</h4>
                                        <Badge bg="danger-transparent"><i className="ri-arrow-down-s-line me-1 align-middle"></i>0.47%</Badge>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <Row>
                <Col xxl={6} xl={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Job Application Statistics
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <Application_statistics_Hrm />
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Leave Requests
                            </div>
                            <div>
                                <button type="button" className="btn btn-sm btn-primary-light">View All</button>
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <ul className="list-unstyled mb-0 leave-activity">
                                <li className="leave-activity-content">
                                    <div className="d-flex align-items-top">
                                        <div className="me-3">
                                            <span className="avatar avatar-rounded avatar-sm">
                                                <img src={ALLImages('face1')} alt="" />
                                            </span>
                                        </div>
                                        <div className="leave-content">
                                            <span className="d-block">Vacation - 2 days</span>
                                            <span className="d-block fs-12 text-muted">For spending quality time with family and friends</span>
                                        </div>
                                        <div className="flex-fill text-end">
                                            <Badge bg="success-transparent">Approved</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li className="leave-activity-content">
                                    <div className="d-flex align-items-top">
                                        <div className="me-3">
                                            <span className="avatar avatar-rounded avatar-sm bg-success">
                                                SW
                                            </span>
                                        </div>
                                        <div className="leave-content">
                                            <span className="d-block">Sick Leave - 3 days</span>
                                            <span className="d-block fs-12 text-muted">Doctor's appointment and need some rest</span>
                                        </div>
                                        <div className="flex-fill text-end">
                                            <Badge bg="warning-transparent">pending</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li className="leave-activity-content">
                                    <div className="d-flex align-items-top">
                                        <div className="me-3">
                                            <span className="avatar avatar-rounded avatar-sm">
                                                <img src={ALLImages('face13')} alt="" />
                                            </span>
                                        </div>
                                        <div className="leave-content">
                                            <span className="d-block">Family Emergency - 5 days</span>
                                            <span className="d-block fs-12 text-muted">Family member's unexpected medical situation</span>
                                        </div>
                                        <div className="flex-fill text-end">
                                            <Badge bg="success-transparent">Approved</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li className="leave-activity-content">
                                    <div className="d-flex align-items-top">
                                        <div className="me-3">
                                            <span className="avatar avatar-rounded avatar-sm">
                                                <img src={ALLImages('face3')} alt="" />
                                            </span>
                                        </div>
                                        <div className="leave-content">
                                            <span className="d-block">Educational Leave - 2 days</span>
                                            <span className="d-block fs-12 text-muted">Attending a professional development program</span>
                                        </div>
                                        <div className="flex-fill text-end">
                                            <Badge bg="danger-transparent">Rejected</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li className="leave-activity-content">
                                    <div className="d-flex align-items-top">
                                        <div className="me-3">
                                            <span className="avatar avatar-rounded avatar-sm">
                                                <img src={ALLImages('face9')} alt="" />
                                            </span>
                                        </div>
                                        <div className="leave-content">
                                            <span className="d-block">Personal Time Off - 1 days</span>
                                            <span className="d-block fs-12 text-muted">Taking care of personal matters and errands.</span>
                                        </div>
                                        <div className="flex-fill text-end">
                                            <Badge bg="success-transparent">Approved</Badge>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">Total Employees</div>
                        </Card.Header>
                        <Card.Body className="pb-2">
                            <Total_Employee_Hrm />
                            <Row>
                                <div className="col">
                                    <div className="text-center p-3 my-2 border border-dashed rounded">
                                        <span className="fs-14 total-employees male">Male</span>
                                        <div className="mt-1">
                                            <span className="fs-18">1,654</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="text-center p-3 my-2 border border-dashed rounded">
                                        <span className="fs-14 total-employees female">Female</span>
                                        <div className="mt-1">
                                            <span className="fs-18">1,234</span>
                                        </div>
                                    </div>
                                </div>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Applicant Details
                            </div>
                            <div className="btn-list">
                                <button className="btn btn-outline-light btn-sm btn-wave"><i className="ri-download-2-line me-1 align-middle"></i>Import</button>
                                <button className="btn btn-primary btn-wave btn-sm"><i className="ri-add-line me-1 align-middle"></i>Add Applicant</button>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap table-striped">
                                    <thead>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel1" value="" aria-label="..." /></th>
                                            <th scope="col">Application ID</th>
                                            <th scope="col">Applicant Name</th>
                                            <th scope="col">Position Applied</th>
                                            <th scope="col">Date Of Application</th>
                                            <th scope="col">Email</th>
                                            <th scope="col">Work Experience</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel2" value="" aria-label="..." /></th>
                                            <td>
                                                #SPT-011
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face4')} alt="img" />
                                                    </span>Mayor Kelly
                                                </div>
                                            </td>
                                            <td>System Administrator</td>
                                            <td>24,Nov 2023</td>
                                            <td>
                                                mayorkelly2341@gmail.com
                                            </td>
                                            <td>2+ Years</td>
                                            <td>
                                                <Badge bg="primary-transparent">New</Badge>
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel13" value="" aria-label="..." defaultChecked/></th>
                                            <td>
                                                #SPT-012
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face15')} alt="img" />
                                                    </span>Andrew Garfield
                                                </div>
                                            </td>
                                            <td>Data and Analytics</td>
                                            <td>13,Dec 2023</td>
                                            <td>andrewgarfield45@gmail.com</td>
                                            <td>
                                                3+ Years
                                            </td>
                                            <td>
                                                <Badge bg="success-transparent">Interviewed</Badge>
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel4" value="" aria-label="..." /></th>
                                            <td>
                                                #SPT-013
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face11')} alt="img" />
                                                    </span>Simon Cowel
                                                </div>
                                            </td>
                                            <td>UX/UI Design</td>
                                            <td>10,Nov 2023</td>
                                            <td>simoncowel234@gmail.com</td>
                                            <td>
                                                Fresher
                                            </td>
                                            <td>
                                                <Badge bg="info-transparent">Hired</Badge>
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel5" value="" aria-label="..."  defaultChecked/></th>
                                            <td>
                                                #SPT-014
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face8')} alt="img" />
                                                    </span>Mirinda Hers
                                                </div>
                                            </td>
                                            <td>Database Management</td>
                                            <td>16,Dec 2023</td>
                                            <td>mirindahers@gmail.com</td>
                                            <td>1 Year</td>
                                            <td>
                                                <Badge bg="secondary-transparent">Under Review</Badge>
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel3" value="" aria-label="..." defaultChecked/></th>
                                            <td>
                                                #SPT-015
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face9')} alt="img" />
                                                    </span>Jacob Smith
                                                </div>
                                            </td>
                                            <td>AI and Machine Learning</td>
                                            <td>22,Dec 2023</td>
                                            <td>jacobsmith@gmail.com</td>
                                            <td>5+ Years</td>
                                            <td>
                                                <Badge bg="danger-transparent"> rejected</Badge>
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <div className="d-flex align-items-center">
                                <div>
                                    Showing 5 Entries <i className="bi bi-arrow-right ms-2"></i>
                                </div>
                                <div className="ms-auto">
                                    <nav aria-label="Page navigation" className="pagination-style-4">
                                        <Pagination className='mb-0'>
                                            <Pagination.Item disabled>Prev</Pagination.Item>
                                            <Pagination.Item active>{1}</Pagination.Item>
                                            <Pagination.Item>{2}</Pagination.Item>
                                            <Pagination.Item className='text-primary' disabled>Next</Pagination.Item>
                                        </Pagination>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Hrm;