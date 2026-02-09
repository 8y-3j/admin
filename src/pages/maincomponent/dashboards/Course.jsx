import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Completed_Courses, Course_category } from '../../common/reusedcomponent/Chartfunctionality';
import { Badge, Card, Col, Dropdown, Form, ListGroup, OverlayTrigger, Pagination, Row, Tooltip } from 'react-bootstrap';
import ALLImages from '../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';

const Course = () => {
    return (
        <Fragment>
            <Pageheader homepage='Courses' activepage='Dashboards' page='Courses' />

            <Row>
                <Col xxl={8}>
                    <Row>
                        <Col xl={3}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3 mb-2">
                                        <span className="avatar avatar-rounded bg-primary-transparent text-primary">
                                            <i className="ri-article-line fs-18"></i>
                                        </span>
                                        <p className="mb-0">Total Courses</p>
                                    </div>
                                    <span className="fs-5">231</span>
                                    <span className="fs-12 text-success ms-1 d-inline-flex align-items-center"><i className="ti ti-trending-up align-middle me-1"></i>0.5%</span>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3 mb-2">
                                        <span className="avatar avatar-rounded bg-secondary-transparent text-secondary">
                                            <i className="ri-video-line fs-18"></i>
                                        </span>
                                        <p className="mb-0">Total Videos</p>
                                    </div>
                                    <span className="fs-5">1,986</span>
                                    <span className="fs-12 text-success ms-1 d-inline-flex align-items-center"><i className="ti ti-trending-up align-middle me-1"></i>3.4%</span>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3 mb-2">
                                        <span className="avatar avatar-rounded bg-success-transparent text-success">
                                            <i className="ri-exchange-dollar-line fs-18"></i>
                                        </span>
                                        <p className="mb-0">Total Earnings</p>
                                    </div>
                                    <span className="fs-5">$1,116</span>
                                    <span className="fs-12 text-danger ms-1 d-inline-flex align-items-center"><i className="ti ti-trending-down align-middle me-1"></i>5.1%</span>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3 mb-2">
                                        <span className="avatar avatar-rounded bg-info-transparent text-info">
                                            <i className="ri-service-line fs-18"></i>
                                        </span>
                                        <p className="mb-0">Engagement ratio</p>
                                    </div>
                                    <span className="fs-5">45%</span>
                                    <span className="fs-12 text-success ms-1 d-inline-flex align-items-center"><i className="ti ti-trending-up me-1 align-middle"></i>3.5%</span>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={9}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title flex-grow-1 me-3">Courses Completed</div>
                                    <div className="btn-list">
                                        <button className="btn btn-sm btn-outline-light border">All</button>
                                        <button className="btn btn-sm btn-outline-light border">Completed</button>
                                        <button className="btn btn-sm btn-outline-light border">In Progress</button>
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <div className="d-sm-flex align-items-center mb-3">
                                        <div className="d-flex align-items-center me-5">
                                            <span className="fs-8 text-primary">
                                                <i className="mdi mdi-circle"></i>
                                            </span>
                                            <div className="ms-2">
                                                <p className="mb-0 fs-15">742</p>
                                                <div className="d-flex align-items-center">
                                                    <p className="mb-0 me-2 fs-13 text-muted">Year</p>
                                                    <span className="fs-12 text-success d-inline-flex align-items-center"><i className="ti ti-trending-up me-1"></i>2.5%</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center me-5">
                                            <span className="fs-8 text-secondary">
                                                <i className="mdi mdi-circle"></i>
                                            </span>
                                            <div className="ms-2">
                                                <p className="mb-0 fs-15">125</p>
                                                <div className="d-flex align-items-center">
                                                    <p className="mb-0 me-2 fs-13 text-muted">Week</p>
                                                    <span className="fs-12 text-danger d-inline-flex align-items-center"><i className="ti ti-trending-down me-1"></i>0.2%</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center me-5">
                                            <span className="fs-8 text-success">
                                                <i className="mdi mdi-circle"></i>
                                            </span>
                                            <div className="ms-2">
                                                <p className="mb-0 fs-15">369</p>
                                                <div className="d-flex align-items-center">
                                                    <p className="mb-0 me-2 fs-13 text-muted">Month</p>
                                                    <span className="fs-12 text-success d-inline-flex align-items-center"><i className="ti ti-trending-up me-1"></i>1.7%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <Completed_Courses />
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={7}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title flex-grow-1 me-3">Top Courses</div>
                                    <Dropdown>
                                        <Dropdown.Toggle as='a' className="no-caret btn btn-sm btn-outline-light border btn-wave" variant="" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1"></i></Dropdown.Toggle>

                                        <Dropdown.Menu>
                                            <Dropdown.Item href="#/action-1">This Week</Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">This Month</Dropdown.Item>
                                            <Dropdown.Item href="#/action-3">This Year</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <div className="table-responsive">
                                        <table className="table table-hover card-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th className="ps-3">Tutor</th>
                                                    <th>Category</th>
                                                    <th>Vacancies</th>
                                                    <th>Filled</th>
                                                    <th className="pe-3">Subscription</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <img src={ALLImages('face7')} alt="applicant" title="applicant" className="rounded-circle avatar avatar-sm" />
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Miss X Matched</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Link to="#">Deil Sata</Link>
                                                    </td>
                                                    <td>
                                                        <span>116</span>
                                                    </td>
                                                    <td>
                                                        <span>25</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <span>-</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <img src={ALLImages('face15')} alt="applicant" title="applicant" className="rounded-circle avatar avatar-sm" />
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Phanmanthu</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Link to="#">Nucleus OP</Link>
                                                    </td>
                                                    <td>
                                                        <span>0</span>
                                                    </td>
                                                    <td>
                                                        <span>235</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <Badge bg='primary' className="rounded-pill">Starter</Badge>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <img src={ALLImages('face14')} alt="applicant" title="applicant" className="rounded-circle avatar avatar-sm" />
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Barbell PM</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Link to="#">Data SC</Link>
                                                    </td>
                                                    <td>
                                                        <span>15</span>
                                                    </td>
                                                    <td>
                                                        <span>2</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <Badge bg='info' className="rounded-pill">Pro</Badge>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <img src={ALLImages('face10')} alt="applicant" title="applicant" className="rounded-circle avatar avatar-sm" />
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Bean Bag</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Link to="#">Delooit XP</Link>
                                                    </td>
                                                    <td>
                                                        <span>773</span>
                                                    </td>
                                                    <td>
                                                        <span>114</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <span>-</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <img src={ALLImages('face13')} alt="applicant" title="applicant" className="rounded-circle avatar avatar-sm" />
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Techmortom</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Link to="#">Tech IP</Link>
                                                    </td>
                                                    <td>
                                                        <span>23</span>
                                                    </td>
                                                    <td>
                                                        <span>14</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <Badge bg='danger' className="rounded-pill">Premium</Badge>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={5}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">Top Instructors</div>
                                    <Link to="#" className="btn btn-sm btn-primary-light">View All</Link>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <div className="table-responsive">
                                        <table className="table table-hover card-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th className="ps-3">Recruiter</th>
                                                    <th>Category</th>
                                                    <th className="pe-3">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <span className="avatar avatar-sm rounded-circle bg-secondary">T</span>
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Athlean Y</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span>Arts and Crafts</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <Dropdown>
                                                            <Dropdown.Toggle as='a' className="no-caret ms-3 pe-4 text-primary" variant="" id="dropdown-basic"><i className="bi bi-three-dots"></i></Dropdown.Toggle>
                                                            <Dropdown.Menu>
                                                                <Dropdown.Item href="#/action-1">Follow</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-2">like</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-3">Share</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <img src={ALLImages('face13')} alt="logo" className="avatar avatar-sm rounded-circle" />
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Dia Xclose</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span>History</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <Dropdown>
                                                            <Dropdown.Toggle as='a' className="no-caret ms-3 pe-4 text-primary" variant="" id="dropdown-basic"><i className="bi bi-three-dots"></i></Dropdown.Toggle>
                                                            <Dropdown.Menu>
                                                                <Dropdown.Item href="#/action-1">Follow</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-2">like</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-3">Share</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <span className="avatar avatar-sm rounded-circle bg-success"><i className="bi bi-lightning-fill"></i></span>
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Geroge P</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span>Science and Nature</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <Dropdown>
                                                            <Dropdown.Toggle as='a' className="no-caret ms-3 pe-4 text-primary" variant="" id="dropdown-basic"><i className="bi bi-three-dots"></i></Dropdown.Toggle>
                                                            <Dropdown.Menu>
                                                                <Dropdown.Item href="#/action-1">Follow</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-2">like</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-3">Share</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <img src={ALLImages('face16')} alt="logo" className="avatar avatar-sm rounded-circle" />
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">TLV James</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span>Design and Creativity</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <Dropdown>
                                                            <Dropdown.Toggle as='a' className="no-caret ms-3 pe-4 text-primary" variant="" id="dropdown-basic"><i className="bi bi-three-dots"></i></Dropdown.Toggle>
                                                            <Dropdown.Menu>
                                                                <Dropdown.Item href="#/action-1">Follow</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-2">like</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-3">Share</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="ps-3">
                                                        <div className="d-flex align-items-center position-relative">
                                                            <Link to="#" className="stretched-link" title="recruiter"></Link>
                                                            <span className="me-2 min-w-fit-content">
                                                                <img src={ALLImages('face15')} alt="logo" className="avatar avatar-sm rounded-circle" />
                                                            </span>
                                                            <div className="flex-grow-1">
                                                                <p className="mb-0">Techmortom</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span>Math and Statistics</span>
                                                    </td>
                                                    <td className="pe-3">
                                                        <Dropdown>
                                                            <Dropdown.Toggle as='a' className="no-caret ms-3 pe-4 text-primary" variant="" id="dropdown-basic"><i className="bi bi-three-dots"></i></Dropdown.Toggle>
                                                            <Dropdown.Menu>
                                                                <Dropdown.Item href="#/action-1">Follow</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-2">like</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-3">Share</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <div className="col-xxl-4">
                    <Row>
                        <Col xl={6}>
                            <Card className="custom-card card-bg-primary border-0 shadow-none card-pattern-1">
                                <Card.Body className="p-0">
                                    <div className="p-3">
                                        <div className="d-flex align-items-center mb-2 position-relative">
                                            <Link to="#" className="stretched-link"></Link>
                                            <div className="lh-1 me-2">
                                                <span className="avatar avatar-rounded bg-light-transparent text-fixed-white">
                                                    <i className="ri-group-line fs-5"></i>
                                                </span>
                                            </div>
                                            <p className="mb-0 flex-grow-1 overflow-hidden text-truncate">Total Users</p>
                                            <OverlayTrigger overlay={<Tooltip>open</Tooltip>}><Link to='#' className="ms-2 text-green fs-15"><i className="bi bi-box-arrow-up-right"></i></Link></OverlayTrigger>
                                        </div>
                                        <span className="fs-5">630</span>
                                        <span className="fs-12 text-green d-inline-flex ms-1"><i className="ti ti-trending-up  me-1"></i>2.1%</span>
                                    </div>
                                    <div className="p-3">
                                        <div className="d-flex align-items-center">
                                            <div className="flex-grow-1">
                                                <span className="fs-6">120</span>
                                                <p className="mb-0 text-fixed-white op-8">Pro Subscription</p>
                                            </div>
                                            <div className="ms-2 min-w-fit-content">
                                                <span className="avatar avatar-rounded bg-dark-transparent">
                                                    <i className="bi bi-patch-check text-fixed-white fs-5"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <hr className="border-white op-2 my-0" />
                                    <div className="p-3">
                                        <div className="d-flex align-items-center">
                                            <div className="flex-grow-1">
                                                <span className="fs-6">116</span>
                                                <p className="mb-0 text-fixed-white op-8">Premium Subscription</p>
                                            </div>
                                            <div className="ms-2 min-w-fit-content">
                                                <span className="avatar avatar-rounded bg-dark-transparent">
                                                    <i className="bi bi-gem fs-5 text-fixed-white"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card card-bg-secondary border-0 shadow-none card-pattern-2">
                                <Card.Body className="p-0">
                                    <div className="p-3">
                                        <div className="d-flex align-items-center mb-2 position-relative">
                                            <Link to="#" className="stretched-link"></Link>
                                            <div className="me-2">
                                                <span className="avatar avatar-rounded bg-light-transparent">
                                                    <i className="ri-time-line text-fixed-white fs-5"></i>
                                                </span>
                                            </div>
                                            <p className="mb-0 flex-grow-1 overflow-hidden text-truncate">Average Access Time</p>
                                            <OverlayTrigger overlay={<Tooltip>open</Tooltip>}><Link to='#' className="ms-2 text-green fs-15"><i className="bi bi-box-arrow-up-right"></i></Link></OverlayTrigger>
                                        </div>
                                        <span className="fs-5">42 hrs</span>
                                        <span className="fs-12 d-inline-flex text-danger ms-1"><i className="ti ti-trending-down me-1"></i>1.4%</span>
                                    </div>
                                    <div className="p-3">
                                        <div className="d-flex align-items-center">
                                            <div className="flex-grow-1">
                                                <span className="fs-6">1,109</span>
                                                <p className="mb-0 text-fixed-white op-8">Candidates</p>
                                            </div>
                                            <div className="ms-2 min-w-fit-content">
                                                <span className="avatar avatar-rounded bg-dark-transparent">
                                                    <i className="bi bi-people fs-5 text-fixed-white"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <hr className="border-white op-2 my-0" />
                                    <div className="p-3">
                                        <div className="d-flex align-items-center">
                                            <div className="flex-grow-1">
                                                <span className="fs-6">125</span>
                                                <p className="mb-0 text-fixed-white op-8">Recruiters</p>
                                            </div>
                                            <div className="ms-2 min-w-fit-content">
                                                <span className="avatar avatar-rounded bg-dark-transparent">
                                                    <i className="bi bi-person-plus fs-5 text-fixed-white"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">Your Courses</div>
                                    <Link to="#" className="btn btn-primary-light ms-2">View All</Link>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <div className="border-bottom mb-3">
                                        <Row className="g-0">
                                            <Col xl={6}>
                                                <div className="d-flex align-items-center px-3 py-2 position-relative border-end">
                                                    <div className="flex-grow-1">
                                                        <span className="fs-5">11</span>
                                                        <p className="mb-0 text-muted fs-14">Total</p>
                                                    </div>
                                                    <div className="ms-2 min-w-fit-content">
                                                        <span className="text-primary fs-28"><i className="bi bi-megaphone"></i></span>
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col xl={6}>
                                                <div className="d-flex align-items-center px-3 py-2 position-relative">
                                                    <div className="flex-grow-1">
                                                        <span className="fs-5">4.56 hrs</span>
                                                        <p className="mb-0 text-muted fs-14">Avg Time Spent</p>
                                                    </div>
                                                    <div className="ms-2 min-w-fit-content">
                                                        <span className="text-primary fs-28"><i className="bi bi-eye"></i></span>
                                                    </div>
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                    <h6 className="mb-0 mb-3 px-3">Recent Courses</h6>
                                    <ListGroup variant="flush" as="ul" className='fw-normal mb-0'>
                                        <ListGroup.Item action  as="li" className='px-3 py-2'>
                                        <Link to="#" className="stretched-link" title="recent-post"></Link>
                                            <div className="d-flex align-items-center">
                                                <span className="me-2 fs-16 text-primary min-w-fit-content"><i className="bi bi-list-ul"></i></span>
                                                <p className="mb-0 flex-grow-1 overflow-hidden text-truncate">Rebum et voluptua no ipsum elitr nonumy.</p>
                                                <span className="text-muted text-end ms-2 flex-shrink-0">03-10-23</span>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item action  as="li" className='px-3 py-2'>
                                        <Link to="#" className="stretched-link" title="recent-post"></Link>
                                            <div className="d-flex align-items-center">
                                                <span className="me-2 fs-16 text-primary min-w-fit-content"><i className="bi bi-list-ul"></i></span>
                                                <p className="mb-0 flex-grow-1 overflow-hidden text-truncate">Rebum et voluptua no ipsum elitr nonumy.</p>
                                                <span className="text-muted text-end ms-2 flex-shrink-0">03-10-23</span>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item action as="li" className='px-3 py-2'>
                                        <Link to="#" className="stretched-link" title="recent-post"></Link>
                                            <div className="d-flex align-items-center">
                                                <span className="me-2 fs-16 text-primary min-w-fit-content"><i className="bi bi-list-ul"></i></span>
                                                <p className="mb-0 flex-grow-1 overflow-hidden text-truncate">Rebum et voluptua no ipsum elitr nonumy.</p>
                                                <span className="text-muted text-end ms-2 flex-shrink-0">03-10-23</span>
                                            </div>
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">Top Course Categories</div>
                                    <Dropdown>
                                        <Dropdown.Toggle as='a' className="no-caret btn btn-sm btn-outline-light border btn-wave" variant="" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1"></i></Dropdown.Toggle>

                                        <Dropdown.Menu>
                                            <Dropdown.Item href="#/action-1">By Industry</Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">By Size</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Card.Header>
                                <Card.Body className="p-4">
                                    <Row className="align-items-center">
                                        <div className="col-auto mx-auto">
                                            {/* <div id="course-categories"></div> */}
                                            <Course_category/>
                                        </div>
                                        <div className="col">
                                            <Row className="justify-content-between flex-nowrap mb-3">
                                                <div className="col-auto">
                                                    <span><i className="bi bi-circle-fill me-2 fs-8 text-primary"></i>Sales</span>
                                                </div>
                                                <div className="col text-end">
                                                    <span className="text-primary">31%</span>
                                                </div>
                                            </Row>
                                            <Row className="justify-content-between flex-nowrap mb-3">
                                                <div className="col-auto">
                                                    <span><i className="bi bi-circle-fill me-2 fs-8 text-secondary"></i>Marketing</span>
                                                </div>
                                                <div className="col text-end">
                                                    <span className="text-secondary">21%</span>
                                                </div>
                                            </Row>
                                            <Row className="justify-content-between flex-nowrap mb-3">
                                                <div className="col-auto">
                                                    <span><i className="bi bi-circle-fill me-2 fs-8 text-danger"></i>IT</span>
                                                </div>
                                                <div className="col text-end">
                                                    <span className="text-danger">15%</span>
                                                </div>
                                            </Row>
                                            <Row className="justify-content-between flex-nowrap mb-3">
                                                <div className="col-auto">
                                                    <span><i className="bi bi-circle-fill me-2 fs-8 text-info"></i>Consultancy</span>
                                                </div>
                                                <div className="col text-end">
                                                    <span className="text-info">10%</span>
                                                </div>
                                            </Row>
                                            <Row className="justify-content-between flex-nowrap">
                                                <div className="col-auto">
                                                    <span><i className="bi bi-circle-fill me-2 fs-8 text-success"></i>Finance</span>
                                                </div>
                                                <div className="col text-end">
                                                    <span className="text-success">23%</span>
                                                </div>
                                            </Row>
                                        </div>
                                    </Row>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </div>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Courses List
                            </div>
                            <div className="d-flex flex-wrap">
                                <div className="me-3 my-1">
                                    <Form.Control size='sm' type="text" placeholder="Search Here" aria-label=".form-control-sm example" />
                                </div>
                                <Dropdown className="m-1">
                                    <Dropdown.Toggle as='a' className="no-caret btn btn-primary btn-sm btn-wave waves-effect waves-light" variant="" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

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
                                            <th scope="col">S.No</th>
                                            <th scope="col">Course</th>
                                            <th scope="col">Category</th>
                                            <th scope="col">Classes</th>
                                            <th scope="col">Last Updated</th>
                                            <th scope="col">Instructor</th>
                                            <th scope="col">Students</th>
                                            <th scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                1
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center lh-1">
                                                    <div className="me-2">
                                                        <span className="avatar avatar-xs">
                                                            <img src={ALLImages('nft1')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>Ray Optics &amp; Optical Fibre Master Class</div>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge bg='primary-transparent'>Science</Badge>
                                            </td>
                                            <td>
                                                20
                                            </td>
                                            <td>
                                                29-05-2023
                                            </td>
                                            <td>
                                                Shin Opran
                                            </td>
                                            <td>
                                                25
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-1">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info-light btn-wave waves-effect waves-light"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-danger-light btn-wave waves-effect waves-light"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                2
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center lh-1">
                                                    <div className="me-2">
                                                        <span className="avatar avatar-xs">
                                                            <img src={ALLImages('nft2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>Master Linear Alzebra Medium Level</div>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge bg="warning-transparent">Mathematics</Badge>
                                            </td>
                                            <td>
                                                90
                                            </td>
                                            <td>
                                                11-06-2023
                                            </td>
                                            <td>
                                                Arya Neo
                                            </td>
                                            <td>
                                                773
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-1">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info-light btn-wave waves-effect waves-light"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-danger-light btn-wave waves-effect waves-light"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                3
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center lh-1">
                                                    <div className="me-2">
                                                        <span className="avatar avatar-xs">
                                                            <img src={ALLImages('nft8')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>Learn How To Trade And Invest For-Absolute Beginners</div>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge bg="success-transparent">Stocks & Trading</Badge>
                                            </td>
                                            <td>
                                                161
                                            </td>
                                            <td>
                                                10-06-2023
                                            </td>
                                            <td>
                                                Sia Niu
                                            </td>
                                            <td>
                                                51
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-1">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info-light btn-wave waves-effect waves-light"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-danger-light btn-wave waves-effect waves-light"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                4
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center lh-1">
                                                    <div className="me-2">
                                                        <span className="avatar avatar-xs">
                                                            <img src={ALLImages('nft7')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>Digital Marketing Course from Scratch</div>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge bg="info-transparent">Marketing</Badge>
                                            </td>
                                            <td>
                                                115
                                            </td>
                                            <td>
                                                21-06-2023
                                            </td>
                                            <td>
                                                Stuart George
                                            </td>
                                            <td>
                                                1,189
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-1">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info-light btn-wave waves-effect waves-light"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-danger-light btn-wave waves-effect waves-light"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                5
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center lh-1">
                                                    <div className="me-2">
                                                        <span className="avatar avatar-xs">
                                                            <img src={ALLImages('nft5')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>Data Structures &amp; Algorithms For Beginners</div>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge bg="danger-transparent">Programming</Badge>
                                            </td>
                                            <td>
                                                30
                                            </td>
                                            <td>
                                                15-06-2023
                                            </td>
                                            <td>
                                                Boran Ray
                                            </td>
                                            <td>
                                                3,368
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-1">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info-light btn-wave waves-effect waves-light"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-danger-light btn-wave waves-effect waves-light"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                6
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center lh-1">
                                                    <div className="me-2">
                                                        <span className="avatar avatar-xs">
                                                            <img src={ALLImages('nft6')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>Css Zero to Hero Master Class</div>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge bg="teal-transparent">UI/UX</Badge>
                                            </td>
                                            <td>
                                                51
                                            </td>
                                            <td>
                                                22-06-2023
                                            </td>
                                            <td>
                                                Burak Oin
                                            </td>
                                            <td>
                                                252
                                            </td>
                                            <td>
                                                <div className="hstack gap-2 fs-1">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-info-light btn-wave waves-effect waves-light"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-sm btn-danger-light btn-wave waves-effect waves-light"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <div className="d-flex flex-wrap align-items-center">
                                <div>
                                    Showing 6 Entries <i className="bi bi-arrow-right ms-2 fw-medium"></i>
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

export default Course;