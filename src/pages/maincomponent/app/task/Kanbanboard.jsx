import { Fragment, useEffect, useRef, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Dropdown, Form, Modal, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';

import Select from 'react-select'
import { Sortby } from '../../../common/arreydata/Select2data';
import { Link } from 'react-router-dom';
import { ModalAddTask } from '../../../common/reusedcomponent/Commonfunction';
import SimpleBar from 'simplebar-react';


const Kanbanboard = () => {

    const leftContainerRef = useRef(null);
    const rightContainerRef = useRef(null);
    const topContainerRef = useRef(null);
    const bottomContainerRef = useRef(null);
    const lastContainerRef = useRef(null);
    const windowElement = window;
    useEffect(() => {
        if (leftContainerRef.current && rightContainerRef.current) {
            windowElement.dragula([leftContainerRef.current, rightContainerRef.current, topContainerRef.current, bottomContainerRef.current, lastContainerRef.current]);

            if (document.querySelector('.firstdrag')?.classList.contains('task-Null')) {

                document.querySelector('.view-more-button')?.classList.add('d-none');
            }
        }

        OnDivChange();
    }, []);

    const elementsToModify = [
        leftContainerRef,
        rightContainerRef,
        topContainerRef,
        bottomContainerRef,
        lastContainerRef
    ];

    const OnDivChange = () => {
        elementsToModify.forEach((elementId) => {
            const element = elementId.current;
            if (element && element.children.length <= 0) {
                element.classList.add('task-Null');
                const viewMoreButton = element.parentNode?.parentElement?.parentElement?.querySelector('.view-more-button');
                if (viewMoreButton) {
                    viewMoreButton.classList.add('d-none');
                }
            } else if (element) {
                element.classList.remove('task-Null');
                const viewMoreButton = element.parentNode?.parentElement?.parentElement?.querySelector('.view-more-button');
                if (viewMoreButton) {
                    viewMoreButton.classList.remove('d-none');
                }
            }
        });
    };

    //lunch modal function

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //Add Task modal

    const [showModal, setShowModal] = useState(false);

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    return (
        <Fragment>
            <Pageheader homepage='Kanban Board' activepage='Task' page='Kanban Board' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body className="p-3">
                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                <Row className="kanban-board">
                                    <Col xl={5}>
                                        <button className="btn btn-primary me-2" onClick={handleShow}><i className="ri-add-line me-1 fw-medium align-middle"></i>New Board</button>
                                    </Col>
                                    <Col xl={7} className="mt-2 my-xxl-0">
                                        <Select options={Sortby} className="kanban-sortby" classNamePrefix="Select2" placeholder='Sort by' />
                                    </Col>
                                </Row>
                                <div className="avatar-list-stacked">
                                    <span className="avatar avatar-rounded">
                                        <img src={ALLImages('face2')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-rounded">
                                        <img src={ALLImages('face8')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-rounded">
                                        <img src={ALLImages('face2')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-rounded">
                                        <img src={ALLImages('face10')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-rounded">
                                        <img src={ALLImages('face4')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-rounded">
                                        <img src={ALLImages('face13')} alt="img" />
                                    </span>
                                    <Link className="avatar bg-primary avatar-rounded text-fixed-white" to="#">
                                        +8
                                    </Link>
                                </div>
                                <div className="d-flex" role="search">
                                    <Form.Control className="me-2" type="search" placeholder="Search" aria-label="Search" />
                                    <button className="btn btn-light" type="submit">Search</button>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <div className="UDON-kanban-board">
                <div className="kanban-tasks-type new">
                    <div className="pe-3 mb-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <span className="d-block fw-medium fs-15">NEW - 04</span>
                            <div>
                                <Link to="#" className="btn btn-sm bg-white text-default border btn-wave" onClick={handleShowModal}>
                                    <i className="ri-add-line align-middle me-1 fw-medium"></i>Add Task
                                </Link>
                            </div>
                        </div>
                    </div>
                    <SimpleBar className="kanban-tasks" id="new-tasks">
                        <div ref={leftContainerRef} onMouseEnter={OnDivChange} id="new-tasks-draggable" data-view-btn="new-tasks">
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 28 May</div>
                                            <div>2 days left</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 11</span><span className="ms-1 badge bg-outline-primary">UI/UX</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <h6 className="fw-medium mb-1 fs-15">New Dashboard design.</h6>
                                            <div className="kanban-task-description">Lorem ipsum dolor sit amet consectetur adipisicing elit, Nulla soluta consectetur sit amet elit dolor sit amet.</div>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">12</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">02</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face11')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face12')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face7')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face8')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 30 May</div>
                                            <div>2 days left</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 05</span><span className="ms-1 badge bg-outline-secondary">Marketing</span><span className="ms-1 badge bg-outline-warning">Finance</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <h6 className="fw-medium mb-1 fs-15">Marketing next projects.</h6>
                                            <div className="kanban-task-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla soluta </div>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">40</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">08</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face13')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face6')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 02 Jun</div>
                                            <div>1 days left</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 08</span><span className="ms-1 badge bg-outline-success">Designing</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <div className="task-image mt-2">
                                                <img src={ALLImages('media36')} className="img-fluid rounded kanban-image" alt="" />
                                            </div>
                                            <h6 className="fw-medium mb-0 mt-2">Design multi usage landing.</h6>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">16</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">28</span>
                                                </Link>
                                            </div>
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
                                </Card.Body>
                            </Card>
                        </div>
                    </SimpleBar>
                    <div className="d-grid view-more-button mt-3">
                        <button className="btn btn-primary-light btn-wave">View More</button>
                    </div>
                </div>
                <div className="kanban-tasks-type todo">
                    <div className="pe-3 mb-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <span className="d-block fw-medium fs-15">TODO - 36</span>
                            <div>
                                <Link to="#" className="btn btn-sm bg-white text-default border btn-wave" onClick={handleShowModal}>
                                    <i className="ri-add-line align-middle me-1 fw-medium"></i>Add Task
                                </Link>
                            </div>
                        </div>
                    </div>
                    <SimpleBar className="kanban-tasks" id="todo-tasks">
                        <div ref={rightContainerRef} id="todo-tasks-draggable" data-view-btn="todo-tasks">
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 01 Jun</div>
                                            <div>10 days left</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 07</span><span className="ms-1 badge bg-outline-danger">Admin</span><span className="ms-1 badge bg-white border text-default">Authentication</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <h6 className="fw-medium mb-1 fs-15">Adding Authentication Pages.</h6>
                                            <div className="kanban-task-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla soluta </div>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">06</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">02</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face9')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face8')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face14')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 05 Jun</div>
                                            <div>14 days left</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 15</span><span className="ms-1 badge bg-outline-success">Planning</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <div className="task-image mt-2">
                                                <img src={ALLImages('media41')} className="img-fluid rounded kanban-image" alt="" />
                                            </div>
                                            <h6 className="fw-medium mb-0 mt-2">New Project Discussion.</h6>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">17</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">06</span>
                                                </Link>
                                            </div>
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
                                </Card.Body>
                            </Card>
                        </div>
                    </SimpleBar>
                    <div className="d-grid view-more-button mt-3">
                        <button className="btn btn-primary-light btn-wave">View More</button>
                    </div>
                </div>
                <div className="kanban-tasks-type in-progress">
                    <div className="pe-3 mb-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <span className="d-block fw-medium fs-15">ON GOING - 25</span>
                            <div>
                                <Link to="#" className="btn btn-sm bg-white text-default border btn-wave" onClick={handleShowModal}>
                                    <i className="ri-add-line align-middle me-1 fw-medium"></i>Add Task
                                </Link>
                            </div>
                        </div>
                    </div>
                    <SimpleBar className="kanban-tasks" id="inprogress-tasks">
                        <div id="inprogress-tasks-draggable" ref={topContainerRef} onMouseEnter={OnDivChange} data-view-btn="inprogress-tasks">
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 02 Jun</div>
                                            <div>5 days left</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 13</span><span className="ms-1 badge bg-outline-primary">UI Design</span><span className="ms-1 badge bg-outline-danger">Development</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <h6 className="fw-medium mb-1 fs-15">Create Calendar & Mail pages.</h6>
                                            <div className="kanban-task-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla soluta </div>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">05</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">13</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face13')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face6')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 03 Jun</div>
                                            <div>12 days left</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-light text-default ms-1">#SPK - 09</span><span className="ms-1 badge bg-outline-info">Product</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <h6 className="fw-medium mb-1 fs-15">Project design Figma,Sketch.</h6>
                                            <div className="kanban-task-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla soluta </div>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">02</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">0</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face12')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </div>
                    </SimpleBar>
                    <div className="d-grid view-more-button mt-3">
                        <button className="btn btn-primary-light btn-wave">View More</button>
                    </div>
                </div>
                <div className="kanban-tasks-type inreview">
                    <div className="pe-3 mb-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <span className="d-block fw-medium fs-15">IN REVIEW - 02</span>
                            <div>
                                <Link to="#" className="btn btn-sm bg-white text-default border btn-wave" onClick={handleShowModal}>
                                    <i className="ri-add-line align-middle me-1 fw-medium"></i>Add Task
                                </Link>
                            </div>
                        </div>
                    </div>
                    <SimpleBar className="kanban-tasks" id="inreview-tasks">
                        <div ref={bottomContainerRef} onMouseEnter={OnDivChange} id="inreview-tasks-draggable" data-view-btn="inreview-tasks">
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 05 Jun</div>
                                            <div>14 days left</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 15</span><span className="ms-1 badge bg-purple-transparent">Review</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <div className="task-image mt-2">
                                                <img src={ALLImages('media43')} className="img-fluid rounded kanban-image" alt="" />
                                            </div>
                                            <h6 className="fw-medium mb-0 mt-2">Design Architecture strategy.</h6>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">09</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">35</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face3')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face5')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face7')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </div>
                    </SimpleBar>
                    <div className="d-grid view-more-button mt-3">
                        <button className="btn btn-primary-light btn-wave">View More</button>
                    </div>
                </div>
                <div className="kanban-tasks-type completed">
                    <div className="pe-3 mb-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <span className="d-block fw-medium fs-15">COMPLETED - 36</span>
                            <div>
                                <Link to="#" className="btn btn-sm bg-white text-default border btn-wave" onClick={handleShowModal}>
                                    <i className="ri-add-line align-middle me-1 fw-medium"></i>Add Task
                                </Link>
                            </div>
                        </div>
                    </div>
                    <SimpleBar className="kanban-tasks" id="completed-tasks">
                        <div id="completed-tasks-draggable" ref={lastContainerRef} onMouseEnter={OnDivChange} data-view-btn="completed-tasks">
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 12 Jun</div>
                                            <div className="text-success"><i className="ri-check-fill me-1 align-middle d-inline-block"></i>Done</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 04</span><span className="ms-1 badge bg-outline-success">UI/UX</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <h6 className="fw-medium mb-1 fs-15">Sash project update.</h6>
                                            <div className="kanban-task-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla soluta </div>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">18</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">03</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face6')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face13')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 10 Jun</div>
                                            <div className="text-success"><i className="ri-check-fill me-1 align-middle d-inline-block"></i>Done</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 10</span><span className="ms-1 badge bg-outline-info">Development</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <h6 className="fw-medium mb-1 fs-15">React JS new version update.</h6>
                                            <div className="kanban-task-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla soluta </div>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">22</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">12</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face10')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face11')} alt="img" />
                                                </span>
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face1')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <div className="p-3 kanban-board-head">
                                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                                            <div><i className="ri-time-line me-1 align-middle d-inline-block"></i>Created - 07 Jun</div>
                                            <div className="text-success"><i className="ri-check-fill me-1 align-middle d-inline-block"></i>Done</div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="task-badges"><span className="badge bg-white text-default border">#SPK - 16</span><span className="ms-1 badge bg-outline-primary">Discussion</span></div>
                                            <Dropdown>
                                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                <Dropdown.Menu>
                                                    <Dropdown.Item href="#/action-1"><i className="ri-eye-line me-1 align-middle d-inline-block"></i>View</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3"><i className="ri-edit-line me-1 align-middle d-inline-block"></i>Edit</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="kanban-content mt-2">
                                            <div className="task-image mt-2">
                                                <img src={ALLImages('media69')} className="img-fluid rounded kanban-image bg-light" alt="" />
                                            </div>
                                            <h6 className="fw-medium mb-0 mt-2">Project discussion with client.</h6>
                                        </div>
                                    </div>
                                    <div className="p-3 border-top border-block-start-dashed">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div>
                                                <Link to="#" className="me-2 text-primary">
                                                    <span className="me-1"><i className="ri-thumb-up-fill align-middle fw-normal"></i></span><span className="fw-medium fs-12">11</span>
                                                </Link>
                                                <Link to="#" className="text-muted">
                                                    <span className="me-1"><i className="ri-message-2-line align-middle fw-normal"></i></span><span className="fw-medium fs-12">05</span>
                                                </Link>
                                            </div>
                                            <div className="avatar-list-stacked">
                                                <span className="avatar avatar-sm avatar-rounded">
                                                    <img src={ALLImages('face4')} alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </div>
                    </SimpleBar>
                    <div className="d-grid view-more-button mt-3">
                        <button className="btn btn-primary-light btn-wave">View More</button>
                    </div>
                </div>
            </div>

            <Modal show={show} onHide={handleClose} animation={true} centered>
                <Modal.Header closeButton closeVariant='dark'>
                    <Modal.Title as="h6" className='modal-title'>Add Board</Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4">
                    <Row>
                        <Col xl={12}>
                            <Form.Label htmlFor="board-title">Task Board Title</Form.Label>
                            <Form.Control type="text" id="board-title" placeholder="Board Title" />
                        </Col>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={handleClose}>Cancel </Button>
                    <Button variant="primary">Add board</Button>
                </Modal.Footer>
            </Modal>

            <ModalAddTask show={showModal} handleClose={handleCloseModal} />
        </Fragment>
    );
};

export default Kanbanboard;