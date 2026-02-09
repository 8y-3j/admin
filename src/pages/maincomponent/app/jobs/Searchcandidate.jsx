import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { ButtonGroup, Card, Col, Collapse, Dropdown, Form, InputGroup, OverlayTrigger, Pagination, Row, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Select from 'react-select';
import { SearchCatagory, workExp } from '../../../common/arreydata/Select2data';
import ALLImages from '../../../common/arreydata/Imagedata';
import { Customslider } from '../../../common/reusedcomponent/SliderFunctionality';

const Searchcandidate = () => {
    const [open, setOpen] = useState(false);
    const [open1, setOpen1] = useState(false);
    return (
        <Fragment>

            <Pageheader homepage='Search Candidate' activepage='Jobs' page='Search Candidate' />

            <Row>
                <Col xxl={3} xl={4}>
                    <Card className="custom-card products-navigation-card">
                        <Card.Body className="p-0">
                            <div className="px-2 py-4 px-sm-4 border-bottom">
                                <h6 className="fw-medium mb-0">Categories</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-1" checked />
                                        <label className="form-check-label" htmlFor="c-1">
                                            R &amp; D
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">2,712</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-2" />
                                        <label className="form-check-label" htmlFor="c-2">
                                            Accounting
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">536</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-3" checked />
                                        <label className="form-check-label" htmlFor="c-3">
                                            Business Process
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">18,289</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-4" checked />
                                        <label className="form-check-label" htmlFor="c-4">
                                            Consulting
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">3,453</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="c-5" />
                                        <label className="form-check-label" htmlFor="c-5">
                                            Administrative Support
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">7,165</span>
                                    </div>
                                    <Collapse in={open}>
                                        <div id="example-collapse-text">
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="c-6" />
                                                <label className="form-check-label" htmlFor="c-6">
                                                    Human Resources
                                                </label>
                                                <span className="badge bg-light text-default fw-500 float-end">5,964</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="c-7" />
                                                <label className="form-check-label" htmlFor="c-7">
                                                    Marketing
                                                </label>
                                                <span className="badge bg-light text-default fw-500 float-end">2,123</span>
                                            </div>
                                        </div>
                                    </Collapse>
                                    <Link className="ecommerce-more-link" onClick={() => setOpen(!open)} to="#" role="button" aria-expanded={open} aria-controls="category-more">MORE</Link>
                                </div>
                            </div>
                            <div className="px-2 py-4 px-sm-4 border-bottom">
                                <h6 className="fw-medium mb-0">Availability</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="available-1" checked />
                                        <label className="form-check-label" htmlFor="available-1">
                                            Immediate
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">512</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="available-2" />
                                        <label className="form-check-label" htmlFor="available-2">
                                            30 Days
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">2,186</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="available-3" />
                                        <label className="form-check-label" htmlFor="available-3">
                                            3 Months
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">734</span>
                                    </div>
                                </div>
                            </div>
                            <div className="px-2 py-4 px-sm-4 border-bottom">
                                <h6 className="fw-medium mb-0">Bond Agreement</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="bond-1" checked />
                                        <label className="form-check-label" htmlFor="bond-1">
                                            1 Year
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">512</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="bond-2" />
                                        <label className="form-check-label" htmlFor="bond-2">
                                            2 Years
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">512</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="bond-3" />
                                        <label className="form-check-label" htmlFor="bond-3">
                                            3 Years
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">512</span>
                                    </div>
                                </div>
                            </div>
                            <div className="px-2 py-4 px-sm-4 border-bottom">
                                <h6 className="fw-medium mb-0">Languages</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="languages-1" checked />
                                        <label className="form-check-label" htmlFor="languages-1">
                                            English
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">13</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="languages-2" />
                                        <label className="form-check-label" htmlFor="languages-2">
                                            Hindi
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">67</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="languages-3" />
                                        <label className="form-check-label" htmlFor="languages-3">
                                            Telugu
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">58</span>
                                    </div>
                                </div>
                            </div>
                            <div className="px-2 py-4 px-sm-4 border-bottom">
                                <h6 className="fw-medium mb-0">Job Type</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-1" checked />
                                        <label className="form-check-label" htmlFor="j-1">
                                            Full Time
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">512</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-2" checked />
                                        <label className="form-check-label" htmlFor="j-2">
                                            Part Time
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">2,186</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-3" checked />
                                        <label className="form-check-label" htmlFor="j-3">
                                            Internship
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">734</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-4" />
                                        <label className="form-check-label" htmlFor="j-4">
                                            Freelancer
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">16</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="j-5" />
                                        <label className="form-check-label" htmlFor="j-5">
                                            Remote Job
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">1,432</span>
                                    </div>
                                </div>
                            </div>
                            <div className="px-2 py-4 px-sm-4 border-bottom">
                                <h6 className="fw-medium mb-0">Salary Range</h6>
                                <div className="px-2 py-3 pb-0">
                                <Customslider/>
                                </div>
                            </div>
                            <div className="px-2 py-4 px-sm-4 border-bottom">
                                <h6 className="fw-medium mb-0">Qualification</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="q-1" />
                                        <label className="form-check-label" htmlFor="q-1">
                                            All Education Levels
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">16,563</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="q-2" checked />
                                        <label className="form-check-label" htmlFor="q-2">
                                            10th Pass and Above
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">15,234</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="q-3" />
                                        <label className="form-check-label" htmlFor="q-3">
                                            12th Pass and Above
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">6,278</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="q-4" checked />
                                        <label className="form-check-label" htmlFor="q-4">
                                            Diploma and Graduate
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">4,531</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="q-5" />
                                        <label className="form-check-label" htmlFor="q-5">
                                            Post Graduate
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">2,405</span>
                                    </div>
                                </div>
                            </div>
                            <div className="px-2 py-4 px-sm-4">
                                <h6 className="fw-medium mb-0">Skills</h6>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="s-1" checked />
                                        <label className="form-check-label" htmlFor="s-1">
                                            HTML5
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">23,156</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="s-2" checked />
                                        <label className="form-check-label" htmlFor="s-2">
                                            Javascript
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">15,632</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="s-3" />
                                        <label className="form-check-label" htmlFor="s-3">
                                            PHP
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">15,032</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input me-2" type="checkbox" value="" id="s-4" checked />
                                        <label className="form-check-label" htmlFor="s-4">
                                            CSS3
                                        </label>
                                        <span className="badge bg-light text-default fw-500 float-end">7,154</span>
                                    </div>
                                    <Collapse in={open1}>
                                        <div id="example-collapse-text">
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="s-5" />
                                                <label className="form-check-label" htmlFor="s-5">
                                                    Bootstrap
                                                </label>
                                                <span className="badge bg-light text-default fw-500 float-end">5,946</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="s-6" />
                                                <label className="form-check-label" htmlFor="s-6">
                                                    Angular
                                                </label>
                                                <span className="badge bg-light text-default fw-500 float-end">3,267</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input me-2" type="checkbox" value="" id="s-7" />
                                                <label className="form-check-label" htmlFor="s-7">
                                                    React
                                                </label>
                                                <span className="badge bg-light text-default fw-500 float-end">578</span>
                                            </div>
                                        </div>
                                    </Collapse>
                                    <Link className="ecommerce-more-link" onClick={() => setOpen1(!open1)} to="#" role="button" aria-expanded={open1}>MORE</Link>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={9} xl={8}>
                    <Row className="align-items-center">
                        <Col lg={12}>
                            <Card className="custom-card border-0 shadow-none">
                                <Card.Body className="p-md-0">
                                    <InputGroup className="companies-search-input flex-sm-nowrap">
                                        <Form.Control className='w-25' aria-label="Text input with segmented dropdown button" placeholder="Enter your keyword here" />
                                        <Select options={SearchCatagory} classNamePrefix="Select2" defaultValue={SearchCatagory[0]} />
                                        <Form.Control className='w-25' aria-label="Text input with segmented dropdown button" placeholder="Search by location" />
                                        <Select options={workExp} classNamePrefix="Select2"  defaultValue={workExp[0]} />
                                        <button type="button" className="btn btn-primary z-0"><i className="ri-search-line"></i></button>
                                    </InputGroup>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex flex-wrap gap-2 align-items-center">
                                        <h5 className="fw-medium mb-0 flex-grow-1">1287 <span className="fw-normal fs-18">Candidates match your job search</span> </h5>
                                        <Dropdown as={ButtonGroup} className=''>
                                            <Dropdown.Toggle variant="outline-light" className='border' id="dropdown-basic"> Sort By </Dropdown.Toggle>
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
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face1')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}> Charlotte <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Software Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Kondapur, Hyderabad</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-half"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(142)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> Graduate</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> flexible-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Immediate Joinee</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Good at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span> <OverlayTrigger overlay={<Tooltip>Current</Tooltip>}><span className="fw-medium"> $2,300</span></OverlayTrigger> - <OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $3,678</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Hindi, Telugu</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">HTML</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">CSS</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Javascript</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <OverlayTrigger overlay={<Tooltip>1 year bond accepted</Tooltip>}><Link to="#" className="badge badge-md rounded-pill bg-info-transparent me-1"><i className="bi bi-hand-thumbs-up me-1"></i>1 year bond accepted</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Exp : 2 Years</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face3')} alt="" />
                                            </span>
                                        </div>
                                        <div>

                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}> Isabella <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Web Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Hyderabad</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="mb-0 ms-1 min-w-fit-content text-muted">
                                                    <span>(35)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> Post Graduate</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> flexible-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Within 10 Days</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Good at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span> <OverlayTrigger overlay={<Tooltip>Current</Tooltip>}><span className="fw-medium"> $3,600</span></OverlayTrigger> - <OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $4,700</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Telugu</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">React</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">React Native</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <OverlayTrigger overlay={<Tooltip>2 year bond accepted</Tooltip>}><Link to="#" className="badge badge-md rounded-pill bg-info-transparent me-1"><i className="bi bi-hand-thumbs-up me-1"></i>2 years bond accepted</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Exp : 4 Years</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face21')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}> Abigail <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Python Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Chennai</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="mb-0 ms-1 min-w-fit-content text-muted">
                                                    <span>(56)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> MBA</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> Day-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Within 30 Days</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Avg at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span> <OverlayTrigger overlay={<Tooltip>Current</Tooltip>}><span className="fw-medium"> $4,300</span></OverlayTrigger> - <OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $5,000</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Hindi</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Python</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Java</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">React</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Exp : 5 Years</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face5')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}>  Abigail <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Java Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Banglore</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="mb-0 ms-1 min-w-fit-content text-muted">
                                                    <span>(13)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> MBA</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> Day-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Within 30 Days</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Good at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span><OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $3,678</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Hindi, Telugu</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Java</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Core Java</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <OverlayTrigger overlay={<Tooltip>2 year bond accepted</Tooltip>}><Link to="#" className="badge badge-md rounded-pill bg-info-transparent me-1"><i className="bi bi-hand-thumbs-up me-1"></i>2 years bond accepted</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Fresher</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face13')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}> Toni Stark <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Angular Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Nellore</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="mb-0 ms-1 min-w-fit-content text-muted">
                                                    <span>(18)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> MCA</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> flexible-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Within 15 Days</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Fluent at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span> <OverlayTrigger overlay={<Tooltip>Current</Tooltip>}><span className="fw-medium"> $3,600</span></OverlayTrigger> - <OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $4,700</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Telugu</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Angular</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Advanced Java</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <OverlayTrigger overlay={<Tooltip>2 year bond accepted</Tooltip>}><Link to="#" className="badge badge-md rounded-pill bg-info-transparent me-1"><i className="bi bi-hand-thumbs-up me-1"></i>2 years bond accepted</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Exp : 5 Years</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face21')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}> Christopher <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">AWS Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Kukatpally, Hyderabad</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="mb-0 ms-1 min-w-fit-content text-muted">
                                                    <span>(13)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> MBA</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> Day-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Within 30 Days</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Good at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span><OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $8,900</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Hindi, Telugu</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">AWS Lambda</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Athena</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Linux</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Fresher</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face1')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}> Scarlett <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Software Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Kondapur, Hyderabad</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-half"></i></span>
                                                </div>
                                                <Link to="#" className="ms-1 min-w-fit-content text-muted">
                                                    <span>(142)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> Graduate</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> flexible-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Immediate Joinee</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Good at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span> <OverlayTrigger overlay={<Tooltip>Current</Tooltip>}><span className="fw-medium"> $2,300</span></OverlayTrigger> - <OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $3,678</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Hindi, Telugu</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">HTML</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">CSS</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Javascript</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <OverlayTrigger overlay={<Tooltip>1 year bond accepted</Tooltip>}><Link to="#" className="badge badge-md rounded-pill bg-info-transparent me-1"><i className="bi bi-hand-thumbs-up me-1"></i>1 year bond accepted</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Exp : 2 Years</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face3')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}> Victoria <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Web Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Hyderabad</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="mb-0 ms-1 min-w-fit-content text-muted">
                                                    <span>(35)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> Post Graduate</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> flexible-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Within 10 Days</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Good at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span> <OverlayTrigger overlay={<Tooltip>Current</Tooltip>}><span className="fw-medium"> $3,600</span></OverlayTrigger> - <OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $4,700</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Telugu</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">React</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">React Native</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <OverlayTrigger overlay={<Tooltip>2 year bond accepted</Tooltip>}><Link to="#" className="badge badge-md rounded-pill bg-info-transparent me-1"><i className="bi bi-hand-thumbs-up me-1"></i>2 years bond accepted</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Exp : 4 Years</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face21')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}> Olivia <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Python Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Chennai</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="mb-0 ms-1 min-w-fit-content text-muted">
                                                    <span>(56)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> MBA</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> Day-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Within 30 Days</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Avg at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span> <OverlayTrigger overlay={<Tooltip>Current</Tooltip>}><span className="fw-medium"> $4,300</span></OverlayTrigger> - <OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $5,000</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Hindi</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Python</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Java</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">React</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Exp : 5 Years</Link>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="btn-list float-end">
                                        <OverlayTrigger overlay={<Tooltip>Download Resume</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-primary text-fixed-white"><span><i className="bi bi-download"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>Add to Wishlist</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-heart"></i></span></Link></OverlayTrigger>
                                        <OverlayTrigger overlay={<Tooltip>View Profile</Tooltip>}><Link to='#' className="avatar avatar-rounded avatar-sm bg-light text-default border"><span><i className="bi bi-eye"></i></span></Link></OverlayTrigger>
                                    </div>
                                    <div className="d-flex mb-3 align-items-center flex-wrap gap-2">
                                        <div>
                                            <span className="avatar avatar-lg avatar-rounded">
                                                <img src={ALLImages('face5')} alt="" />
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="fw-medium mb-0 d-flex align-items-center"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/candidatedetails/`}>Emily <OverlayTrigger overlay={<Tooltip>Verified candidate</Tooltip>}><i className="bi bi-check-circle-fill text-success fs-16"></i></OverlayTrigger></Link></h5>
                                            <div className="d-flex gap-2 flex-wrap">
                                                <Link to="#">Java Developer</Link>
                                                <p className="mb-0 fs-12 text-muted"><i className="bi bi-geo-alt fs-11"></i> Gachibowli, Banglore</p>
                                            </div>
                                            <div className="d-flex align-items-center fs-12 text-muted flex-wrap">
                                                <p className="fs-12 mb-0">Ratings : </p>
                                                <div className="min-w-fit-content ms-2">
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star-fill"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                    <span className="text-warning"><i className="bi bi-star"></i></span>
                                                </div>
                                                <Link to="#" className="mb-0 ms-1 min-w-fit-content text-muted">
                                                    <span>(13)</span>
                                                    <span>Ratings</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="popular-tags mb-4">
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-mortarboard text-muted me-1"></i> MBA</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-moon-stars text-muted me-1"></i> Day-shift</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-clock text-muted me-1"></i> Within 30 Days</Link>
                                        <Link to="#" className="badge rounded-pill bg-light text-default me-1"><i className="bi bi-broadcast text-muted me-1"></i> Good at English</Link>
                                    </div>
                                    <div className="d-flex align-items-center flex-wrap gap-3">
                                        <p className="mb-0 flex-grow-1"><span className="text-muted">Package (Yearly) :</span><OverlayTrigger overlay={<Tooltip>Expected</Tooltip>}><span className="fw-medium"> $3,678</span></OverlayTrigger> </p>
                                        <p className="mb-0"><span className="text-muted"> Languages :</span> <span className="fw-medium"> English, Hindi, Telugu</span></p>
                                    </div>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="mb-0 fw-medium">Skills :</h6>
                                        <div className="popular-tags flex-grow-1">
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Java</Link>
                                            <Link to="#" className="badge rounded-pill bg-light text-default me-1">Core Java</Link>
                                            <Link to="#" className="badge rounded-pill bg-primary-transparent">More</Link>
                                        </div>
                                        <div>
                                            <OverlayTrigger overlay={<Tooltip>2 year bond accepted</Tooltip>}><Link to="#" className="badge badge-md rounded-pill bg-info-transparent me-1"><i className="bi bi-hand-thumbs-up me-1"></i>2 years bond accepted</Link></OverlayTrigger>
                                            <Link to="#" className="badge badge-md rounded-pill bg-primary-transparent"><i className="bi bi-briefcase me-1"></i>Fresher</Link>
                                        </div>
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

export default Searchcandidate;