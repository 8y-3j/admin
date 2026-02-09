import { Fragment, useState, ChangeEvent, useRef } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, InputGroup, Nav, Row, Tab, Form, ButtonGroup, ToggleButton, ListGroup, Dropdown } from 'react-bootstrap';
import face9 from '../../../../assets/images/faces/9.jpg';
import { Link } from 'react-router-dom';
import { Attenpts, Country, Freeze, Language, Rowpage } from '../../../common/arreydata/Select2data';
import Select from 'react-select'



const Mailsetting = () => {

    //Profile upload picture

    const [selectedImage, setSelectedImage] = useState(face9); // Set the default image URL here
    const fileInputRef = useRef(null);
  
    const handleImageChange = (e) => {
      const selectedFile = e.target.files && e.target.files[0];
  
      if (selectedFile) {
        // You can handle the file here, for example, upload it to a server.
  
        // Read the selected image and set it in state
        const reader = new FileReader();
        reader.onload = (event) => {
          setSelectedImage(event.target?.result);
        };
        reader.readAsDataURL(selectedFile);
      }
    };
    
    //Authentication button_group functionality

    const [radioValue, setRadioValue] = useState('1');

    const radios = [
        { title: 'Pin', icon: <i className="ri-lock-unlock-line me-1 align-middle d-inline-block"></i>, value: '1' },
        { title: 'Password', icon: <i className="ri-lock-password-line me-1 align-middle d-inline-block"></i>, value: '2' },
        { title: 'Finger Print', icon: <i className="ri-fingerprint-line me-1 align-middle d-inline-block"></i>, value: '3' },
    ];

    const openFileInput = () => {
        if (fileInputRef.current) {
          fileInputRef.current.click();
        }
      };

    return (
        <Fragment>
            <Pageheader homepage='Mail Settings' activepage='Email' page='Mail Settings' />

            <Row className="mb-5">
                <Col xl={12}>
                    <Card className="custom-card">
                        <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                            <Card.Header className="d-sm-flex d-block">
                                <Nav as='ul' variant="pills" className="nav-tabs-header mb-0 d-sm-flex d-block">
                                    <Nav.Item as='li' className="m-1"><Nav.Link eventKey="first">Personal Information</Nav.Link></Nav.Item>
                                    <Nav.Item as='li' className="m-1"><Nav.Link eventKey="second">Account Settings</Nav.Link></Nav.Item>
                                    <Nav.Item as='li' className="m-1"><Nav.Link eventKey="third">Email</Nav.Link></Nav.Item>
                                    <Nav.Item as='li' className="m-1"><Nav.Link eventKey="fourth">Labels</Nav.Link></Nav.Item>
                                    <Nav.Item as='li' className="m-1"><Nav.Link eventKey="fifth">Notifications</Nav.Link></Nav.Item>
                                    <Nav.Item as='li' className="m-1"><Nav.Link eventKey="sixth">Security</Nav.Link></Nav.Item>
                                </Nav>
                            </Card.Header>
                            <Card.Body>
                                <Tab.Content>
                                    <Tab.Pane eventKey="first">
                                        <div className="p-sm-3 p-0">
                                            <h6 className="fw-medium mb-3">Photo : </h6>
                                            <div className="mb-4 d-sm-flex align-items-center">
                                                <div className="mb-0 me-5">
                                                <span className="avatar avatar-xxl avatar-rounded">
                                                        <img src={selectedImage || ''} alt="" id="profile-img"/>
                                                        <span  className="badge rounded-pill bg-primary avatar-badge" onClick={openFileInput}>
                                                            <input type="file" name="photo"  ref={fileInputRef}
                                                                onChange={handleImageChange}
                                                                style={{ display: 'none' }}
                                                            className="position-absolute w-100 h-100 op-0" id="profile-change"/>
                                                            <i className="fe fe-camera"></i>
                                                        </span>
                                                    </span>
                                                    {/* <span className="avatar avatar-xxl avatar-rounded">
                                                        <img src={image || ALLImages('face9')} alt="profile_pic" />
                                                        <Link to="#" className="badge rounded-pill bg-primary avatar-badge">
                                                            <Form.Control name="photo" className="position-absolute w-100 h-100 op-0" /><i className="fe fe-camera lh-base"></i>
                                                        </Link>
                                                        <Modal show={showModal} onHide={() => setShowModal(false)} size="sm" centered>
                                                            <Modal.Body>
                                                                <InputGroup className="mb-3">
                                                                    <Form.Control type="file" id="file-input" name="photo" onChange={handleImageChange} />
                                                                    <Button variant='default' id="basic-addon1" onClick={handleUpload}>Upload</Button>
                                                                </InputGroup>
                                                            </Modal.Body>
                                                        </Modal>
                                                    </span> */}
                                                </div>
                                                <ButtonGroup>
                                                    <Button variant='primary'>Change</Button>
                                                    <Button variant='light'>Remove</Button>
                                                </ButtonGroup>
                                            </div>
                                            <h6 className="fw-medium mb-3">
                                                Profile :
                                            </h6>
                                            <Row className="gy-4 mb-4">
                                                <Col xl={6}>
                                                    <Form.Label htmlFor="first-name">First Name</Form.Label>
                                                    <Form.Control type="text" id="first-name" placeholder="Firt Name" />
                                                </Col>
                                                <Col xl={6}>
                                                    <Form.Label htmlFor="last-name">Last Name</Form.Label>
                                                    <Form.Control type="text" id="last-name" placeholder="Last Name" />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Label>User Name</Form.Label>
                                                    <InputGroup className="mb-3">
                                                        <InputGroup.Text id="basic-addon3">user2413@gmail.com</InputGroup.Text>
                                                        <Form.Control id="basic-url" aria-describedby="basic-addon3" />
                                                    </InputGroup>
                                                </Col>
                                            </Row>
                                            <h6 className="fw-medium mb-3">
                                                Personal information :
                                            </h6>
                                            <Row className="gy-4 mb-4">
                                                <Col xl={6}>
                                                    <Form.Label htmlFor="email-address">Email Address :</Form.Label>
                                                    <Form.Control type="text" id="email-address" placeholder="xyz@gmail.com" />
                                                </Col>
                                                <Col xl={6}>
                                                    <Form.Label htmlFor="Contact-Details">Contact Details :</Form.Label>
                                                    <Form.Control type="text" id="Contact-Details" placeholder="contact details" />
                                                </Col>
                                                <Col xl={6}>
                                                    <Form.Label htmlFor="language">Language :</Form.Label>
                                                    <Select isMulti isClearable={false} options={Language} classNamePrefix="Select2" defaultValue={[Language[1]]} />
                                                </Col>
                                                <Col xl={6}>
                                                    <Form.Label>Country :</Form.Label>
                                                    <Select options={Country} classNamePrefix="Select2" defaultValue={[Country[1]]} />
                                                </Col>
                                                <Col xl={12}>
                                                    <Form.Label htmlFor="bio">Bio :</Form.Label>
                                                    <Form.Control as='textarea' id="bio" rows={5} defaultValue='Lorem ipsum dolor sit amet consectetur adipisicing elit. At sit impedit, officiis non minima saepe voluptates a magnam enim sequi porro veniam ea suscipit dolorum vel mollitia voluptate iste nemo!' />
                                                </Col>
                                            </Row>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="second" className='account-settings'>
                                        <Row className="gap-3 justify-content-between">
                                            <Col xl={7}>
                                                <Card className="custom-card shadow-none mb-0 border">
                                                    <Card.Body>
                                                        <div className="d-sm-flex d-block align-items-top mb-4 justify-content-between">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">Two Step Verification</p>
                                                                <p className="fs-12 text-muted mb-0">Two step verificatoin is very secured and restricts in happening faulty practices.</p>
                                                            </div>
                                                            <div className="custom-toggle-switch ms-sm-2 ms-0">
                                                                <input id="two-step" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                <label htmlFor="two-step" className="label-primary mb-1"></label>
                                                            </div>
                                                        </div>
                                                        <div className="d-sm-flex d-block align-items-top mb-4 justify-content-between">
                                                            <div className="mb-sm-0 mb-2">
                                                                <p className="fs-14 mb-2 fw-medium">Authentication</p>
                                                                <ButtonGroup>
                                                                    {radios.map((idx, index) => (
                                                                        <ToggleButton className="d-sm-flex align-items-center" key={Math.random()} id={`radio-${idx.value}`} type="radio" variant={index % 1 ? 'outline-primary' : 'outline-primary'} name="radio" value={idx.value} checked={radioValue === idx.value} onChange={(e) => setRadioValue(e.currentTarget.value)}>
                                                                            {idx.icon}{idx.title} </ToggleButton>
                                                                    ))}
                                                                </ButtonGroup>
                                                            </div>
                                                            <div className="custom-toggle-switch ms-sm-2 ms-0">
                                                                <input id="authentication" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                <label htmlFor="authentication" className="label-primary mb-1"></label>
                                                            </div>
                                                        </div>
                                                        <div className="d-sm-flex d-block align-items-top mb-4 justify-content-between">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">Recovery Mail</p>
                                                                <p className="fs-12 text-muted mb-0">Incase of forgetting password mails are sent to  heifo@gmail.com</p>
                                                            </div>
                                                            <div className="custom-toggle-switch ms-sm-2 ms-0">
                                                                <input id="recovery-mail" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                <label htmlFor="recovery-mail" className="label-primary mb-1"></label>
                                                            </div>
                                                        </div>
                                                        <div className="d-sm-flex d-block align-items-top mb-4 justify-content-between">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">SMS Recovery</p>
                                                                <p className="fs-12 text-muted mb-0">SMS are sent to 9102312xx in case of recovery</p>
                                                            </div>
                                                            <div className="custom-toggle-switch ms-sm-2 ms-0">
                                                                <input id="sms-recovery" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                <label htmlFor="sms-recovery" className="label-primary mb-1"></label>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex align-items-top justify-content-between">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">Reset Password</p>
                                                                <p className="fs-12 text-muted">Password should be min of <b className="text-success">8 digits<sup>*</sup></b>,atleast <b className="text-success">One Capital letter<sup>*</sup></b> and <b className="text-success">One Special Character<sup>*</sup></b> included.</p>
                                                                <div className="mb-2">
                                                                    <Form.Label htmlFor="current-password">Current Password</Form.Label>
                                                                    <Form.Control type="text" id="current-password" placeholder="Current Password" />
                                                                </div>
                                                                <div className="mb-2">
                                                                    <Form.Label htmlFor="new-password">New Password</Form.Label>
                                                                    <Form.Control type="text" id="new-password" placeholder="New Password" />
                                                                </div>
                                                                <div className="mb-0">
                                                                    <Form.Label htmlFor="confirm-password">Confirm Password</Form.Label>
                                                                    <Form.Control type="text" id="confirm-password" placeholder="Confirm PAssword" />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={4}>
                                                <Card className="custom-card shadow-none mb-0 border">
                                                    <Card.Header className="justify-content-between d-sm-flex d-block">
                                                        <div className="card-title">Registered Devices</div>
                                                        <div className="mt-sm-0 mt-2">
                                                            <Button variant='primary' size='sm'>Signout from all devices</Button>
                                                        </div>
                                                    </Card.Header>
                                                    <Card.Body>
                                                        <ListGroup>
                                                            <ListGroup.Item>
                                                                <div className="d-sm-flex d-block align-items-top">
                                                                    <div className="lh-1 mb-sm-0 mb-2"><i className="bi bi-phone me-2 fs-16 align-middle text-muted"></i></div>
                                                                    <div className="lh-1 flex-fill">
                                                                        <p className="mb-1">
                                                                            <span className="fw-medium">Mobile-LG-1023</span>
                                                                        </p>
                                                                        <p className="mb-0">
                                                                            <span className="text-muted fs-11">Manchester, UK-Nov 30, 04:45PM</span>
                                                                        </p>
                                                                    </div>
                                                                    <Dropdown className='mt-sm-0 mt-2'>
                                                                        <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                                        <Dropdown.Menu>
                                                                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                                            <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                                                                        </Dropdown.Menu>
                                                                    </Dropdown>
                                                                </div>
                                                            </ListGroup.Item>
                                                            <ListGroup.Item>
                                                                <div className="d-sm-flex d-block align-items-top">
                                                                    <div className="lh-1 mb-sm-0 mb-2"><i className="bi bi-laptop me-2 fs-16 align-middle text-muted"></i></div>
                                                                    <div className="lh-1 flex-fill">
                                                                        <p className="mb-1">
                                                                            <span className="fw-medium">Lenovo-1291203</span>
                                                                        </p>
                                                                        <p className="mb-0">
                                                                            <span className="text-muted fs-11">England, UK-Aug 12, 12:25PM</span>
                                                                        </p>
                                                                    </div>
                                                                    <Dropdown className='mt-sm-0 mt-2'>
                                                                        <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                                        <Dropdown.Menu>
                                                                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                                            <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                                                                        </Dropdown.Menu>
                                                                    </Dropdown>
                                                                </div>
                                                            </ListGroup.Item>
                                                            <ListGroup.Item>
                                                                <div className="d-sm-flex d-block align-items-top">
                                                                    <div className="lh-1 mb-sm-0 mb-2"><i className="bi bi-laptop me-2 fs-16 align-middle text-muted"></i></div>
                                                                    <div className="lh-1 flex-fill">
                                                                        <p className="mb-1">
                                                                            <span className="fw-medium">Macbook-Suzika</span>
                                                                        </p>
                                                                        <p className="mb-0">
                                                                            <span className="text-muted fs-11">Brightoon, UK-Jul 18, 8:34AM</span>
                                                                        </p>
                                                                    </div>
                                                                    <Dropdown className='mt-sm-0 mt-2'>
                                                                        <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                                        <Dropdown.Menu>
                                                                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                                            <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                                                                        </Dropdown.Menu>
                                                                    </Dropdown>
                                                                </div>
                                                            </ListGroup.Item>
                                                            <ListGroup.Item>
                                                                <div className="d-sm-flex d-block align-items-top">
                                                                    <div className="lh-1 mb-sm-0 mb-2"><i className="bi bi-pc-display-horizontal me-2 fs-16 align-middle text-muted"></i></div>
                                                                    <div className="lh-1 flex-fill">
                                                                        <p className="mb-1">
                                                                            <span className="fw-medium">Apple-Desktop</span>
                                                                        </p>
                                                                        <p className="mb-0">
                                                                            <span className="text-muted fs-11">Darlington, UK-Jan 14, 11:14AM</span>
                                                                        </p>
                                                                    </div>
                                                                    <Dropdown className='mt-sm-0 mt-2'>
                                                                        <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                                        <Dropdown.Menu>
                                                                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                                            <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                                                                        </Dropdown.Menu>
                                                                    </Dropdown>
                                                                </div>
                                                            </ListGroup.Item>
                                                        </ListGroup>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        </Row>
                                    </Tab.Pane>
                                    <Tab.Pane className='p-0' eventKey="third">
                                        <ListGroup variant='flush' className="rounded">
                                            <ListGroup.Item>
                                                <Row className="gy-2 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3} lg={3} md={3} sm={12}>
                                                        <span className="fs-14 fw-medium mb-0">Menu View :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                                                            <label className="form-check-label" htmlFor="flexRadioDefault1">
                                                                Default View
                                                            </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" defaultChecked />
                                                            <label className="form-check-label" htmlFor="flexRadioDefault2">
                                                                Advanced View
                                                            </label>
                                                        </div>
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="custom-toggle-switch float-sm-end">
                                                            <input id="menu-view" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                            <label htmlFor="menu-view" className="label-danger mb-1"></label>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gy-3 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3}>
                                                        <span className="fs-14 fw-medium mb-0">Language :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <label htmlFor="mail-language" className="form-label">Languages :</label>
                                                        <Select isMulti isClearable={false} options={Language} classNamePrefix="Select2" defaultValue={[Language[1]]} />
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="custom-toggle-switch float-sm-end">
                                                            <input id="mail-languages" name="toggleswitchsize" type="checkbox" />
                                                            <label htmlFor="mail-languages" className="label-danger mb-1"></label>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gy-2 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3}>
                                                        <span className="fs-14 fw-medium mb-0">Images :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="images-open" id="images-open1" />
                                                            <label className="form-check-label" htmlFor="images-open1">
                                                                Always Open Images
                                                            </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="images-open" id="images-hide2" defaultChecked />
                                                            <label className="form-check-label" htmlFor="images-hide2">
                                                                Ask For Permission
                                                            </label>
                                                        </div>
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="custom-toggle-switch float-sm-end">
                                                            <input id="mails-images" name="toggleswitchsize" type="checkbox" />
                                                            <label htmlFor="mails-images" className="label-danger mb-1"></label>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gy-2 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3}>
                                                        <span className="fs-14 fw-medium mb-0">Keyboard Shortcuts :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="keyboard-enable" id="keyboard-enable1" />
                                                            <label className="form-check-label" htmlFor="keyboard-enable1">
                                                                Keyboard Shortcuts Enable
                                                            </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="keyboard-enable" id="keyboard-disable2" defaultChecked />
                                                            <label className="form-check-label" htmlFor="keyboard-disable2">
                                                                Keyboard Shortcuts Disable
                                                            </label>
                                                        </div>
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="custom-toggle-switch float-sm-end">
                                                            <input id="keyboard-shortcuts" name="toggleswitchsize" type="checkbox" />
                                                            <label htmlFor="keyboard-shortcuts" className="label-danger mb-1"></label>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gy-2 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3}>
                                                        <span className="fs-14 fw-medium mb-0">Notifications :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="desktop-notifications" defaultChecked />
                                                            <label className="form-check-label" htmlFor="desktop-notifications">
                                                                Desktop Notifications
                                                            </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="mobile-notifications" />
                                                            <label className="form-check-label" htmlFor="mobile-notifications">
                                                                Mobile Notifications
                                                            </label>
                                                        </div>
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="float-sm-end">
                                                            <Link to="#" className="btn btn-success-ghost btn-sm">Learn-more</Link>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gy-3 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3}>
                                                        <span className="fs-14 fw-medium mb-0">Maximum Mails Per Page :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <Select options={Rowpage} classNamePrefix="Select2" defaultValue={[Rowpage[0]]} />
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="custom-toggle-switch float-sm-end">
                                                            <input id="mails-per-page" name="toggleswitchsize" type="checkbox" />
                                                            <label htmlFor="mails-per-page" className="label-danger mb-1"></label>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gy-2 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3}>
                                                        <span className="fs-14 fw-medium mb-0">Mail Composer :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="mail-composer" id="mail-composeron1" />
                                                            <label className="form-check-label" htmlFor="mail-composeron1">
                                                                Mail Composer On
                                                            </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="mail-composer" id="mail-composeroff2" defaultChecked />
                                                            <label className="form-check-label" htmlFor="mail-composeroff2">
                                                                Mail Composer Off
                                                            </label>
                                                        </div>
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="custom-toggle-switch float-sm-end">
                                                            <input id="mail-composer" name="toggleswitchsize" type="checkbox" />
                                                            <label htmlFor="mail-composer" className="label-danger mb-1"></label>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gy-2 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3}>
                                                        <span className="fs-14 fw-medium mb-0">Auto Correct :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="auto-correct" id="auto-correcton1" />
                                                            <label className="form-check-label" htmlFor="auto-correcton1">
                                                                Auto Correct On
                                                            </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="radio" name="auto-correct" id="auto-correctoff2" defaultChecked />
                                                            <label className="form-check-label" htmlFor="auto-correctoff2"> Auto Correct Off</label>
                                                        </div>
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="custom-toggle-switch float-sm-end">
                                                            <input id="auto-correct" name="toggleswitchsize" type="checkbox" />
                                                            <label htmlFor="auto-correct" className="label-danger mb-1"></label>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gy-2 d-sm-flex align-items-center justify-content-between">
                                                    <Col xl={3}>
                                                        <span className="fs-14 fw-medium mb-0">Mail Send Action :</span>
                                                    </Col>
                                                    <Col xl={4}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="on-keyboard" defaultChecked />
                                                            <label className="form-check-label" htmlFor="on-keyboard">
                                                                On Keyboard Action
                                                            </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="on-buttonclick" />
                                                            <label className="form-check-label" htmlFor="on-buttonclick">
                                                                On Button Click
                                                            </label>
                                                        </div>
                                                    </Col>
                                                    <Col xl={5}>
                                                        <div className="float-sm-end">
                                                            <Link to="#" className="btn btn-success-ghost btn-sm">Learn-more</Link>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                        </ListGroup>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="fourth">
                                        <p className="fs-14 fw-medium mb-3">Mail Labels :</p>
                                        <Row className="gy-2">
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">All Mails</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-allmails" id="all-mails-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="all-mails-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-allmails" id="all-mails-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="all-mails-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Inbox</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-inbox" id="inbox-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="inbox-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-inbox" id="inbox-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="inbox-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Sent</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-sent" id="sent-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="sent-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-sent" id="sent-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="sent-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Drafts</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-drafts" id="drafts-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="drafts-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-drafts" id="drafts-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="drafts-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Spam</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-spam" id="spam-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="spam-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-spam" id="spam-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="spam-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Important</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-important" id="important-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="important-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-important" id="important-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="important-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Trash</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-trash" id="trash-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="trash-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-trash" id="trash-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="trash-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Archive</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-archive" id="archive-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="archive-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-archive" id="archive-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="archive-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Starred</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-starred" id="starred-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="starred-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-starred" id="starred-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="starred-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        </Row>
                                        <p className="fs-14 fw-medium mb-3">Settings :</p>
                                        <Row className="gy-2">
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Settings</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-settings" id="settings-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="settings-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-settings" id="settings-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="settings-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        </Row>
                                        <p className="fs-14 fw-medium mb-3">Custom Labels :</p>
                                        <Row className="gy-2">
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Mail</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-custom-mail" id="custom-mail-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="custom-mail-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-custom-mail" id="custom-mail-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="custom-mail-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Home</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-home" id="home-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="home-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-home" id="home-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="home-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Work</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-work" id="work-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="work-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-work" id="work-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="work-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                            <Col xl={3}>
                                                <Card className="custom-card shadow-none border">
                                                    <Card.Body className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                        <div className="">
                                                            <span className="fw-medium">Friends</span>
                                                        </div>
                                                        <div>
                                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                                <input type="radio" className="btn-check" name="label-friends" id="friends-enable" defaultChecked />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="friends-enable">Enable</label>
                                                                <input type="radio" className="btn-check" name="label-friends" id="friends-disable" />
                                                                <label className="btn btn-sm btn-outline-primary" htmlFor="friends-disable">Disable</label>
                                                            </div>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        </Row>
                                    </Tab.Pane>
                                    <Tab.Pane className='p-0' eventKey="fifth">
                                        <ListGroup variant='flush' className="list-unstyled rounded">
                                            <ListGroup.Item>
                                                <Row className="gx-5 gy-3">
                                                    <Col xl={5}>
                                                        <p className="fs-16 mb-1 fw-medium">Email Notifications</p>
                                                        <p className="fs-12 mb-0 text-muted">Email notifications are the notifications you will receeive when you are offline, you can customize them by enabling or disabling them.</p>
                                                    </Col>
                                                    <Col xl={7}>
                                                        <div className="d-flex align-items-top justify-content-between mt-sm-0 mt-3">
                                                            <div className="mail-notification-settings">
                                                                <p className="fs-14 mb-1 fw-medium">Updates & Features</p>
                                                                <p className="fs-12 mb-0 text-muted">Notifications about new updates and their features.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="update-features" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                    <label htmlFor="update-features" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex align-items-top justify-content-between mt-3">
                                                            <div className="mail-notification-settings">
                                                                <p className="fs-14 mb-1 fw-medium">Early Access</p>
                                                                <p className="fs-12 mb-0 text-muted">Users are selected for beta testing of new update,notifications relating or participate in any of paid product promotion.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="early-access" name="toggleswitchsize" type="checkbox" />
                                                                    <label htmlFor="early-access" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex align-items-top justify-content-between mt-3">
                                                            <div className="mail-notification-settings">
                                                                <p className="fs-14 mb-1 fw-medium">Email Shortcuts</p>
                                                                <p className="fs-12 mb-0 text-muted">Shortcut notifications for email.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="email-shortcut" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                    <label htmlFor="email-shortcut" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex align-items-top justify-content-between mt-3">
                                                            <div className="mail-notification-settings">
                                                                <p className="fs-14 mb-1 fw-medium">New Mails</p>
                                                                <p className="fs-12 mb-0 text-muted">Notifications related to new mails received.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="new-mails" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                    <label htmlFor="new-mails" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex align-items-top justify-content-between mt-3">
                                                            <div className="mail-notification-settings">
                                                                <p className="fs-14 mb-1 fw-medium">Mail Chat Messages</p>
                                                                <p className="fs-12 mb-0 text-muted">Any of new messages are received will be updated through notifications.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="mail-chat-messages" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                    <label htmlFor="mail-chat-messages" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gx-5 gy-3">
                                                    <Col xl={5}>
                                                        <p className="fs-16 mb-1 fw-medium">Push Notifications</p>
                                                        <p className="fs-12 mb-0 text-muted">Push notifications are recieved when you are online, you can customize them by enabling or disabling them.</p>
                                                    </Col>
                                                    <Col xl={7}>
                                                        <div className="d-flex align-items-top justify-content-between mt-sm-0 mt-3">
                                                            <div className="mail-notification-settings">
                                                                <p className="fs-14 mb-1 fw-medium">New Mails</p>
                                                                <p className="fs-12 mb-0 text-muted">Notifications related to new mails received.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="push-new-mails" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                    <label htmlFor="push-new-mails" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex align-items-top justify-content-between mt-3">
                                                            <div className="mail-notification-settings">
                                                                <p className="fs-14 mb-1 fw-medium">Mail Chat Messages</p>
                                                                <p className="fs-12 mb-0 text-muted">Any of new messages are received will be updated through notifications.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="push-mail-chat-messages" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                    <label htmlFor="push-mail-chat-messages" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex align-items-top justify-content-between mt-3">
                                                            <div className="mail-notification-settings">
                                                                <p className="fs-14 mb-1 fw-medium">Mail Extensions</p>
                                                                <p className="fs-12 mb-0 text-muted">Notifications related to the extensions received by new emails and thier propertied also been displayed.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="mail-extensions" name="toggleswitchsize" type="checkbox" />
                                                                    <label htmlFor="mail-extensions" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                        </ListGroup>
                                    </Tab.Pane>
                                    <Tab.Pane className='p-0' eventKey="sixth">
                                        <ListGroup variant='flush' className="list-unstyled rounded">
                                            <ListGroup.Item>
                                                <Row className="gx-5 gy-3">
                                                    <Col xl={4}>
                                                        <p className="fs-16 mb-1 fw-medium">Logging In</p>
                                                        <p className="fs-12 mb-0 text-muted">Security settings related to logging into our email account and taking down account if any mischevious action happended.</p>
                                                    </Col>
                                                    <Col xl={8}>
                                                        <div className="d-sm-flex d-block align-items-top justify-content-between mt-sm-0 mt-3">
                                                            <div className="mail-security-settings">
                                                                <p className="fs-14 mb-1 fw-medium">Max Limit for login attempts</p>
                                                                <p className="fs-12 mb-0 text-muted">Account will freeze for 24hrs while attempt to login with wrong credentials for selected number of times</p>
                                                            </div>
                                                            <div>
                                                                <Select options={Attenpts} classNamePrefix="Select2" defaultValue={[Attenpts[1]]} />
                                                            </div>
                                                        </div>
                                                        <div className="d-sm-flex d-block align-items-top justify-content-between mt-3">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">Account Freeze time management</p>
                                                                <p className="fs-12 mb-0 text-muted">You can change the time for the account freeze when attempts for </p>
                                                            </div>
                                                            <div>
                                                                <Select options={Freeze} classNamePrefix="Select2" defaultValue={[Freeze[1]]} />

                                                            </div>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gx-5 gy-3">
                                                    <Col xl={4}>
                                                        <p className="fs-16 mb-1 fw-medium">Password Requirements</p>
                                                        <p className="fs-12 mb-0 text-muted">Security settings related to password strength.</p>
                                                    </Col>
                                                    <Col xl={8}>
                                                        <div className="d-sm-flex d-block align-items-top justify-content-between mt-sm-0 mt-3 gap-3">
                                                            <div className="mail-security-settings">
                                                                <p className="fs-14 mb-1 fw-medium">Minimum number of characters in the password</p>
                                                                <p className="fs-12 mb-0 text-muted">There should be a minimum number of characters for a password to be validated that shouls be set here.</p>
                                                            </div>
                                                            <div>
                                                                <Form.Control type="text" defaultValue="8" />
                                                            </div>
                                                        </div>
                                                        <div className="d-sm-flex d-block align-items-top justify-content-between mt-3">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">Contain A Number</p>
                                                                <p className="fs-12 mb-0 text-muted">Password should contain a number.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="password-number" name="toggleswitchsize" type="checkbox" />
                                                                    <label htmlFor="password-number" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-sm-flex d-block align-items-top justify-content-between mt-3">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">Contain A Special Character</p>
                                                                <p className="fs-12 mb-0 text-muted">Password should contain a special Character.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="password-special-character" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                    <label htmlFor="password-special-character" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-sm-flex d-block align-items-top justify-content-between mt-3">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">Atleast One Capital Letter</p>
                                                                <p className="fs-12 mb-0 text-muted">Password should contain atleast one capital letter.</p>
                                                            </div>
                                                            <div>
                                                                <div className="custom-toggle-switch float-sm-end">
                                                                    <input id="password-capital" name="toggleswitchsize" type="checkbox" defaultChecked />
                                                                    <label htmlFor="password-capital" className="label-success mb-1"></label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-sm-flex d-block align-items-top justify-content-between mt-3">
                                                            <div>
                                                                <p className="fs-14 mb-1 fw-medium">Maximum Password Length</p>
                                                                <p className="fs-12 mb-0 text-muted">Maximum password lenth should be selected here.</p>
                                                            </div>
                                                            <div>
                                                                <Form.Control type="text" defaultValue="16" />
                                                            </div>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <Row className="gx-5 gy-3">
                                                    <Col xl={4}>
                                                        <p className="fs-16 mb-1 fw-medium">Unknown Chats</p>
                                                        <p className="fs-12 mb-0 text-muted">Security settings related to unknown chats.</p>
                                                    </Col>
                                                    <Col xl={8}>
                                                        <div>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="radio" name="unknown-messages" id="unknown-messages-show1" />
                                                                <label className="form-check-label" htmlFor="unknown-messages-show1"> Show </label>
                                                            </div>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="radio" name="unknown-messages" id="unknown-messages-hide2" defaultChecked />
                                                                <label className="form-check-label" htmlFor="unknown-messages-hide2"> Hide </label>
                                                            </div>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                        </ListGroup>
                                    </Tab.Pane>
                                </Tab.Content>
                            </Card.Body>
                        </Tab.Container>
                        <div className="card-footer">
                            <div className="float-end">
                                <button className="btn btn-light m-1"> Restore Defaults </button>
                                <button className="btn btn-primary m-1"> Save Changes </button>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>

        </Fragment>
    );
};

export default Mailsetting;