import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, ListGroup, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';

const Projectoverview = () => {
    return (
        <Fragment>
            <Pageheader homepage='Projects Overview' activepage='Projects' page='Projects Overview' />
            <Row>
                <Col xl={9}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Project Details
                            </div>
                            <div>
                                <Link to={`${import.meta.env.BASE_URL}maincomponent/app/projects/createproject/`} className="btn btn-sm btn-secondary btn-wave"><i className="ri-add-line align-middle me-1 fw-medium"></i>Create Project</Link>
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <h5 className="fw-medium mb-4 task-title">
                                Inventory Management System Enhancement
                            </h5>
                            <div className="fs-15 fw-medium mb-2">Project Description :</div>
                            <p className="text-muted task-description">The Inventory Management System Enhancement project aims to improve our existing system to streamline inventory processes and enhance overall operational efficiency. This project will involve critical updates and feature additions to optimize our inventory management.</p>
                            <div className="fs-15 fw-medium mb-2">Key tasks :</div>
                            <div className="mb-3">
                                <ul className="task-details-key-tasks mb-0">
                                    <li>Assess the current inventory management system to identify pain points, limitations, and areas in need of improvement.</li>
                                    <li>Redesign the user interface for improved user experience, making it more intuitive and user-friendly.</li>
                                    <li>Optimize the database structure and performance for faster data retrieval and storage.</li>
                                    <li>Implement barcode scanning functionality to expedite product entry and tracking.</li>
                                    <li>Develop an automated reorder system that alerts staff when inventory levels reach predefined thresholds.</li>
                                    <li> Create reporting and analytics capabilities to provide insights into inventory turnover and forecasting.</li>
                                </ul>
                            </div>
                            <div className="fs-15 fw-medium mb-2">Skills :</div>
                            <div>
                                <span className="badge bg-light me-1 text-default border">Teamwork</span>
                                <span className="badge bg-light me-1 text-default border">Graphic Design</span>
                                <span className="badge bg-light me-1 text-default border">Responsive Design</span>
                                <span className="badge bg-light me-1 text-default border">Web Accessibility</span>
                                <span className="badge bg-light me-1 text-default border">Front-End Build Tools</span>
                                <span className="badge bg-light me-1 text-default border">RESTful APIs</span>
                                <span className="badge bg-light me-1 text-default border">Performance Testing</span>
                                <span className="badge bg-light me-1 text-default border">Angular</span>
                                <span className="badge bg-light me-1 text-default border">Vue.js</span>
                            </div>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
                                <div>
                                    <span className="d-block text-muted fs-12">Project Manager</span>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2 lh-1">
                                            <span className="avatar avatar-xs avatar-rounded">
                                                <img src={ALLImages('face13')} alt="" />
                                            </span>
                                        </div>
                                        <span className="d-block fs-14 fw-medium">S.K.Jacob</span>
                                    </div>
                                </div>
                                <div>
                                    <span className="d-block text-muted fs-12">Start Date</span>
                                    <span className="d-block fs-14 fw-medium">22,Dec 2023</span>
                                </div>
                                <div>
                                    <span className="d-block text-muted fs-12">End Date</span>
                                    <span className="d-block fs-14 fw-medium">10,Feb 2023</span>
                                </div>
                                <div>
                                    <span className="d-block text-muted fs-12">Assigned To</span>
                                    <div className="avatar-list-stacked">
                                        <OverlayTrigger overlay={<Tooltip className='tooltip-primary'>Simon</Tooltip>}><span className="avatar avatar-sm avatar-rounded"><img src={ALLImages('face2')} alt="img"/></span></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip className='tooltip-primary'>Sasha</Tooltip>}><span className="avatar avatar-sm avatar-rounded"><img src={ALLImages('face8')} alt="img"/></span></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip className='tooltip-primary'>Anagha</Tooltip>}><span className="avatar avatar-sm avatar-rounded"><img src={ALLImages('face5')} alt="img"/></span></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip className='tooltip-primary'>Hishen</Tooltip>}><span className="avatar avatar-sm avatar-rounded"><img src={ALLImages('face10')} alt="img"/></span></OverlayTrigger>
                                    </div>
                                </div>
                                <div>
                                    <span className="d-block text-muted fs-12">Status</span>
                                    <span className="d-block"><span className="badge bg-primary-transparent">In Progress</span></span>
                                </div>
                                <div>
                                    <span className="d-block text-muted fs-12">Priority</span>
                                    <span className="d-block fs-14 fw-medium"><span className="badge bg-success-transparent">Low</span></span>
                                </div>
                            </div>
                        </div>
                    </Card>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">Project Discussions</div>
                        </Card.Header>
                        <Card.Body>
                            <ul className="list-unstyled profile-timeline">
                                <li>
                                    <div>
                                        <span className="avatar avatar-sm bg-primary-transparent avatar-rounded profile-timeline-avatar">
                                            E
                                        </span>
                                        <p className="mb-2">
                                            <span className="fw-medium">Project Kick-off Meeting</span>
                                        </p>
                                        <p className="text-muted mb-0">
                                            Discuss project scope, objectives, and timelines.
                                        </p>
                                    </div>
                                </li>
                                <li>
                                    <div>
                                        <span className="avatar avatar-sm avatar-rounded profile-timeline-avatar">
                                            <img src={ALLImages('face11')} alt="" />
                                        </span>
                                        <p className="text-muted mb-2">
                                            <span className="fw-medium">Security and Compliance Audit</span>
                                        </p>
                                        <p className="text-muted mb-0">
                                            Ensure the system adheres to security and regulatory requirements.
                                        </p>
                                    </div>
                                </li>
                                <li>
                                    <div>
                                        <span className="avatar avatar-sm avatar-rounded profile-timeline-avatar">
                                            <img src={ALLImages('face4')} alt="" />
                                        </span>
                                        <p className="text-muted mb-2">
                                            <span className="text-default"><b>Alicia Keys</b> shared a document with <b>you</b></span>.<span className="float-end fs-11 text-muted">21,Dec 2023 - 15:32</span>
                                        </p>
                                        <p className="profile-activity-media mb-0">
                                            <Link to="#">
                                                <img src={ALLImages('file3')} alt="" />
                                            </Link>
                                            <span className="fs-11 text-muted">432.87KB</span>
                                        </p>
                                    </div>
                                </li>
                                <li>
                                    <div>
                                        <span className="avatar avatar-sm bg-success-transparent avatar-rounded profile-timeline-avatar">
                                            P
                                        </span>
                                        <p className="text-muted mb-2">
                                            <span className="text-default"><b>You</b> shared a post with 4 people <b>Simon,Sasha,Anagha,Hishen</b></span>.<span className="float-end fs-11 text-muted">28,Dec 2023 - 18:46</span>
                                        </p>
                                        <p className="profile-activity-media mb-2">
                                            <Link to="#">
                                                <img src={ALLImages('media18')} alt="" />
                                            </Link>
                                        </p>
                                        <div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face2')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face8')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face5')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face10')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div>
                                        <span className="avatar avatar-sm avatar-rounded profile-timeline-avatar">
                                            <img src={ALLImages('media39')} alt="" />
                                        </span>
                                        <p className="mb-1">
                                            <b>Json</b> Commented on Project <Link className="text-secondary" to="#"><u>#UI Technologies</u></Link>.<span className="float-end fs-11 text-muted">24,Dec 2023 - 14:34</span>
                                        </p>
                                        <p className="text-muted">Technology id developing rapidly keep up your work &#128076;</p>
                                        <p className="profile-activity-media mb-0">
                                            <Link to="#">
                                                <img src={ALLImages('media26')} alt="" />
                                            </Link>
                                            <Link to="#">
                                                <img src={ALLImages('media29')} alt="" />
                                            </Link>
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="d-sm-flex align-items-center lh-1">
                                <div className="me-sm-3 mb-2 mb-sm-0">
                                    <img src={ALLImages('face9')} alt="" className="avatar avatar-md avatar-rounded" />
                                </div>
                                <div className="flex-fill me-sm-2">
                                    <div className="input-group">
                                        <input type="text" className="form-control w-sm-50" placeholder="Post Anything" aria-label="Recipient's username with two button ad/dons" />
                                        <button className="btn btn-outline-light btn-wave waves-effect waves-light" type="button"><i className="bi bi-emoji-smile"></i></button>
                                        <button className="btn btn-outline-light btn-wave waves-effect waves-light" type="button"><i className="bi bi-paperclip"></i></button>
                                        <button className="btn btn-outline-light btn-wave waves-effect waves-light" type="button"><i className="bi bi-camera"></i></button>
                                        <button className="btn btn-primary btn-wave waves-effect waves-light" type="button">Post</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xl={3}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Project Team
                            </div>
                            <div>
                                <button className="btn btn-light btn-sm btn-wave"><i className="ri-add-line align-middle me-1 fw-medium"></i>Add Member</button>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Designation</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('face2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fw-medium fs-13">Simon Conway</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="badge bg-primary-transparent">UI Developer</span>
                                            </td>
                                            <td>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('face8')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fw-medium fs-13">Sasha Banks</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="badge bg-pink-transparent">Ui Designer</span>
                                            </td>
                                            <td>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('face5')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fw-medium fs-13">Anagha May</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="badge bg-warning-transparent">UI Tester</span>
                                            </td>
                                            <td>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('face10')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fw-medium fs-13">Hishen Stuart</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="badge bg-success-transparent">Angular Developer</span>
                                            </td>
                                            <td>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">Project Goals</div>
                            <div className="btn btn-sm btn-light btn-wave"><i className="ri-add-line align-middle me-1 fw-medium"></i>Add Goal</div>
                        </Card.Header>
                        <Card.Body>
                            <ListGroup>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2"><input className="form-check-input form-checked-success" type="checkbox" value="" id="successChecked1" checked /></div>
                                        <div className="fw-medium">Enhance user experience</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2"><input className="form-check-input form-checked-success" type="checkbox" value="" id="successChecked2" /></div>
                                        <div className="fw-medium">Boost inventory accuracy</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2"><input className="form-check-input form-checked-success" type="checkbox" value="" id="successChecked3" /></div>
                                        <div className="fw-medium">Reduce manual errors</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2"><input className="form-check-input form-checked-success" type="checkbox" value="" id="successChecked4" /></div>
                                        <div className="fw-medium">Improve data security</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2"><input className="form-check-input form-checked-success" type="checkbox" value="" id="successChecked5" checked /></div>
                                        <div className="fw-medium">Increase operational efficiency</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2"><input className="form-check-input form-checked-success" type="checkbox" value="" id="successChecked6" checked /></div>
                                        <div className="fw-medium">Enhance reporting capabilities</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2"><input className="form-check-input form-checked-success" type="checkbox" value="" id="successChecked7" checked /></div>
                                        <div className="fw-medium">Reduce excess costs</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2"><input className="form-check-input form-checked-success" type="checkbox" value="" id="successChecked77" /></div>
                                        <div className="fw-medium">Achieve regulatory compliance</div>
                                    </div>
                                </ListGroup.Item>
                                <div className="mt-3 text-center">
                                    <button className="btn btn-success btn-wave">View All</button>
                                </div>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header>
                            <div className="card-title">
                                Project Documents
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded p-2 bg-light">
                                                <img src={ALLImages('file1')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <Link to="#"><span className="d-block fw-medium">Full Project</span></Link>
                                            <span className="d-block text-muted fs-12 fw-normal">0.45MB</span>
                                        </div>
                                        <div className="btn-list">
                                            <button className="btn btn-sm btn-icon btn-info-light btn-wave"><i className="ri-edit-line"></i></button>
                                            <button className="btn btn-sm btn-icon btn-danger-light btn-wave"><i className="ri-delete-bin-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded bg-light">
                                                <img src={ALLImages('file3')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <Link to="#"><span className="d-block fw-medium">assets.zip</span></Link>
                                            <span className="d-block text-muted fs-12 fw-normal">0.99MB</span>
                                        </div>
                                        <div className="btn-list">
                                            <button className="btn btn-sm btn-icon btn-info-light btn-wave"><i className="ri-edit-line"></i></button>
                                            <button className="btn btn-sm btn-icon btn-danger-light btn-wave"><i className="ri-delete-bin-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded p-2 bg-light">
                                                <img src={ALLImages('file1')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <Link to="#"><span className="d-block fw-medium">image-1.png</span></Link>
                                            <span className="d-block text-muted fs-12 fw-normal">245KB</span>
                                        </div>
                                        <div className="btn-list">
                                            <button className="btn btn-sm btn-icon btn-info-light btn-wave"><i className="ri-edit-line"></i></button>
                                            <button className="btn btn-sm btn-icon btn-danger-light btn-wave"><i className="ri-delete-bin-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded bg-light">
                                                <img src={ALLImages('file3')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <Link to="#"><span className="d-block fw-medium">documentation.zip</span></Link>
                                            <span className="d-block text-muted fs-12 fw-normal">2MB</span>
                                        </div>
                                        <div className="btn-list">
                                            <button className="btn btn-sm btn-icon btn-info-light btn-wave"><i className="ri-edit-line"></i></button>
                                            <button className="btn btn-sm btn-icon btn-danger-light btn-wave"><i className="ri-delete-bin-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded bg-light">
                                                <img src={ALLImages('file3')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <Link to="#"><span className="d-block fw-medium">landing.zip</span></Link>
                                            <span className="d-block text-muted fs-12 fw-normal">3.46MB</span>
                                        </div>
                                        <div className="btn-list">
                                            <button className="btn btn-sm btn-icon btn-info-light btn-wave"><i className="ri-edit-line"></i></button>
                                            <button className="btn btn-sm btn-icon btn-danger-light btn-wave"><i className="ri-delete-bin-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Projectoverview;