import { Fragment, useState } from 'react';
import { Button, Card, Col, Dropdown, Form, InputGroup, Modal, Nav, Pagination, Row, Tab } from 'react-bootstrap';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Link } from 'react-router-dom';
import Select from 'react-select';
import { Assignee, Priority } from '../../common/arreydata/Select2data';
import ALLImages from '../../common/arreydata/Imagedata';
import DatePicker from 'react-datepicker';


const Todolist = () => {
    //Create New task modal function

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

         //React date picker functionality
    const [startDate1, setStartDate1] = useState(new Date());
    const [startDate2, setStartDate2] = useState(new Date());

    return (
        <Fragment>
            <Pageheader homepage='To Do List' activepage='Pages' page='To Do List' />
            <Row>
                <Col xl={3}>
                    <Card className="custom-card">
                        <Card.Body className="p-0">
                            <div className="p-3 d-grid border-bottom border-block-end-dashed">
                                <Button variant='primary' className="d-flex align-items-center justify-content-center" onClick={handleShow}><i className="ri-add-circle-line fs-16 align-middle me-1"></i>Create New Task</Button>
                                <Modal show={show} onHide={handleClose} centered animation={true}>
                                    <Modal.Header>
                                        <Modal.Title as="h6" className='modal-title'>Create Task</Modal.Title>
                                        <Button variant='' className="btn-close" onClick={handleClose}></Button>
                                    </Modal.Header>
                                    <Modal.Body className="px-4">
                                        <Row className="gy-2">
                                            <Col xl={12}>
                                                <Form.Label htmlFor="task-name">Task Name</Form.Label>
                                                <Form.Control type="text" id="task-name" placeholder="Task Name" />
                                            </Col>
                                            <Col xl={12}>
                                                <Form.Label>Assigned To</Form.Label>
                                                <Select isMulti isClearable={false} options={Assignee} classNamePrefix="Select2" placeholder='Selection 1' defaultValue={Assignee[0]} />
                                            </Col>
                                            <Col xl={6}>
                                                <Form.Label>Assigned Date</Form.Label>
                                                <Form.Group>
                                                    <InputGroup className='flex-nowrap'>
                                                    <DatePicker className='form-control rounded-end-0' selected={startDate1} onChange={(date) => setStartDate1(date)} />
                                                        <InputGroup.Text className="text-muted" id="addignedDate"><i className="ri-calendar-line"></i></InputGroup.Text>
                                                    </InputGroup>
                                                </Form.Group>
                                            </Col>
                                            <Col xl={6}>
                                                <Form.Label>Target Date</Form.Label>
                                                <Form.Group>
                                                    <InputGroup className='flex-nowrap'>
                                                        <InputGroup.Text className="text-muted" id="targetDate"><i className="ri-calendar-line"></i></InputGroup.Text>
                                                        <DatePicker className='form-control rounded-start-0' selected={startDate2} onChange={(date) => setStartDate2(date)} />
                                                    </InputGroup>
                                                </Form.Group>
                                            </Col>
                                            <Col xl={12}>
                                                <Form.Label>Priority</Form.Label>
                                                <Select options={Priority} classNamePrefix="Select2" placeholder='Selection 1' defaultValue={Priority[0]} />
                                            </Col>
                                        </Row>
                                    </Modal.Body>
                                    <Modal.Footer>
                                        <Button variant="light" onClick={handleClose}>Cancel</Button>
                                        <Button variant="primary">Create</Button>
                                    </Modal.Footer>
                                </Modal>
                            </div>
                            <div className="p-3 border-bottom border-block-end-dashed">
                                <InputGroup>
                                    <Form.Control type="text" placeholder="Search Task Here" aria-describedby="button-addon2"  />
                                <Button variant='ghost-light' className="border" id="button-addon2"><i className="ri-search-line text-muted"></i></Button>
                                </InputGroup>
                            </div>
                            <div className="p-3 task-navigation border-bottom border-block-end-dashed">
                                <ul className="list-unstyled task-main-nav mb-0">
                                    <li className="px-0 pt-0">
                                        <span className="fs-11 text-muted op-7 fw-medium">TASKS</span>
                                    </li>
                                    <li className="active">
                                        <Link to="#">
                                            <div className="d-flex align-items-center">
                                                <span className="me-2 lh-1">
                                                    <i className="ri-task-line align-middle fs-14"></i>
                                                </span>
                                                <span className="flex-fill text-nowrap">
                                                    All Tasks
                                                </span>
                                                <span className="badge bg-success-transparent rounded-pill">167</span>
                                            </div>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <div className="d-flex align-items-center">
                                                <span className="me-2 lh-1">
                                                    <i className="ri-star-line align-middle fs-14"></i>
                                                </span>
                                                <span className="flex-fill text-nowrap">
                                                    Starred
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <div className="d-flex align-items-center">
                                                <span className="me-2 lh-1">
                                                    <i className="ri-delete-bin-5-line align-middle fs-14"></i>
                                                </span>
                                                <span className="flex-fill text-nowrap">
                                                    Trash
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                    <li className="px-0 pt-2">
                                        <span className="fs-11 text-muted op-7 fw-medium">CATEGORIES</span>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <div className="d-flex align-items-center flex-wrap">
                                                <span className="me-2 lh-1">
                                                    <i className="ri-price-tag-line align-middle fs-14 fw-medium text-primary"></i>
                                                </span>
                                                <span className="flex-fill text-nowrap">
                                                    Personal
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <div className="d-flex align-items-center flex-wrap">
                                                <span className="me-2 lh-1">
                                                    <i className="ri-price-tag-line align-middle fs-14 fw-medium text-secondary"></i>
                                                </span>
                                                <span className="flex-fill text-nowrap">
                                                    Work
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <div className="d-flex align-items-center flex-wrap">
                                                <span className="me-2 lh-1">
                                                    <i className="ri-price-tag-line align-middle fs-14 fw-medium text-warning"></i>
                                                </span>
                                                <span className="flex-fill text-nowrap">
                                                    Health & Fitness
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <div className="d-flex align-items-center flex-wrap">
                                                <span className="me-2 lh-1">
                                                    <i className="ri-price-tag-line align-middle fs-14 fw-medium text-success"></i>
                                                </span>
                                                <span className="flex-fill text-nowrap">
                                                    Daily Goals
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <div className="d-flex align-items-center flex-wrap">
                                                <span className="me-2 lh-1">
                                                    <i className="ri-price-tag-line align-middle fs-14 fw-medium text-danger"></i>
                                                </span>
                                                <span className="flex-fill text-nowrap">
                                                    Financial Management
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="p-3 text-center">
                                <img src={ALLImages('media66')} alt="" />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={9}>
                    <Row>
                        <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                            <Col xl={12}>
                                <Card className="custom-card">
                                    <Card.Body className="p-0">
                                        <div className="d-flex p-3 align-items-center justify-content-between">
                                            <div>
                                                <Nav as='ul' variant="pills" className="nav-tabs-header mb-0 d-sm-flex d-block">
                                                    <Nav.Item as='li' className='m-1'> <Nav.Link eventKey="first">All Tasks</Nav.Link> </Nav.Item>
                                                    <Nav.Item as='li' className='m-1'> <Nav.Link eventKey="second">Pending</Nav.Link> </Nav.Item>
                                                    <Nav.Item as='li' className='m-1'> <Nav.Link eventKey="third">In Progress</Nav.Link> </Nav.Item>
                                                    <Nav.Item as='li' className='m-1'> <Nav.Link eventKey="fourth">Completed</Nav.Link> </Nav.Item>
                                                </Nav>
                                            </div>
                                            <div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light btn-wave waves-light waves-effect" variant=""><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                    <Dropdown.Menu>
                                                        <li className='dropdown-item'>Select All</li>
                                                        <li className='dropdown-item'>Share All</li>
                                                        <li className='dropdown-item'>Delete All</li>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Tab.Content className="task-tabs-container">
                                <Tab.Pane eventKey="first" className="p-0">
                                    <Row id="tasks-container">
                                        <Col xl={4} className="task-card">
                                            <Card className="custom-card task-pending-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i>New Project Blueprint</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">13,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">20,Nov 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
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
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-warning-transparent d-block">High</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                            <Card className="custom-card task-inprogress-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 me-1 text-warning"></i>Designing New Authentication Pages</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">26,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">12,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face6')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face15')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-success-transparent d-block">Low</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                            <Card className="custom-card task-completed-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <p className="fw-medium mb-3 d-flex align-items-center">
                                                                <Link to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i></Link>Developing New Events in Plugin</p>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">5,Dec 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">10,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face5')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face8')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face11')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-primary-transparent d-block">Medium</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col xl={4} className="task-card">
                                            <Card className="custom-card task-inprogress-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 me-1 text-warning"></i>Design New Landing Pages </Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">21,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">28,Nov 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face1')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face5')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face12')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-primary-transparent d-block">Medium</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                            <Card className="custom-card task-completed-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i>New Plugin Development</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">28,Oct 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">28,Nov 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face3')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face8')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face9')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-success-transparent d-block">Low</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                            <Card className="custom-card task-completed-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i>Documentation For New Template</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">25,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">10,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face8')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face10')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face11')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-danger-transparent d-block">Critical</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col xl={4} className="task-card">
                                            <Card className="custom-card task-pending-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <p className="fw-medium mb-3 d-flex align-items-center">
                                                                <Link to="#"><i className="ri-star-s-fill fs-16 me-1 text-warning"></i></Link>Updating Old Ui</p>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">30,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">05,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face14')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face13')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face21')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face16')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-warning-transparent d-block">High</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                            <Card className="custom-card task-completed-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i>Designing Of New Ecommerce Pages</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">1,Dec 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">15,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face1')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face3')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face6')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-success-transparent d-block">Low</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                            <Card className="custom-card task-inprogress-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 me-1 text-warning"></i>Improving Ui Of Updated Templates</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">4,Dec 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">20,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face9')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face13')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-primary-transparent d-block">Medium</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="second" className="p-0">
                                    <Row>
                                        <Col xl={4}>
                                            <Card className="custom-card task-pending-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i>New Project Blueprint</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">13,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">20,Nov 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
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
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-warning-transparent d-block">High</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col xl={4}>
                                            <Card className="custom-card task-pending-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <p className="fw-medium mb-3 d-flex align-items-center">
                                                                <Link to="#"><i className="ri-star-s-fill fs-16 me-1 text-warning"></i></Link>Updating Old Ui</p>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">30,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">05,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face14')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face13')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face21')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face16')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-warning-transparent d-block">High</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="third" className="p-0">
                                    <Row>
                                        <Col xl={4}>
                                            <Card className="custom-card task-inprogress-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 me-1 text-warning"></i>Design New Landing Pages </Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">21,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">28,Nov 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face1')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face5')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face12')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-primary-transparent d-block">Medium</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col xl={4}>
                                            <Card className="custom-card task-inprogress-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 me-1 text-warning"></i>Designing New Authentication Pages</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">26,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">12,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face6')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face15')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-success-transparent d-block">Low</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col xl={4}>
                                            <Card className="custom-card task-inprogress-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 me-1 text-warning"></i>Improving Ui Of Updated Templates</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">4,Dec 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">20,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face9')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face13')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-primary-transparent d-block">Medium</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="fourth" className="p-0">
                                    <Row>
                                        <Col xl={4}>
                                            <Card className="custom-card task-completed-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i>New Plugin Development</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">28,Oct 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">28,Nov 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face3')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face8')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face9')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-success-transparent d-block">Low</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col xl={4}>
                                            <Card className="custom-card task-completed-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i>Documentation For New Template</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">25,Nov 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">10,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face8')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face10')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face11')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-danger-transparent d-block">Critical</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col xl={4}>
                                            <Card className="custom-card task-completed-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <p className="fw-medium mb-3 d-flex align-items-center">
                                                                <Link to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i></Link>Developing New Events in Plugin</p>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">5,Dec 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">10,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face5')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face8')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face11')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-primary-transparent d-block">Medium</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col xl={4}>
                                            <Card className="custom-card task-completed-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between flex-wrap gap-2">
                                                        <div>
                                                            <Link className="fw-medium mb-3 d-flex align-items-center" to="#"><i className="ri-star-s-fill fs-16 op-5 me-1 text-muted"></i>Designing Of New Ecommerce Pages</Link>
                                                            <p className="mb-3">Assigned On : <span className="fs-12 mb-1 text-muted">1,Dec 2023</span></p>
                                                            <p className="mb-3">Target Date : <span className="fs-12 mb-1 text-muted">15,Dec 2023</span></p>
                                                            <p className="mb-0">Assigned To :
                                                                <span className="avatar-list-stacked ms-1">
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face1')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face3')} alt="img" />
                                                                    </span>
                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                        <img src={ALLImages('face6')} alt="img" />
                                                                    </span>
                                                                </span>
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="btn-list">
                                                                <button className="btn btn-sm btn-icon btn-wave btn-primary-light rounded-circle"><i className="ri-edit-line"></i></button>
                                                                <button className="btn btn-sm btn-icon btn-wave btn-danger-light rounded-circle me-0"><i className="ri-delete-bin-line"></i></button>
                                                            </div>
                                                            <span className="badge bg-success-transparent d-block">Low</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Row>
                    <Pagination className="justify-content-end">
                        <Pagination.Item disabled>Previous</Pagination.Item>
                        <Pagination.Item>{1}</Pagination.Item>
                        <Pagination.Item>{2}</Pagination.Item>
                        <Pagination.Item>{3}</Pagination.Item>
                        <Pagination.Item>next</Pagination.Item>
                    </Pagination>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Todolist;