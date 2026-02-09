import { Fragment, useState } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, ListGroup, Nav, Row, Tab } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ALLImages from '../../common/arreydata/Imagedata';
import SimpleBar from 'simplebar-react';

import Lightbox from "yet-another-react-lightbox";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";


const Profile = () => {

    //gallery function 

    const [open, setOpen] = useState(false);

    const imageNames = [
        'media40', 'media41', 'media42', 'media43', 'media44',
        'media45', 'media46', 'media60', 'media26', 'media32',
        'media30', 'media31'
    ];
    return (
        <Fragment>
            <Pageheader homepage='Profile' activepage='Pages' page='Profile' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-sm-flex flex-wrap align-items-top gap-5 p-2 border-bottom-0">
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-4">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xxl avatar-rounded online me-3">
                                                <img src={ALLImages('face9')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill main-profile-info">
                                            <div className="d-flex align-items-center justify-content-between mb-1">
                                                <h6 className="fw-medium mb-1">Toni Stark</h6>
                                            </div>
                                            <p className="mb-1 text-muted op-7">Chief Executive Officer (C.E.O)</p>
                                            <p className="fs-12 mb-0 op-5">
                                                <span className="me-3"><i className="ri-building-line me-1 align-middle"></i>Georgia</span>
                                                <span><i className="ri-map-pin-line me-1 align-middle"></i>Washington D.C</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="d-sm-flex justify-content-center mb-0">
                                        <div className="me-sm-3 mb-2 border p-3 border-dashed rounded">
                                            <p className="fw-bold fs-20 text-shadow mb-0">113</p>
                                            <p className="mb-0 fs-11 op-5">Projects</p>
                                        </div>
                                        <div className="me-sm-3 mb-2 border p-3 border-dashed rounded">
                                            <p className="fw-bold fs-20 text-shadow mb-0">12.2k</p>
                                            <p className="mb-0 fs-11 op-5">Followers</p>
                                        </div>
                                        <div className="me-0 me-sm-3 mb-2 border p-3 border-dashed rounded">
                                            <p className="fw-bold fs-20 text-shadow mb-0">128</p>
                                            <p className="mb-0 fs-11 op-5">Following</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="professional-bio">
                                    <div className="mb-4">
                                        <p className="fs-15 mb-3 fw-medium">Professional Bio :</p>
                                        <p className="fs-12 text-muted op-7 mb-0">
                                            I am <b className="text-default">Toni Stark,</b> here by conclude that,i am the founder and managing director of the prestigeous company name laugh at all and acts as the cheif executieve officer of the company.
                                        </p>
                                    </div>
                                    <div className="mb-0">
                                        <p className="fs-15 mb-2 fw-medium">Links :</p>
                                        <div className="mb-0">
                                            <p className="mb-0">
                                                <Link to="https://themeforest.net/user/spruko/portfolio" target="_blank" className="text-primary"><u>https://themeforest.net/user/spruko/portfolio</u></Link>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <p className="fs-15 mb-3 me-4 fw-medium">Contact Information :</p>
                                    <div className="text-muted">
                                        <p className="mb-4">
                                            <span className="avatar avatar-sm avatar-rounded me-2 bg-light border text-muted">
                                                <i className="ri-mail-line align-middle fs-14"></i>
                                            </span>
                                            tonistark2531@gmail.com
                                        </p>
                                        <p className="mb-4">
                                            <span className="avatar avatar-sm avatar-rounded me-2 bg-light border text-muted">
                                                <i className="ri-phone-line align-middle fs-14"></i>
                                            </span>
                                            +(555) 555-1234
                                        </p>
                                        <p className="mb-0">
                                            <span className="avatar avatar-sm avatar-rounded me-2 bg-light border text-muted">
                                                <i className="ri-map-pin-line align-middle fs-14"></i>
                                            </span>
                                            MIG-1-11, Monroe Street, Georgetown, USA,20071
                                        </p>
                                    </div>
                                </div>
                                <div className="skills-section">
                                    <p className="fs-15 mb-3 me-4 fw-medium">Skills :</p>
                                    <div className="d-flex align-items-center gap-2 flex-wrap mb-4">
                                        <Link to="#">
                                            <span className="badge bg-light border text-muted fw-medium">Cloud computing</span>
                                        </Link>
                                        <Link to="#">
                                            <span className="badge bg-light border text-muted fw-medium">Data analysis</span>
                                        </Link>
                                        <Link to="#">
                                            <span className="badge bg-light border text-muted fw-medium">DevOps</span>
                                        </Link>
                                        <Link to="#">
                                            <span className="badge bg-light border text-muted fw-medium">Machine learning</span>
                                        </Link>
                                        <Link to="#">
                                            <span className="badge bg-light border text-muted fw-medium">Programming</span>
                                        </Link>
                                        <Link to="#">
                                            <span className="badge bg-light border text-muted fw-medium">Security</span>
                                        </Link>
                                        <Link to="#">
                                            <span className="badge bg-light border text-muted fw-medium">Python</span>
                                        </Link>
                                        <Link to="#">
                                            <span className="badge bg-light border text-muted fw-medium">JavaScript</span>
                                        </Link>
                                    </div>
                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <h6 className="fw-medium mb-0">Follow :</h6>
                                        <div className="btn-list mb-0">
                                            <button className="btn btn-sm btn-icon btn-primary-light btn-wave waves-effect waves-light">
                                                <i className="ri-facebook-line fw-medium"></i>
                                            </button>
                                            <button className="btn btn-sm btn-icon btn-secondary-light btn-wave waves-effect waves-light">
                                                <i className="ri-twitter-x-line fw-medium"></i>
                                            </button>
                                            <button className="btn btn-sm btn-icon btn-warning-light btn-wave waves-effect waves-light">
                                                <i className="ri-instagram-line fw-medium"></i>
                                            </button>
                                            <button className="btn btn-sm btn-icon btn-success-light btn-wave waves-effect waves-light">
                                                <i className="ri-github-line fw-medium"></i>
                                            </button>
                                            <button className="btn btn-sm btn-icon btn-danger-light btn-wave waves-effect waves-light">
                                                <i className="ri-youtube-line fw-medium"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row>
                <Col xxl={3} xl={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Personal Info
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <ListGroup as='ul'>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex flex-wrap align-items-center">
                                        <div className="me-2 fw-medium">
                                            Name :
                                        </div>
                                        <span className="fs-12 text-muted">Toni Stark</span>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex flex-wrap align-items-center">
                                        <div className="me-2 fw-medium">
                                            Email :
                                        </div>
                                        <span className="fs-12 text-muted">tonistark231@gmail.com</span>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex flex-wrap align-items-center">
                                        <div className="me-2 fw-medium">
                                            Phone :
                                        </div>
                                        <span className="fs-12 text-muted">+(555) 555-1234</span>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex flex-wrap align-items-center">
                                        <div className="me-2 fw-medium">
                                            Designation :
                                        </div>
                                        <span className="fs-12 text-muted">C.E.O</span>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex flex-wrap align-items-center">
                                        <div className="me-2 fw-medium">
                                            Age :
                                        </div>
                                        <span className="fs-12 text-muted">28</span>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex flex-wrap align-items-center">
                                        <div className="me-2 fw-medium">
                                            Experience :
                                        </div>
                                        <span className="fs-12 text-muted">10 Years</span>
                                    </div>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header>
                            <div className="card-title">
                                Followers :
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <ListGroup as='ul'>
                                <ListGroup.Item as='li'>
                                    <div className="d-sm-flex align-items-top flex-wrap gap-3">
                                        <div>
                                            <span className="avatar avatar-sm">
                                                <img src={ALLImages('face1')} alt="img" />
                                            </span>
                                        </div>
                                        <div className="mt-sm-0 mt-1 fw-medium flex-fill">
                                            <p className="mb-0 lh-1">Alicia Sierra</p>
                                            <span className="fs-11 text-muted op-7">aliciasierra389@gmail.com</span>
                                        </div>
                                        <button className="btn btn-light btn-wave btn-sm">Follow</button>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-sm-flex align-items-top flex-wrap gap-3">
                                        <div>
                                            <span className="avatar avatar-sm">
                                                <img src={ALLImages('face3')} alt="img" />
                                            </span>
                                        </div>
                                        <div className="mt-sm-0 mt-1 fw-medium flex-fill">
                                            <p className="mb-0 lh-1">Samantha Mery</p>
                                            <span className="fs-11 text-muted op-7">samanthamery@gmail.com</span>
                                        </div>
                                        <button className="btn btn-light btn-wave btn-sm">Follow</button>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-sm-flex align-items-top flex-wrap gap-3">
                                        <div>
                                            <span className="avatar avatar-sm">
                                                <img src={ALLImages('face6')} alt="img" />
                                            </span>
                                        </div>
                                        <div className="mt-sm-0 mt-1 fw-medium flex-fill">
                                            <p className="mb-0 lh-1">Juliana Pena</p>
                                            <span className="fs-11 text-muted op-7">juliapena555@gmail.com</span>
                                        </div>
                                        <button className="btn btn-light btn-wave btn-sm">Follow</button>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-sm-flex align-items-top flex-wrap gap-3">
                                        <div>
                                            <span className="avatar avatar-sm">
                                                <img src={ALLImages('face15')} alt="img" />
                                            </span>
                                        </div>
                                        <div className="mt-sm-0 mt-1 fw-medium flex-fill">
                                            <p className="mb-0 lh-1">Adam Smith</p>
                                            <span className="fs-11 text-muted op-7">adamsmith99@gmail.com</span>
                                        </div>
                                        <button className="btn btn-light btn-wave btn-sm">Follow</button>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-sm-flex align-items-top flex-wrap gap-3">
                                        <div>
                                            <span className="avatar avatar-sm">
                                                <img src={ALLImages('face13')} alt="img" />
                                            </span>
                                        </div>
                                        <div className="mt-sm-0 mt-1 fw-medium flex-fill">
                                            <p className="mb-0 lh-1">Farhaan Amhed</p>
                                            <span className="fs-11 text-muted op-7">farhaanahmed989@gmail.com</span>
                                        </div>
                                        <button className="btn btn-light btn-wave btn-sm">Follow</button>
                                    </div>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={9} xl={12}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Body className="p-0">
                                    <Tab.Container id="left-tabs-example" defaultActiveKey="third">
                                        <div className="p-3 border-bottom border-block-end-dashed d-flex align-items-center justify-content-between">
                                            <div>
                                                <Nav as='ul' variant="pills" className="mb-0 tab-style-6 justify-content-start">
                                                    <Nav.Item as='li'><Nav.Link eventKey="first"><i className="ri-gift-line me-1 align-middle d-inline-block"></i>Activity</Nav.Link></Nav.Item>
                                                    <Nav.Item as='li'><Nav.Link eventKey="second"><i className="ri-bill-line me-1 align-middle d-inline-block"></i>Posts</Nav.Link></Nav.Item>
                                                    <Nav.Item as='li'><Nav.Link eventKey="third"><i className="ri-money-dollar-box-line me-1 align-middle d-inline-block"></i>Friends</Nav.Link></Nav.Item>
                                                    <Nav.Item as='li'><Nav.Link eventKey="fourth"><i className="ri-exchange-box-line me-1 align-middle d-inline-block"></i>Gallery</Nav.Link></Nav.Item>
                                                </Nav>
                                            </div>
                                            <div>
                                                <p className="fw-medium mb-2">Complete your profile - <Link to="#" className="text-primary fs-12">Finish now</Link></p>
                                                <div className="progress progress-xs progress-animate">
                                                    <div className="progress-bar bg-primary" role="progressbar" aria-valuenow={60} aria-valuemin={0} aria-valuemax={100} style={{ width: "60%" }}></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-3">
                                            <Tab.Content>
                                                <Tab.Pane eventKey="first" className="p-0 border-0">
                                                    <ul className="list-unstyled profile-timeline">
                                                        <li>
                                                            <div>
                                                                <span className="avatar avatar-sm bg-primary-transparent avatar-rounded profile-timeline-avatar">
                                                                    E
                                                                </span>
                                                                <p className="mb-2">
                                                                    <b>You</b> Commented on <b>alexander taylor</b> post <Link className="text-secondary" to="#"><u>#beautiful day</u></Link>.<span className="float-end fs-11 text-muted">24,Dec 2023 - 14:34</span>
                                                                </p>
                                                                <p className="profile-activity-media mb-0">
                                                                    <Link to="#">
                                                                        <img src={ALLImages('media17')} alt="" />
                                                                    </Link>
                                                                    <Link to="#">
                                                                        <img src={ALLImages('media18')} alt="" />
                                                                    </Link>
                                                                </p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div>
                                                                <span className="avatar avatar-sm avatar-rounded profile-timeline-avatar">
                                                                    <img src={ALLImages('face11')} alt="" />
                                                                </span>
                                                                <p className="text-muted mb-2">
                                                                    <span className="text-default"><b>Json Smith</b> reacted to the post &#128077;</span>.<span className="float-end fs-11 text-muted">18,Dec 2023 - 12:16</span>
                                                                </p>
                                                                <p className="text-muted mb-0">
                                                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae, repellendus rem rerum excepturi aperiam ipsam temporibus inventore ullam tempora eligendi libero sequi dignissimos cumque, et a sint tenetur consequatur omnis!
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
                                                                        <img src={ALLImages('media75')} alt="" />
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
                                                                            <img src={ALLImages('face2')} alt="img" />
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
                                                                    <img src={ALLImages('face5')} alt="" />
                                                                </span>
                                                                <p className="text-muted mb-1">
                                                                    <span className="text-default"><b>Melissa Blue</b> liked your post <b>travel excites</b></span>.<span className="float-end fs-11 text-muted">11,Dec 2023 - 11:18</span>
                                                                </p>
                                                                <p className="text-muted">you are already feeling the tense atmosphere of the video playing in the background</p>
                                                                <p className="profile-activity-media mb-0">
                                                                    <Link to="#">
                                                                        <img src={ALLImages('media59')} className="m-1" alt="" />
                                                                    </Link>
                                                                    <Link to="#">
                                                                        <img src={ALLImages('media60')} className="m-1" alt="" />
                                                                    </Link>
                                                                    <Link to="#">
                                                                        <img src={ALLImages('media61')} className="m-1" alt="" />
                                                                    </Link>
                                                                </p>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div>
                                                                <span className="avatar avatar-sm avatar-rounded profile-timeline-avatar">
                                                                    <img src={ALLImages('media39')} alt="" />
                                                                </span>
                                                                <p className="mb-1">
                                                                    <b>You</b> Commented on <b>Peter Engola</b> post <Link className="text-secondary" to="#"><u>#Mother Nature</u></Link>.<span className="float-end fs-11 text-muted">24,Dec 2023 - 14:34</span>
                                                                </p>
                                                                <p className="text-muted">Technology id developing rapidly kepp uo your work &#128076;</p>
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
                                                </Tab.Pane>
                                                <Tab.Pane eventKey="second" className="p-0 border-0">
                                                    <ListGroup as='ul'>
                                                        <ListGroup.Item as="li">
                                                            <div className="d-sm-flex align-items-center lh-1">
                                                                <div className="me-3">
                                                                    <span className="avatar avatar-md avatar-rounded">
                                                                        <img src={ALLImages('face9')} alt="" />
                                                                    </span>
                                                                </div>
                                                                <div className="flex-fill me-sm-2 mt-1 mt-sm-0">
                                                                    <div className="input-group">
                                                                        <input type="text" className="form-control" placeholder="Recipient's username" aria-label="Recipient's username with two button addons" />
                                                                        <button className="btn btn-light btn-wave d-none d-sm-block" type="button"><i className="bi bi-emoji-smile"></i></button>
                                                                        <button className="btn btn-light btn-wave" type="button"><i className="bi bi-paperclip"></i></button>
                                                                        <button className="btn btn-light btn-wave" type="button"><i className="bi bi-camera"></i></button>
                                                                        <button className="btn btn-primary btn-wave" type="button">Post</button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </ListGroup.Item>
                                                        <SimpleBar id="profile-posts-scroll">
                                                            <ListGroup.Item as='li' className='border-top-0 border-bottom-0'>
                                                                <Row className="gy-3">
                                                                    <Col xxl={12} xl={12} lg={12} md={12} sm={12}>
                                                                        <div className="rounded border">
                                                                            <div className="p-3 d-flex align-items-top flex-wrap">
                                                                                <div className="me-2">
                                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                                        <img src={ALLImages('face9')} alt="" />
                                                                                    </span>
                                                                                </div>
                                                                                <div className="flex-fill">
                                                                                    <p className="mb-1 fw-medium lh-1">You</p>
                                                                                    <p className="fs-11 mb-2 text-muted">24, Dec - 04:32PM</p>
                                                                                    <p className="fs-12 text-muted mb-0">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                                                                                    <p className="fs-12 text-muted mb-3">As opposed to using 'Content here &#128076;</p>
                                                                                    <div className="d-flex align-items-center justify-content-between mb-md-0 mb-2">
                                                                                        <div>
                                                                                            <div className="btn-list">
                                                                                                <button className="btn btn-primary-light btn-sm btn-wave">
                                                                                                    Comment
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-success-light btn-wave">
                                                                                                    <i className="ri-thumb-up-line"></i>
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-danger-light btn-wave">
                                                                                                    <i className="ri-share-line"></i>
                                                                                                </button>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="d-flex align-items-top">
                                                                                    <div>
                                                                                        <span className="badge bg-primary-transparent me-2">Fashion</span>
                                                                                    </div>
                                                                                    <Dropdown>
                                                                                        <Dropdown.Toggle as='a' className="no-caret btn btn-sm btn-icon btn-light btn-wave" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                                                        <Dropdown.Menu>
                                                                                            <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                                                            <Dropdown.Item href="#/action-2">Hide</Dropdown.Item>
                                                                                            <Dropdown.Item href="#/action-3">Edit</Dropdown.Item>
                                                                                        </Dropdown.Menu>
                                                                                    </Dropdown>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <Col xxl={12} xl={12} lg={12} md={12} sm={12}>
                                                                        <div className="rounded border">
                                                                            <div className="p-3 d-flex align-items-top flex-wrap">
                                                                                <div className="me-2">
                                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                                        <img src={ALLImages('face9')} alt="" />
                                                                                    </span>
                                                                                </div>
                                                                                <div className="flex-fill">
                                                                                    <p className="mb-1 fw-medium lh-1">You</p>
                                                                                    <p className="fs-11 mb-2 text-muted">26, Dec - 12:45PM</p>
                                                                                    <p className="fs-12 text-muted mb-1">Shared pictures with 4 of friends <span>Hiren,Sasha,Biden,Thara</span>.</p>
                                                                                    <div className="d-flex lh-1 justify-content-between mb-3">
                                                                                        <div>
                                                                                            <Link to="#">
                                                                                                <span className="avatar avatar-md me-1">
                                                                                                    <img src={ALLImages('media52')} alt="" />
                                                                                                </span>
                                                                                            </Link>
                                                                                            <Link to="#">
                                                                                                <span className="avatar avatar-md me-1">
                                                                                                    <img src={ALLImages('media56')} alt="" />
                                                                                                </span>
                                                                                            </Link>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="d-flex align-items-center justify-content-between mb-md-0 mb-2">
                                                                                        <div>
                                                                                            <div className="btn-list">
                                                                                                <button className="btn btn-primary-light btn-sm btn-wave">
                                                                                                    Comment
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-success-light btn-wave">
                                                                                                    <i className="ri-thumb-up-line"></i>
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-danger-light btn-wave">
                                                                                                    <i className="ri-share-line"></i>
                                                                                                </button>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div>
                                                                                    <div className="d-flex align-items-top">
                                                                                        <div>
                                                                                            <span className="badge bg-success-transparent me-2">Nature</span>
                                                                                        </div>
                                                                                        <Dropdown>
                                                                                            <Dropdown.Toggle as='a' className="no-caret btn btn-sm btn-icon btn-light btn-wave" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                                                            <Dropdown.Menu>
                                                                                                <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                                                                <Dropdown.Item href="#/action-2">Hide</Dropdown.Item>
                                                                                                <Dropdown.Item href="#/action-3">Edit</Dropdown.Item>
                                                                                            </Dropdown.Menu>
                                                                                        </Dropdown>
                                                                                    </div>
                                                                                    <div className="avatar-list-stacked d-block mt-4 text-end">
                                                                                        <span className="avatar avatar-xs avatar-rounded">
                                                                                            <img src={ALLImages('face2')} alt="img" />
                                                                                        </span>
                                                                                        <span className="avatar avatar-xs avatar-rounded">
                                                                                            <img src={ALLImages('face8')} alt="img" />
                                                                                        </span>
                                                                                        <span className="avatar avatar-xs avatar-rounded">
                                                                                            <img src={ALLImages('face2')} alt="img" />
                                                                                        </span>
                                                                                        <span className="avatar avatar-xs avatar-rounded">
                                                                                            <img src={ALLImages('face10')} alt="img" />
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <Col xxl={12} xl={12} lg={12} md={12} sm={12}>
                                                                        <div className="rounded border">
                                                                            <div className="p-3 d-flex align-items-top flex-wrap">
                                                                                <div className="me-2">
                                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                                        <img src={ALLImages('face9')} alt="" />
                                                                                    </span>
                                                                                </div>
                                                                                <div className="flex-fill">
                                                                                    <p className="mb-1 fw-medium lh-1">You</p>
                                                                                    <p className="fs-11 mb-2 text-muted">29, Dec - 09:53AM</p>
                                                                                    <p className="fs-12 text-muted mb-1">Sharing an article that excites me about nature more than what i thought.</p>
                                                                                    <p className="mb-3 profile-post-link">
                                                                                        <Link to="#" className="fs-12 text-primary">
                                                                                            <u>https://www.discovery.com/nature/caring-for-coral</u>
                                                                                        </Link>
                                                                                    </p>
                                                                                    <div className="d-flex align-items-center justify-content-between mb-md-0 mb-2">
                                                                                        <div>
                                                                                            <div className="btn-list">
                                                                                                <button className="btn btn-primary-light btn-sm btn-wave">
                                                                                                    Comment
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-success-light btn-wave">
                                                                                                    <i className="ri-thumb-up-line"></i>
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-danger-light btn-wave">
                                                                                                    <i className="ri-share-line"></i>
                                                                                                </button>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="d-flex align-items-top">
                                                                                    <div>
                                                                                        <span className="badge bg-secondary-transparent me-2">Travel</span>
                                                                                    </div>
                                                                                    <Dropdown>
                                                                                        <Dropdown.Toggle as='a' className="no-caret btn btn-sm btn-icon btn-light btn-wave" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                                                        <Dropdown.Menu>
                                                                                            <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                                                            <Dropdown.Item href="#/action-2">Hide</Dropdown.Item>
                                                                                            <Dropdown.Item href="#/action-3">Edit</Dropdown.Item>
                                                                                        </Dropdown.Menu>
                                                                                    </Dropdown>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <Col xxl={12} xl={12} lg={12} md={12} sm={12}>
                                                                        <div className="rounded border">
                                                                            <div className="p-3 d-flex align-items-top flex-wrap">
                                                                                <div className="me-2">
                                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                                        <img src={ALLImages('face9')} alt="" />
                                                                                    </span>
                                                                                </div>
                                                                                <div className="flex-fill">
                                                                                    <p className="mb-1 fw-medium lh-1">You</p>
                                                                                    <p className="fs-11 mb-2 text-muted">22, Dec - 11:22PM</p>
                                                                                    <p className="fs-12 text-muted mb-1">Shared pictures with 3 of your friends <span>Maya,Jacob,Amanda</span>.</p>
                                                                                    <div className="d-flex lh-1 justify-content-between mb-3">
                                                                                        <div>
                                                                                            <Link to="#">
                                                                                                <span className="avatar avatar-md me-1">
                                                                                                    <img src={ALLImages('media40')} alt="" />
                                                                                                </span>
                                                                                            </Link>
                                                                                            <Link to="#">
                                                                                                <span className="avatar avatar-md me-1">
                                                                                                    <img src={ALLImages('media45')} alt="" />
                                                                                                </span>
                                                                                            </Link>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="d-flex align-items-center justify-content-between mb-md-0 mb-2">
                                                                                        <div>
                                                                                            <div className="btn-list">
                                                                                                <button className="btn btn-primary-light btn-sm btn-wave">
                                                                                                    Comment
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-success-light btn-wave">
                                                                                                    <i className="ri-thumb-up-line"></i>
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-danger-light btn-wave">
                                                                                                    <i className="ri-share-line"></i>
                                                                                                </button>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div>
                                                                                    <div className="d-flex align-items-top">
                                                                                        <div>
                                                                                            <span className="badge bg-success-transparent me-2">Nature</span>
                                                                                        </div>
                                                                                        <Dropdown>
                                                                                            <Dropdown.Toggle as='a' className="no-caret btn btn-sm btn-icon btn-light btn-wave" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                                                            <Dropdown.Menu>
                                                                                                <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                                                                <Dropdown.Item href="#/action-2">Hide</Dropdown.Item>
                                                                                                <Dropdown.Item href="#/action-3">Edit</Dropdown.Item>
                                                                                            </Dropdown.Menu>
                                                                                        </Dropdown>
                                                                                    </div>
                                                                                    <div className="avatar-list-stacked d-block mt-4 text-end">
                                                                                        <span className="avatar avatar-xs avatar-rounded">
                                                                                            <img src={ALLImages('face1')} alt="img" />
                                                                                        </span>
                                                                                        <span className="avatar avatar-xs avatar-rounded">
                                                                                            <img src={ALLImages('face5')} alt="img" />
                                                                                        </span>
                                                                                        <span className="avatar avatar-xs avatar-rounded">
                                                                                            <img src={ALLImages('face16')} alt="img" />
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <Col xxl={12} xl={12} lg={12} md={12} sm={12}>
                                                                        <div className="rounded border">
                                                                            <div className="p-3 d-flex align-items-top flex-wrap">
                                                                                <div className="me-2">
                                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                                        <img src={ALLImages('face9')} alt="" />
                                                                                    </span>
                                                                                </div>
                                                                                <div className="flex-fill">
                                                                                    <p className="mb-1 fw-medium lh-1">You</p>
                                                                                    <p className="fs-11 mb-2 text-muted">18, Dec - 12:28PM</p>
                                                                                    <p className="fs-12 text-muted mb-1">Followed this author for top class themes with best code you can get in the market.</p>
                                                                                    <p className="mb-3 profile-post-link">
                                                                                        <Link to="https://themeforest.net/user/spruko/portfolio" target="_blank" className="fs-12 text-primary">
                                                                                            <u>https://themeforest.net/user/spruko/portfolio</u>
                                                                                        </Link>
                                                                                    </p>
                                                                                    <div className="d-flex align-items-center justify-content-between mb-md-0 mb-2">
                                                                                        <div>
                                                                                            <div className="btn-list">
                                                                                                <button className="btn btn-primary-light btn-sm btn-wave">
                                                                                                    Comment
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-success-light btn-wave">
                                                                                                    <i className="ri-thumb-up-line"></i>
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-danger-light btn-wave">
                                                                                                    <i className="ri-share-line"></i>
                                                                                                </button>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="d-flex align-items-top">
                                                                                    <div>
                                                                                        <span className="badge bg-secondary-transparent me-2">Travel</span>
                                                                                    </div>
                                                                                    <Dropdown>
                                                                                        <Dropdown.Toggle as='a' className="no-caret btn btn-sm btn-icon btn-light btn-wave" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                                                        <Dropdown.Menu>
                                                                                            <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                                                            <Dropdown.Item href="#/action-2">Hide</Dropdown.Item>
                                                                                            <Dropdown.Item href="#/action-3">Edit</Dropdown.Item>
                                                                                        </Dropdown.Menu>
                                                                                    </Dropdown>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                    <Col xxl={12} xl={12} lg={12} md={12} sm={12}>
                                                                        <div className="rounded border">
                                                                            <div className="p-3 d-flex align-items-top flex-wrap">
                                                                                <div className="me-2">
                                                                                    <span className="avatar avatar-sm avatar-rounded">
                                                                                        <img src={ALLImages('face9')} alt="" />
                                                                                    </span>
                                                                                </div>
                                                                                <div className="flex-fill">
                                                                                    <p className="mb-1 fw-medium lh-1">You</p>
                                                                                    <p className="fs-11 mb-2 text-muted">02, Dec - 06:32AM</p>
                                                                                    <p className="fs-12 text-muted mb-0">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                                                                                    <p className="fs-12 text-muted mb-3">There are many variations of passages &#128079;&#128525;</p>
                                                                                    <div className="d-flex align-items-center justify-content-between mb-md-0 mb-2">
                                                                                        <div>
                                                                                            <div className="btn-list">
                                                                                                <button className="btn btn-primary-light btn-sm btn-wave">
                                                                                                    Comment
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-success-light btn-wave">
                                                                                                    <i className="ri-thumb-up-line"></i>
                                                                                                </button>
                                                                                                <button className="btn btn-icon btn-sm btn-danger-light btn-wave">
                                                                                                    <i className="ri-share-line"></i>
                                                                                                </button>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="d-flex align-items-top">
                                                                                    <div>
                                                                                        <span className="badge bg-primary-transparent me-2">Fashion</span>
                                                                                    </div>
                                                                                    <Dropdown>
                                                                                        <Dropdown.Toggle as='a' className="no-caret btn btn-sm btn-icon btn-light btn-wave" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                                                                        <Dropdown.Menu>
                                                                                            <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                                                            <Dropdown.Item href="#/action-2">Hide</Dropdown.Item>
                                                                                            <Dropdown.Item href="#/action-3">Edit</Dropdown.Item>
                                                                                        </Dropdown.Menu>
                                                                                    </Dropdown>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </Col>
                                                                </Row>
                                                            </ListGroup.Item>
                                                        </SimpleBar>
                                                        <ListGroup.Item as='li'>
                                                            <div className="text-center">
                                                                <button className="btn btn-primary-light btn-wave">Show All</button>
                                                            </div>
                                                        </ListGroup.Item>
                                                    </ListGroup>
                                                </Tab.Pane>
                                                <Tab.Pane eventKey="third" className="p-0 border-0">
                                                    <Row>
                                                        <Col xxl={4} xl={4} lg={6} md={6} sm={12}>
                                                            <Card className="custom-card shadow-none border">
                                                                <Card.Body className="p-4">
                                                                    <div className="text-center">
                                                                        <span className="avatar avatar-xl avatar-rounded">
                                                                            <img src={ALLImages('face2')} alt="" />
                                                                        </span>
                                                                        <div className="mt-2">
                                                                            <p className="mb-0 fw-medium">Samantha May</p>
                                                                            <p className="fs-12 op-7 mb-1 text-muted">samanthamay2912@gmail.com</p>
                                                                            <span className="badge bg-info-transparent rounded-pill">Team Member</span>
                                                                        </div>
                                                                    </div>
                                                                </Card.Body>
                                                                <div className="card-footer text-center">
                                                                    <div className="btn-list">
                                                                        <button className="btn btn-sm btn-light btn-wave">Block</button>
                                                                        <button className="btn btn-sm btn-primary btn-wave">Unfollow</button>
                                                                    </div>
                                                                </div>
                                                            </Card>
                                                        </Col>
                                                        <Col xxl={4} xl={4} lg={6} md={6} sm={12}>
                                                            <Card className="custom-card shadow-none border">
                                                                <Card.Body className="p-4">
                                                                    <div className="text-center">
                                                                        <span className="avatar avatar-xl avatar-rounded">
                                                                            <img src={ALLImages('face15')} alt="" />
                                                                        </span>
                                                                        <div className="mt-2">
                                                                            <p className="mb-0 fw-medium">Andrew Garfield</p>
                                                                            <p className="fs-12 op-7 mb-1 text-muted">andrewgarfield98@gmail.com</p>
                                                                            <span className="badge bg-success-transparent rounded-pill">Team Lead</span>
                                                                        </div>
                                                                    </div>
                                                                </Card.Body>
                                                                <div className="card-footer text-center">
                                                                    <div className="btn-list">
                                                                        <button className="btn btn-sm btn-light btn-wave">Block</button>
                                                                        <button className="btn btn-sm btn-primary btn-wave">Unfollow</button>
                                                                    </div>
                                                                </div>
                                                            </Card>
                                                        </Col>
                                                        <Col xxl={4} xl={4} lg={6} md={6} sm={12}>
                                                            <Card className="custom-card shadow-none border">
                                                                <Card.Body className="p-4">
                                                                    <div className="text-center">
                                                                        <span className="avatar avatar-xl avatar-rounded">
                                                                            <img src={ALLImages('face5')} alt="" />
                                                                        </span>
                                                                        <div className="mt-2">
                                                                            <p className="mb-0 fw-medium">Jessica Cashew</p>
                                                                            <p className="fs-12 op-7 mb-1 text-muted">jessicacashew143@gmail.com</p>
                                                                            <span className="badge bg-info-transparent rounded-pill">Team Member</span>
                                                                        </div>
                                                                    </div>
                                                                </Card.Body>
                                                                <div className="card-footer text-center">
                                                                    <div className="btn-list">
                                                                        <button className="btn btn-sm btn-light btn-wave">Block</button>
                                                                        <button className="btn btn-sm btn-primary btn-wave">Unfollow</button>
                                                                    </div>
                                                                </div>
                                                            </Card>
                                                        </Col>
                                                        <Col xxl={4} xl={4} lg={6} md={6} sm={12}>
                                                            <Card className="custom-card shadow-none border">
                                                                <Card.Body className="p-4">
                                                                    <div className="text-center">
                                                                        <span className="avatar avatar-xl avatar-rounded">
                                                                            <img src={ALLImages('face11')} alt="" />
                                                                        </span>
                                                                        <div className="mt-2">
                                                                            <p className="mb-0 fw-medium">Simon Cowan</p>
                                                                            <p className="fs-12 op-7 mb-1 text-muted">jessicacashew143@gmail.com</p>
                                                                            <span className="badge bg-warning-transparent rounded-pill">Team Manager</span>
                                                                        </div>
                                                                    </div>
                                                                </Card.Body>
                                                                <div className="card-footer text-center">
                                                                    <div className="btn-list">
                                                                        <button className="btn btn-sm btn-light btn-wave">Block</button>
                                                                        <button className="btn btn-sm btn-primary btn-wave">Unfollow</button>
                                                                    </div>
                                                                </div>
                                                            </Card>
                                                        </Col>
                                                        <Col xxl={4} xl={4} lg={6} md={6} sm={12}>
                                                            <Card className="custom-card shadow-none border">
                                                                <Card.Body className="p-4">
                                                                    <div className="text-center">
                                                                        <span className="avatar avatar-xl avatar-rounded">
                                                                            <img src={ALLImages('face7')} alt="" />
                                                                        </span>
                                                                        <div className="mt-2">
                                                                            <p className="mb-0 fw-medium">Amanda nunes</p>
                                                                            <p className="fs-12 op-7 mb-1 text-muted">amandanunes45@gmail.com</p>
                                                                            <span className="badge bg-info-transparent rounded-pill">Team Member</span>
                                                                        </div>
                                                                    </div>
                                                                </Card.Body>
                                                                <div className="card-footer text-center">
                                                                    <div className="btn-list">
                                                                        <button className="btn btn-sm btn-light btn-wave">Block</button>
                                                                        <button className="btn btn-sm btn-primary btn-wave">Unfollow</button>
                                                                    </div>
                                                                </div>
                                                            </Card>
                                                        </Col>
                                                        <Col xxl={4} xl={4} lg={6} md={6} sm={12}>
                                                            <Card className="custom-card shadow-none border">
                                                                <Card.Body className="p-4">
                                                                    <div className="text-center">
                                                                        <span className="avatar avatar-xl avatar-rounded">
                                                                            <img src={ALLImages('face12')} alt="" />
                                                                        </span>
                                                                        <div className="mt-2">
                                                                            <p className="mb-0 fw-medium">Mahira Hose</p>
                                                                            <p className="fs-12 op-7 mb-1 text-muted">mahirahose9456@gmail.com</p>
                                                                            <span className="badge bg-info-transparent rounded-pill">Team Member</span>
                                                                        </div>
                                                                    </div>
                                                                </Card.Body>
                                                                <div className="card-footer text-center">
                                                                    <div className="btn-list">
                                                                        <button className="btn btn-sm btn-light btn-wave">Block</button>
                                                                        <button className="btn btn-sm btn-primary btn-wave">Unfollow</button>
                                                                    </div>
                                                                </div>
                                                            </Card>
                                                        </Col>
                                                        <Col xl={12}>
                                                            <div className="text-center mt-4">
                                                                <button className="btn btn-primary-light btn-wave">Show All</button>
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                </Tab.Pane>
                                                <Tab.Pane eventKey="fourth" className="p-0 border-0">
                                                    <Row>
                                                        {imageNames.map((imageName, index) => (
                                                            <Col key={index} xxl={3} xl={3} lg={3} md={6} sm={12}>
                                                                <Link to="#" className="glightbox card" onClick={() => setOpen(true)}>
                                                                    <img src={ALLImages(imageName)} alt={`image-${index}`} />
                                                                </Link>
                                                            </Col>
                                                        ))}
                                                        <Col xl={12}>
                                                            <div className="text-center mt-4">
                                                                <button className="btn btn-primary-light btn-wave">Show All</button>
                                                            </div>
                                                        </Col>
                                                        <Lightbox
                                                            open={open}
                                                            close={() => setOpen(false)}
                                                            plugins={[Fullscreen, Slideshow, Thumbnails, Zoom]}
                                                            zoom={{ maxZoomPixelRatio: 10, scrollToZoom: true }}
                                                            slides={imageNames.map(imageName => ({ src: ALLImages(imageName) }))}
                                                        />

                                                    </Row>
                                                </Tab.Pane>
                                            </Tab.Content>
                                        </div>
                                    </Tab.Container>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Profile;