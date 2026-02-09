import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Project_completed_Project, Done_Project, Overdue_Project, Project_revenue_Project, Total_Project, Pending_Project, Ongoing_Project } from '../../common/reusedcomponent/Chartfunctionality';
import ALLImages from '../../common/arreydata/Imagedata';
import { Badge, Card, Col, Dropdown, Form, Pagination, ProgressBar, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Project = () => {
    return (
        <Fragment>
      <Pageheader homepage='Projects' activepage='Dashboards' page='Projects' />

            <Row>
                <Col xxl={9}>
                    <Row>
                        <Col xl={3}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body className="p-0">
                                    <div className="p-3 pb-0">
                                        <div className="mb-3 d-flex align-items-start justify-content-between">
                                            <span className="avatar avatar-rounded bg-primary-transparent">
                                                <i className="ti ti-file-check fs-20"></i>
                                            </span>
                                            <Badge bg="success-transparent">+7.20%</Badge>
                                        </div>
                                        <div className="text-muted mb-2">Completed Projects</div>
                                        <h4 className="mb-0">122</h4>
                                    </div>
                                    <Done_Project/>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={3}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body className="p-0">
                                    <div className="p-3 pb-0">
                                        <div className="mb-3 d-flex align-items-start justify-content-between">
                                            <span className="avatar avatar-rounded bg-info-transparent">
                                                <i className="ti ti-briefcase fs-20"></i>
                                            </span>
                                            <Badge bg="success-transparent">+4.32%</Badge>
                                        </div>
                                        <div className="text-muted mb-2">Overdue Projects</div>
                                        <h4 className="mb-0">28</h4>
                                    </div>
                                    <Overdue_Project/>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={3}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body className="p-0">
                                    <div className="p-3 pb-0">
                                        <div className="mb-3 d-flex align-items-start justify-content-between">
                                            <span className="avatar avatar-rounded bg-success-transparent">
                                                <i className="ti ti-album fs-20"></i>
                                            </span>
                                            <Badge bg="danger-transparent">-2.73%</Badge>
                                        </div>
                                        <div className="text-muted mb-2">Total Projects</div>
                                        <h4 className="mb-0">425</h4>
                                    </div>
                                    <Total_Project/>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={3}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body className="p-0">
                                    <div className="p-3 pb-0">
                                        <div className="mb-3 d-flex align-items-start justify-content-between">
                                            <span className="avatar avatar-rounded bg-danger-transparent">
                                                <i className="ti ti-chart-pie-2 fs-20"></i>
                                            </span>
                                            <Badge bg="success-transparent">+5.67%</Badge>
                                        </div>
                                        <div className="text-muted mb-2">Pending Projects</div>
                                        <h4 className="mb-0">17</h4>
                                    </div>
                                    <Pending_Project/>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">Projects Revenue</div>
                                    <div className="d-flex align-items-center gap-2">
                                        <span className="text-muted">Year - </span>
                                        
                                        <Dropdown>
      <Dropdown.Toggle as='a' className="no-caret btn btn-light btn-sm border" variant="" id="dropdown-basic">2023<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">2022</Dropdown.Item>
        <Dropdown.Item href="#/action-2">2021</Dropdown.Item>
        <Dropdown.Item href="#/action-3">2020</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                                    </div>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <Row className="g-0">
                                        <Col xl={8} className="border-end border-inline-end-dashed">
                                            <div className="p-3">
                                                <Project_revenue_Project/>
                                            </div>
                                        </Col>
                                        <Col xl={4} className="ps-0">
                                            <div className="p-3">
                                                <div className="border rounded p-3 mb-4 position-relative overflow-hidden">
                                                    <div className="d-flex align-items-center justify-content-between">
                                                        <div className="d-flex align-items-center justify-content-between mb-4">
                                                            <div>
                                                                <h6 className="text-warning mb-3">Projects In Progress</h6>
                                                        
                                                                <span className="fs-25 d-flex align-items-center">55.3% <span className="fs-12 text-warning op-7 ms-2">+0.59<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                        <Ongoing_Project/>
                                                </div>
                                                <div className="border rounded p-3 mb-4">
                                                    <div className="d-flex align-items-center justify-content-between">
                                                        <div>
                                                            <span className="d-block fs-16 mb-3">Completed Projects</span>
                                                            <h3 className="mb-3">28</h3>
                                                            <span className="d-block text-muted">Increased by <span className="text-green ms-1">0.45%<i className="ti ti-arrow-narrow-up"></i></span></span>
                                                        </div>
                                                        <Project_completed_Project/>
                                                    </div>
                                                </div>
                                                <div className="d-grid">
                                                    <button type="button" className="btn btn-primary-ghost btn-wave btn-lg">View Total Revenue</button>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xxl={3}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card card-bg-primary all-clients-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-2">
                                        <div>
                                            <span className="avatar avatar-rounded bg-light-transparent">
                                                <i className="ri-group-2-line text-fixed-white fs-20"></i>
                                            </span>
                                        </div>
                                        <div className="fs-16 fw-medium flex-fill">Total Clients</div>
                                        <span className="d-block badge bg-success">234</span>
                                    </div>
                                    <hr className="op-1" />
                                    <div className="avatar-list-stacked mb-4">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face2')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face8')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face2')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face10')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face4')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face13')} alt="img" />
                                        </span>
                                        <Link className="avatar avatar-sm bg-primary avatar-rounded text-fixed-white" to="#">
                                            +8
                                        </Link>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <button type="button" className="btn btn-primary">View All</button>
                                        <button type="button" className="btn btn-danger">Add Client</button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        Projects Discussions
                                    </div>
                                    <button type="button" className="btn btn-sm btn-primary-light">View All<i className="ri-arrow-right-line ms-1 align-middle"></i></button>
                                </Card.Header>
                                <Card.Body>
                                    <div className="timeline-label">
                                        <ul className="list-unstyled ms-2 project-activity-list">
                                            <li className="project-activity">
                                                <p className="mb-1 text-gray-700 fs-13 d-inline-flex ms-3">
                                                    Group discussion today at 10:30 AM with Asperiores Group Solutions
                                                </p>
                                                <div>
                                                    <Badge bg="secondary-transparent" className='ms-3'>Attend</Badge>
                                                </div>
                                            </li>
                                            <li className="project-activity">
                                                <p className="mb-1 text-gray-700 fs-13 d-inline-flex ms-3">Your application has accepted in 3 Vacancy by the voluptatibus Industries</p>
                                                <div>
                                                    <Badge bg="secondary-transparent" className='ms-3'>12h ago</Badge>
                                                </div>
                                            </li>
                                            <li className="project-activity">
                                                <p className="mb-1 text-gray-700 fs-13 d-inline-flex ms-3">Final round interview today at 04:30 PM with Recusandae Institute</p>
                                                <div>
                                                    <Badge bg="secondary-transparent" className='ms-3'>Attend</Badge>
                                                </div>
                                            </li>
                                            <li className="project-activity">
                                                <p className="mb-1 text-gray-700 fs-13 d-inline-flex ms-3">Group discussion today at 09:30 AM with Asperiores Tech Group Solutions</p>
                                                <div>
                                                    <Badge bg="secondary-transparent" className='ms-3'>Attend</Badge>
                                                </div>
                                            </li>
                                            <li className="project-activity">
                                                <p className="mb-1 text-gray-700 fs-13 d-inline-flex ms-3">Group discussion today at 09:30 AM with Asperiores Tech Group Solutions</p>
                                                <div>
                                                    <Badge bg="secondary-transparent" className='ms-3'>Attend</Badge>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <Row>
                <div className="mb-4 d-flex align-items-center justify-content-between">
                    <h6 className="mb-0">Top Projects :</h6>
                    <div>
                        <button type="button" className="btn btn-sm btn-primary-light btn-wave waves-effect waves-light">View All</button>
                    </div>
                </div>
                <Col xxl={3}>
                    <Card className="custom-card">
                        <Card.Header className="align-items-center flex-xl-nowrap">
                            <div className="me-2">
                                <span className="avatar avatar-rounded p-1 bg-light">
                                    <img src={ALLImages('comppanyLogo1')} alt="" />
                                </span>
                            </div>
                            <div className="flex-fill text-truncate">
                                <Link to="#" className="fs-14 d-block text-truncate project-list-title">Design &amp; Developing New Project</Link>
                                <span className="text-muted d-block fs-12 text-truncate">Total <strong className="text-default">18/22</strong> tasks completed</span>
                            </div>
                            
                            <Dropdown>
      <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic" aria-expanded="false"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
        <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div>
                                    <div className="mb-1">Team :</div>
                                    <div className="avatar-list-stacked">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face2')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face8')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face2')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face10')} alt="img" />
                                        </span>
                                        <Link className="avatar avatar-sm bg-light avatar-rounded text-default" to="#">
                                            +2
                                        </Link>
                                    </div>
                                </div>
                                <div className="text-end">
                                    <div className="mb-1">Priority :</div>
                                    <Badge bg="success-transparent">Low</Badge>
                                </div>
                            </div>
                            <div className="mb-1">Status :</div>
                            <div>
                                <div></div>
                               
                                    <ProgressBar variant='primary' className='progress-xs' animated now={80} min={0} max={100}/>
                                <div className="mt-1"><span className="text-primary fw-medium">80%</span> Completed</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3}>
                    <Card className="custom-card">
                        <Card.Header className="align-items-center flex-xl-nowrap">
                            <div className="me-2">
                                <span className="avatar avatar-rounded p-1 bg-light">
                                    <img src={ALLImages('comppanyLogo2')}alt="" />
                                </span>
                            </div>
                            <div className="flex-fill text-truncate">
                                <Link to="#" className="fs-14 d-block text-truncate project-list-title">Content Management System (CMS) Integration</Link>
                                <span className="text-muted d-block fs-12 text-truncate">Total <strong className="text-default">26/68</strong> tasks completed</span>
                            </div>
                            <Dropdown>
      <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic" aria-expanded="false"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
        <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div>
                                    <div className="mb-1">Team :</div>
                                    <div className="avatar-list-stacked">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face12')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face9')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face11')} alt="img" />
                                        </span>
                                        <Link className="avatar avatar-sm bg-light avatar-rounded text-default" to="#">
                                            +4
                                        </Link>
                                    </div>
                                </div>
                                <div className="text-end">
                                    <div className="mb-1">Priority :</div>
                                    <Badge bg="info-transparent">Medium</Badge>
                                </div>
                            </div>
                            <div className="mb-1">Status :</div>
                            <div>
                                <div></div>
                                
                                    <ProgressBar variant='warning' className='progress-xs' animated now={45} min={0} max={100}/>
                                <div className="mt-1"><span className="text-warning fw-medium">45%</span> Completed</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3}>
                    <Card className="custom-card">
                        <Card.Header className="align-items-center flex-xl-nowrap">
                            <div className="me-2">
                                <span className="avatar avatar-rounded p-1 bg-light">
                                    <img src={ALLImages('comppanyLogo3')} alt="" />
                                </span>
                            </div>
                            <div className="flex-fill text-truncate">
                                <Link to="#" className="fs-14 d-block text-truncate project-list-title">Task Scheduler and Automation</Link>
                                <span className="text-muted d-block fs-12 text-truncate">Total <strong className="text-default">21/45</strong> tasks completed</span>
                            </div>
                            <Dropdown>
      <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic" aria-expanded="false"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
        <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div>
                                    <div className="mb-1">Team :</div>
                                    <div className="avatar-list-stacked">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face5')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face6')} alt="img" />
                                        </span>
                                        <Link className="avatar avatar-sm bg-light avatar-rounded text-default" to="#">
                                            +1
                                        </Link>
                                    </div>
                                </div>
                                <div className="text-end">
                                    <div className="mb-1">Priority :</div>
                                    <Badge bg="success-transparent">Low</Badge>
                                </div>
                            </div>
                            <div className="mb-1">Status :</div>
                            <div>
                                <div></div>
                               
                                    <ProgressBar variant='info' className='progress-xs' animated now={66} min={0} max={100}/>

                                <div className="mt-1"><span className="text-info fw-medium">66%</span> Completed</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3}>
                    <Card className="custom-card">
                        <Card.Header className="align-items-center flex-xl-nowrap">
                            <div className="me-2">
                                <span className="avatar avatar-rounded p-1 bg-light">
                                    <img src={ALLImages('comppanyLogo5')} alt="" />
                                </span>
                            </div>
                            <div className="flex-fill text-truncate">
                                <Link to="#" className="fs-14 d-block text-truncate project-list-title">Advanced Search and Filtering</Link>
                                <span className="text-muted d-block fs-12 text-truncate">Total <strong className="text-default">45/54</strong> tasks completed</span>
                            </div>
                            <Dropdown>
      <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic" aria-expanded="false"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
        <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div>
                                    <div className="mb-1">Team :</div>
                                    <div className="avatar-list-stacked">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face3')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face9')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face12')} alt="img" />
                                        </span>
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face11')} alt="img" />
                                        </span>
                                        <Link className="avatar avatar-sm bg-light avatar-rounded text-default" to="#">
                                            +2
                                        </Link>
                                    </div>
                                </div>
                                <div className="text-end">
                                    <div className="mb-1">Priority :</div>
                                    <Badge bg="danger-transparent">High</Badge>
                                </div>
                            </div>
                            <div className="mb-1">Status :</div>
                            <div>
                                <div></div>
                                    <ProgressBar variant='success' className='progress-xs' animated now={89} min={0} max={100}/>
                                    
                                <div className="mt-1"><span className="text-success fw-medium">89%</span> Completed</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">Projects Summary</div>
                            <div className="d-flex flex-wrap gap-3">
                                <div>
                                    <Form.Control size='sm' type="text" placeholder="Search Here" aria-label=".form-control-sm example" />
                                </div>
                                
                                <Dropdown>
      <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-primary btn-sm btn-wave waves-effect waves-light" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1"></i></Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">New</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Popular</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Relevant</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <thead>
                                        <tr>
                                            <th scope="col"><input className="form-check-input" type="checkbox" id="checkboxNoLabel" value="" aria-label="..." /></th>
                                            <th scope="col">Client</th>
                                            <th scope="col">Project Category</th>
                                            <th scope="col">Company</th>
                                            <th scope="col">Gmail</th>
                                            <th scope="col">Team</th>
                                            <th scope="col">Work Progress</th>
                                            <th scope="col">Revenue</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <th scope="row"><input className="form-check-input" type="checkbox" id="checkboxNoLabel1" value="" aria-label="..." /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-xs me-2 online avatar-rounded">
                                                        <img src={ALLImages('face3')} alt="img" />
                                                    </span>Mayor Kelly
                                                </div>
                                            </td>
                                            <td>Manufacturer</td>
                                            <td><Badge bg="primary-transparent">Apex Industries</Badge></td>
                                            <td>mayorkrlly@gmail.com</td>
                                            <td>
                                                <div className="avatar-list-stacked">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face2')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face8')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face2')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#">
                                                        +4
                                                    </Link>
                                                </div>
                                            </td>
                                            <td>
                                                
                                    <ProgressBar variant='primary' className='progress-xs' animated now={52} min={0} max={100}/>
                                                    
                                            </td>
                                            <td>$10,984.29</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-success"><i className="ri-download-2-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info"><i className="ri-edit-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row"><input className="form-check-input" type="checkbox" id="checkboxNoLabel2" value="" aria-label="..." /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-xs me-2 online avatar-rounded">
                                                        <img src={ALLImages('face12')} alt="img" />
                                                    </span>Andrew Garfield
                                                </div>
                                            </td>
                                            <td>Managing Director</td>
                                            <td><Badge bg="warning-transparent">AlphaCraft Labs</Badge></td>
                                            <td>andrewgarfield@gmail.com</td>
                                            <td>
                                                <div className="avatar-list-stacked">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face1')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face5')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face11')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face15')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#">
                                                        +4
                                                    </Link>
                                                </div>
                                            </td>
                                            <td>
                                               
                                    <ProgressBar variant='primary' className='progress-xs' animated now={91} min={0} max={100}/>

                                            </td>
                                            <td>$1.4billion</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-success"><i className="ri-download-2-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info"><i className="ri-edit-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row"><input className="form-check-input" type="checkbox" id="checkboxNoLabel3" value="" aria-label="..." /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-xs me-2 online avatar-rounded">
                                                        <img src={ALLImages('face14')} alt="img" />
                                                    </span>Simon Cowel
                                                </div>
                                            </td>
                                            <td>Service Manager</td>
                                            <td><Badge bg="success-transparent">Infinite Horizons</Badge></td>
                                            <td>simoncowel234@gmail.com</td>
                                            <td>
                                                <div className="avatar-list-stacked">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face6')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face16')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#">
                                                        +10
                                                    </Link>
                                                </div>
                                            </td>
                                            <td>
                                    <ProgressBar variant='primary' className='progress-xs' animated now={45} min={0} max={100}/>

                                            </td>
                                            <td>$7,123.21</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-success"><i className="ri-download-2-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info"><i className="ri-edit-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row"><input className="form-check-input" type="checkbox" id="checkboxNoLabel14" value="" aria-label="..." /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-xs me-2 online avatar-rounded">
                                                        <img src={ALLImages('face5')} alt="img" />
                                                    </span>Mirinda Hers
                                                </div>
                                            </td>
                                            <td>Recruiter</td>
                                            <td><Badge bg="danger-transparent">Solaris Systems</Badge></td>
                                            <td>mirindahers@gmail.com</td>
                                            <td>
                                                <div className="avatar-list-stacked">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face3')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face10')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face14')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#">
                                                        +6
                                                    </Link>
                                                </div>
                                            </td>
                                            <td>
                                               
                                    <ProgressBar variant='primary' className='progress-xs' animated now={21} min={0} max={100}/>

                                            </td>
                                            <td>$2,325.45</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-success"><i className="ri-download-2-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info"><i className="ri-edit-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row"><input className="form-check-input" type="checkbox" id="checkboxNoLabel15" value="" aria-label="..." /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-xs me-2 online avatar-rounded">
                                                        <img src={ALLImages('face2')} alt="img" />
                                                    </span>Alicia Fox
                                                </div>
                                            </td>
                                            <td>Developer</td>
                                            <td><Badge bg="info-transparent">BioTech Nexus</Badge></td>
                                            <td>aliciafox2732@gmail.com</td>
                                            <td>
                                                <div className="avatar-list-stacked">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face3')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face10')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face14')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#">
                                                        +6
                                                    </Link>
                                                </div>
                                            </td>
                                            <td>
                                                
                                    <ProgressBar variant='primary' className='progress-xs' animated now={21} min={0} max={100}/>

                                            </td>
                                            <td>$2,325.45</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-success"><i className="ri-download-2-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info"><i className="ri-edit-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <div className="d-flex align-items-center flex-wrap overflow-auto">
                                <div className="mb-2 mb-sm-0">
                                    Showing <b>1</b> to <b>5</b> of <b>200</b> entries <i className="bi bi-arrow-right ms-2 fw-medium"></i>
                                </div>
                                <div className="ms-auto">
                                <Pagination className='mb-0 overflow-auto'>
                                            <Pagination.Item disabled>Previous</Pagination.Item>
                                            <Pagination.Item active>{1}</Pagination.Item>
                                            <Pagination.Item>{2}</Pagination.Item>
                                            <Pagination.Item>{3}</Pagination.Item>
                                            <Pagination.Item>{4}</Pagination.Item>
                                            <Pagination.Item>{5}</Pagination.Item>
                                            <Pagination.Item>Next</Pagination.Item>
                                        </Pagination>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>

        </Fragment>
    );
};

export default Project;