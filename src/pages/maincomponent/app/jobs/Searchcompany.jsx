import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, ButtonGroup, Card, Col, Collapse, Dropdown, Form, InputGroup, OverlayTrigger, Pagination, Row, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Select from 'react-select'
import { Catagories } from '../../../common/arreydata/Select2data';
import ALLImages from '../../../common/arreydata/Imagedata';


const Searchcompany = () => {

    const [open, setOpen] = useState(false);

    const [open1, setOpen1] = useState(false);

    return (
        <Fragment>
            <Pageheader homepage='Company Search' activepage='Jobs' page='Company Search' />

            <Row>
                <Col xxl={3} lg={5}>
                    <Card className="custom-card products-navigation-card">
                        <Card.Body className="p-0">
                            <div className="p-4 border-bottom">
                                <h6 className="fw-medium mb-0">Industry Type</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-1" defaultChecked />
                                        <label className="form-check-label" htmlFor="c-1">
                                            Research & Developement
                                        </label>
                                        <span className="badge bg-light text-default  float-end ms-1">2,712</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-2" />
                                        <label className="form-check-label" htmlFor="c-2">
                                            Accounting
                                        </label>
                                        <span className="badge bg-light text-default  float-end ms-1">536</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-3" defaultChecked />
                                        <label className="form-check-label" htmlFor="c-3">
                                            Business Process
                                        </label>
                                        <span className="badge bg-light text-default  float-end ms-1">18,289</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-4" defaultChecked />
                                        <label className="form-check-label" htmlFor="c-4">
                                            Consulting
                                        </label>
                                        <span className="badge bg-light text-default  float-end ms-1">3,453</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-5" />
                                        <label className="form-check-label" htmlFor="c-5">
                                            Administrative Support
                                        </label>
                                        <span className="badge bg-light text-default  float-end ms-1">7,165</span>
                                    </div>
                                    <Collapse in={open}>
                                        <div id="example-collapse-text">
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="cc-6" />
                                                <label className="form-check-label" htmlFor="cc-6">
                                                    Human Resources
                                                </label>
                                                <span className="badge bg-light text-default  float-end">5,964</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="cc-7" />
                                                <label className="form-check-label" htmlFor="cc-7">
                                                    Marketing
                                                </label>
                                                <span className="badge bg-light text-default  float-end">2,123</span>
                                            </div>
                                        </div>
                                    </Collapse>
                                </div>
                                <Link className="ecommerce-more-link" onClick={() => setOpen(!open)} to="#" role="button" aria-expanded={open} aria-controls="category-more">MORE</Link>
                            </div>

                            <div className="p-4 border-bottom">
                                <h6 className="fw-medium mb-0">Location</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="available-1" defaultChecked />
                                        <label className="form-check-label" htmlFor="available-1">
                                            Hyderabad
                                        </label>
                                        <span className="badge bg-light text-default  float-end">512</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="available-2" />
                                        <label className="form-check-label" htmlFor="available-2">
                                            Banglore
                                        </label>
                                        <span className="badge bg-light text-default  float-end">2,186</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="available-3" />
                                        <label className="form-check-label" htmlFor="available-3">
                                            Chennai
                                        </label>
                                        <span className="badge bg-light text-default  float-end">734</span>
                                    </div>
                                    <Collapse in={open1}>
                                        <div id="example-collapse-text">
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="c-6" />
                                                <label className="form-check-label" htmlFor="c-6">
                                                    Pune
                                                </label>
                                                <span className="badge bg-light text-default  float-end">5,964</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="c-7" />
                                                <label className="form-check-label" htmlFor="c-7">
                                                    USA
                                                </label>
                                                <span className="badge bg-light text-default  float-end">2,123</span>
                                            </div>
                                        </div>
                                    </Collapse>
                                    <Link className="ecommerce-more-link" onClick={() => setOpen1(!open1)} to="#" role="button" aria-expanded={open1} aria-controls="location-more">MORE</Link>
                                </div>
                            </div>
                            <div className="p-4 border-bottom">
                                <h6 className="fw-medium mb-0">Company Size</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="bond-1" defaultChecked />
                                        <label className="form-check-label" htmlFor="bond-1">
                                            0-50
                                        </label>
                                        <span className="badge bg-light text-default  float-end">145</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="bond-2" />
                                        <label className="form-check-label" htmlFor="bond-2">
                                            50 - 100
                                        </label>
                                        <span className="badge bg-light text-default  float-end">432</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="bond-3" />
                                        <label className="form-check-label" htmlFor="bond-3">
                                            100 - 150
                                        </label>
                                        <span className="badge bg-light text-default  float-end">123</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 border-bottom">
                                <h6 className="fw-medium mb-0">Recruiter Type</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="Recruiter-1" defaultChecked />
                                        <label className="form-check-label" htmlFor="Recruiter-1">
                                            Direct Company
                                        </label>
                                        <span className="badge bg-light text-default  float-end">13</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="Recruiter-2" />
                                        <label className="form-check-label" htmlFor="Recruiter-2">
                                            Agency
                                        </label>
                                        <span className="badge bg-light text-default  float-end">67</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 border-bottom">
                                <h6 className="fw-medium mb-0">Job Vacancies</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="vacancies-1" defaultChecked />
                                        <label className="form-check-label" htmlFor="vacancies-1">
                                            0 -10
                                        </label>
                                        <span className="badge bg-light text-default  float-end">13</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="vacancies-2" />
                                        <label className="form-check-label" htmlFor="vacancies-2">
                                            10 - 20
                                        </label>
                                        <span className="badge bg-light text-default  float-end">67</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="vacancies-3" />
                                        <label className="form-check-label" htmlFor="vacancies-3">
                                            20 +above
                                        </label>
                                        <span className="badge bg-light text-default  float-end">67</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 border-bottom">
                                <h6 className="fw-medium mb-0">Type of Employement</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-1" defaultChecked />
                                        <label className="form-check-label" htmlFor="j-1">
                                            Full Time
                                        </label>
                                        <span className="badge bg-light text-default  float-end">512</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-2" defaultChecked />
                                        <label className="form-check-label" htmlFor="j-2">
                                            Part Time
                                        </label>
                                        <span className="badge bg-light text-default  float-end">2,186</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-3" defaultChecked />
                                        <label className="form-check-label" htmlFor="j-3">
                                            Internship
                                        </label>
                                        <span className="badge bg-light text-default  float-end">734</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-4" />
                                        <label className="form-check-label" htmlFor="j-4">
                                            Freelancer
                                        </label>
                                        <span className="badge bg-light text-default  float-end">16</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-5" />
                                        <label className="form-check-label" htmlFor="j-5">
                                            Remote Job
                                        </label>
                                        <span className="badge bg-light text-default  float-end">1,432</span>
                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={9} lg={7}>
                    <Row className="align-items-center mb-4">
                        <Col lg={12}>
                            <InputGroup className='companies-search-input'>
                                <Form.Control className="w-25" placeholder="Enter your keyword here" aria-label="Text input with segmented dropdown button" />
                                <Select options={Catagories} classNamePrefix="Select2" />
                                <Form.Control className="w-25" placeholder="Search by location" aria-label="Text input with segmented dropdown button" />
                                <Button variant="primary"><i className="ri-search-line"></i></Button>
                            </InputGroup>
                        </Col>
                    </Row>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <h5 className="fw-medium mb-0 flex-grow-1">1287 <span className="fw-normal fs-18">Companies match for your search</span> </h5>
                                        <Dropdown as={ButtonGroup}>
                                            <Dropdown.Toggle variant='outline-light' className='border' id="dropdown-basic">
                                                Sort By
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#/action-1">Premium</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">Newest</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">Most Relevant</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Fresher</Dropdown.Item>
                                                <Dropdown.Item href="#/action-5">Experienced</Dropdown.Item>
                                                <Dropdown.Item href="#/action-6">Bond Agreement</Dropdown.Item>
                                                <Dropdown.Item href="#/action-7">Flexible Shift</Dropdown.Item>
                                                <Dropdown.Item href="#/action-8">Day Shift</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="avatar avatar-xl bg-white shadow-sm border p-2 avatar-rounded">
                                            <img src={ALLImages('comppanyLogo1')} alt="" />
                                        </span>
                                        <div className="ms-2">
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to="#">Spotech Technical Solutions <OverlayTrigger overlay={<Tooltip>Verified company</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2">
                                                <Link to="#"><i className="bi bi-geo-alt fs-11"></i> Kondapur, Hyderabad, </Link>
                                                <p className="mb-0 text-muted">Establishment year - 2019</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-half"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(142)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="flex-grow-1">
                                            <OverlayTrigger overlay={<Tooltip>No of employees</Tooltip>}><Link to="#" className="badge badge-md rounded-pill me-2 bg-info-transparent"><i className="bi bi-people me-1"></i>No. of Emp : 345</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill me-2 bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Vacancies : 50</Link>
                                        </div>
                                        <Link to="#" className="btn btn-wave btn-primary">
                                            View Profile <i className="ri-arrow-right-line align-middle"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="avatar avatar-xl bg-white shadow-sm border p-2 avatar-rounded">
                                            <img src={ALLImages('comppanyLogo2')} alt="" />
                                        </span>
                                        <div className="ms-2">
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to="#"> G Technical Solutions <OverlayTrigger overlay={<Tooltip>Verified company</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2">
                                                <Link to="#"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Hyderabad, </Link>
                                                <p className="mb-0 text-muted">Establishment year - 2015</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(134)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="flex-grow-1">
                                            <OverlayTrigger overlay={<Tooltip>No of employees</Tooltip>}><Link to="#" className="badge badge-md rounded-pill me-2 bg-info-transparent"><i className="bi bi-people me-1"></i>No. of Emp : 146</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill me-2 bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Vacancies : 40</Link>
                                        </div>
                                        <Link to="#" className="btn btn-wave btn-primary">
                                            View Profile <i className="ri-arrow-right-line align-middle"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="avatar avatar-xl bg-white shadow-sm border p-2 avatar-rounded">
                                            <img src={ALLImages('comppanyLogo3')} alt="" />
                                        </span>
                                        <div className="ms-2">
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to="#"> Diego Technical Solutions <OverlayTrigger overlay={<Tooltip>Verified company</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2">
                                                <Link to="#"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Chennai, </Link>
                                                <p className="mb-0 text-muted">Establishment year - 2013</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(234)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="flex-grow-1">
                                            <OverlayTrigger overlay={<Tooltip>No of employees</Tooltip>}><Link to="#" className="badge badge-md rounded-pill me-2 bg-info-transparent"><i className="bi bi-people me-1"></i>No. of Emp : 56</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill me-2 bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Vacancies : 35</Link>
                                        </div>
                                        <Link to="#" className="btn btn-wave btn-primary">
                                            View Profile <i className="ri-arrow-right-line align-middle"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="avatar avatar-xl bg-white shadow-sm border p-2 avatar-rounded">
                                            <img src={ALLImages('comppanyLogo7')} alt="" />
                                        </span>
                                        <div className="ms-2">
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to="#"> Spoteck Solutions Pvt Ltd <OverlayTrigger overlay={<Tooltip>Verified company</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2">
                                                <Link to="#"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Banglore, </Link>
                                                <p className="mb-0 text-muted">Establishment year - 2002</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-half"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(239)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="flex-grow-1">
                                            <OverlayTrigger overlay={<Tooltip>No of employees</Tooltip>}><Link to="#" className="badge badge-md rounded-pill me-2 bg-info-transparent"><i className="bi bi-people me-1"></i>No. of Emp : 120</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill me-2 bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Vacancies : 10</Link>
                                        </div>
                                        <Link to="#" className="btn btn-wave btn-primary">
                                            View Profile <i className="ri-arrow-right-line align-middle"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Share this Company</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-share"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="avatar avatar-xl bg-white shadow-sm border p-2 avatar-rounded">
                                            <img src={ALLImages('comppanyLogo5')} alt="" />
                                        </span>
                                        <div className="ms-2">
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to="#"> Vehement Capital Partners <OverlayTrigger overlay={<Tooltip>Verified company</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2">
                                                <Link to="#"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Banglore, </Link>
                                                <p className="mb-0 text-muted">Establishment year - 2017</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-half"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(239)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="flex-grow-1">
                                            <OverlayTrigger overlay={<Tooltip>No of employees</Tooltip>}><Link to="#" className="badge badge-md rounded-pill me-2 bg-info-transparent"><i className="bi bi-people me-1"></i>No. of Emp : 120</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill me-2 bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Vacancies : 10</Link>
                                        </div>
                                        <Link to="#" className="btn btn-wave btn-primary">
                                            View Profile <i className="ri-arrow-right-line align-middle"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Share this Company</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-share"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="avatar avatar-xl bg-white shadow-sm border p-2 avatar-rounded">
                                            <img src={ALLImages('comppanyLogo6')} alt="" />
                                        </span>
                                        <div className="ms-2">
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to="#"> Wonka Industries <OverlayTrigger overlay={<Tooltip>Verified company</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2">
                                                <Link to="#"><i className="bi bi-geo-alt fs-11"></i> Kukatpally, Hyderabad, </Link>
                                                <p className="mb-0 text-muted">Establishment year - 2000</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-half"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(764)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="flex-grow-1">
                                            <OverlayTrigger overlay={<Tooltip>No of employees</Tooltip>}><Link to="#" className="badge badge-md rounded-pill me-2 bg-info-transparent"><i className="bi bi-people me-1"></i>No. of Emp : 120</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill me-2 bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Vacancies : 10</Link>
                                        </div>
                                        <Link to="#" className="btn btn-wave btn-primary">
                                            View Profile <i className="ri-arrow-right-line align-middle"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="avatar avatar-xl bg-white shadow-sm border p-2 avatar-rounded">
                                            <img src={ALLImages('comppanyLogo10')} alt="" />
                                        </span>
                                        <div className="ms-2">
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to="#">Spotech Technical Solutions <OverlayTrigger overlay={<Tooltip>Verified company</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2">
                                                <Link to="#"><i className="bi bi-geo-alt fs-11"></i> Kondapur, Hyderabad, </Link>
                                                <p className="mb-0 text-muted">Establishment year - 2019</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-half"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(142)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="flex-grow-1">
                                            <OverlayTrigger overlay={<Tooltip>No of employees</Tooltip>}><Link to="#" className="badge badge-md rounded-pill me-2 bg-info-transparent"><i className="bi bi-people me-1"></i>No. of Emp : 345</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill me-2 bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Vacancies : 50</Link>
                                        </div>
                                        <Link to="#" className="btn btn-wave btn-primary">
                                            View Profile <i className="ri-arrow-right-line align-middle"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to="#" className="avatar avatar-rounded bg-light text-default avatar-sm"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="avatar avatar-xl bg-white shadow-sm border p-2 avatar-rounded">
                                            <img src={ALLImages('comppanyLogo9')} alt="" />
                                        </span>
                                        <div className="ms-2">
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to="#"> G Technical Solutions <OverlayTrigger overlay={<Tooltip>Verified company</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2">
                                                <Link to="#"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Hyderabad, </Link>
                                                <p className="mb-0 text-muted">Establishment year - 2015</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill me-1"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(134)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                        <div className="flex-grow-1">
                                            <OverlayTrigger overlay={<Tooltip>No of employees</Tooltip>}><Link to="#" className="badge badge-md rounded-pill me-2 bg-info-transparent"><i className="bi bi-people me-1"></i>No. of Emp : 146</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill me-2 bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Vacancies : 40</Link>
                                        </div>
                                        <Link to="#" className="btn btn-wave btn-primary">
                                            View Profile <i className="ri-arrow-right-line align-middle"></i>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                    <Pagination className='mb-4 justify-content-end'>
                        <Pagination.Item disabled>Prev</Pagination.Item>
                        <Pagination.Item active>{1}</Pagination.Item>
                        <Pagination.Item>{2}</Pagination.Item>
                        <Pagination.Item>{3}</Pagination.Item>
                        <Pagination.Item>Next</Pagination.Item>
                    </Pagination>
                </Col>
            </Row>
        </Fragment >
    );
};

export default Searchcompany;