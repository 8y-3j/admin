import { Fragment, useEffect, useState } from 'react';
import { Button, Col, Dropdown, Form, InputGroup, Modal, Offcanvas, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import TagsInput from 'react-tagsinput'
import SunEditor from 'suneditor-react';
import ALLImages from '../../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';
import SimpleBar from 'simplebar-react';
import { labels, mailTypes, messagesData, onlineUsers, recipients, settings } from '../../../common/arreydata/Commondata';
import { connect } from 'react-redux';
import { ThemeChanger } from '../../../common/redux/Action';


const Mailapp = ({ local_varaiable}) => {

    //modal show function
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //tag/input function

    const [tags, setTags] = useState(['jay@gmail.com']);

    const handleChange = (newTags) => {
        setTags(newTags);
    };

    //offcanvas function

    const [offcancasshow, setShowoffcanvas] = useState(false);

    const offcanvasClose = () => setShowoffcanvas(false);
    const offcanvasShow = () => setShowoffcanvas(true);

    //username show

    const [selectedChatName, setSelectedChatName] = useState('Benjamin');
    const [selectedChatImage, setSelectedChatImage] = useState('face12');

    const UserhandleShow = (name, image) => {
        setSelectedChatName(name);
        setSelectedChatImage(image);
    };

    

    //small screen mail inbox content visibility function

    //Search mail functionality

    const [searchQuery, setSearchQuery] = useState('');

    const filteredMessages = messagesData.filter(message =>
        message.sender.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSearch = (event) => {
        setSearchQuery(event.target.value);
    };

    //Responsive mail

    const [i, setI] = useState(true);

  useEffect(() => {
    const closeButton = document.querySelector(
      ".responsive-mail-action-icons > button"
    ) ;

    const totalMails = document.querySelector(".total-mails");
    const mailNavigation = document.querySelector(".mail-navigation");

    const handleResize = () => {
      const screenWidth = window.innerWidth;

      if (screenWidth > 1399 && totalMails) {
        totalMails.classList.remove("d-none");
      } else if (!i && totalMails) {
        totalMails.classList.add("d-none");
      }

      if (screenWidth > 991) {
        if (mailNavigation) mailNavigation.style.display = "block";
        if (totalMails) totalMails.style.display = "block";
      } else {
        if (mailNavigation) mailNavigation.style.display = "none";
      }
    };

    window.addEventListener("resize", handleResize);

    if (closeButton) {
      closeButton.onclick = () => {
        if (totalMails) totalMails.classList.remove("d-none");
        setI(true);
      };
    }

    document.querySelectorAll(".mail-type").forEach((element) => {
      (element).onclick = () => {
        if (window.innerWidth <= 991 && totalMails && mailNavigation) {
          totalMails.classList.remove("d-none");
          mailNavigation.style.display = "none";
          setI(true);
        }
      };
    });

    const totalMailsClose = document.querySelector(".total-mails-close");
    if (totalMailsClose) {
      totalMailsClose.addEventListener("click", () => {
        if (window.innerWidth < 992 && mailNavigation && totalMails) {
          mailNavigation.style.display = "block";
          totalMails.classList.add("d-none");
          setI(true);
        }
      });
    }

    if (window.innerWidth < 992 && mailNavigation) {
      mailNavigation.style.display = "none";
    }

  
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [i]);
  
    return (
        <Fragment>
            <div className="main-mail-container p-2 gap-2 d-flex">

                <div className={`mail-navigation border`}>
                    <div className="d-grid align-items-top p-3 border-bottom">
                        <Button variant='success-light' className="d-flex align-items-center justify-content-center" onClick={handleShow}><i className="ri-add-circle-line fs-16 align-middle me-1"></i>Compose Mail </Button>
                        <Modal show={show} size='lg' onHide={handleClose} centered>
                            <Modal.Header closeButton>
                                <Modal.Title as='h6'>Compose Mail</Modal.Title>
                            </Modal.Header>
                            <Modal.Body className='px-4'>
                                <Row>
                                    <Col xl={6} className="mb-2">
                                        <Form.Label htmlFor="fromMail">From<sup><i className="ri-star-s-fill text-success fs-8"></i></sup></Form.Label>
                                        <Form.Control type="email" id="fromMail" defaultValue="jsontaylor2345@gmail.com" />
                                    </Col>
                                    <Col xl={6} className="mb-2">
                                        <Form.Label htmlFor="toMail">To<sup><i className="ri-star-s-fill text-success fs-8"></i></sup></Form.Label>
                                        <TagsInput className='form-control form-control-sm' value={tags} onChange={handleChange} />
                                    </Col>
                                    <Col xl={6} className="mb-2">
                                        <Form.Label htmlFor="mailCC" className="text-dark fw-medium">Cc</Form.Label>
                                        <Form.Control type="email" className="form-control" id="mailCC" />
                                    </Col>
                                    <Col xl={6} className="mb-2">
                                        <Form.Label htmlFor="mailBcc" className="text-dark fw-medium">Bcc</Form.Label>
                                        <Form.Control type="email" className="form-control" id="mailBcc" />
                                    </Col>
                                    <Col xl={12} className="mb-2">
                                        <Form.Label htmlFor="Subject">Subject</Form.Label>
                                        <Form.Control type="text" className="form-control" id="Subject" placeholder="Subject" />
                                    </Col>
                                    <Col xl={12}>
                                        <Form.Label className="col-form-label">Content :</Form.Label>
                                        <div className="mail-compose">
                                        <SunEditor/>
                                        </div>
                                    </Col>
                                </Row>
                            </Modal.Body>
                            <Modal.Footer>
                                <Button variant="light" onClick={handleClose}> cancel </Button>
                                <Button variant="primary"> Send </Button>
                            </Modal.Footer>
                        </Modal>
                    </div>
                    <div className="d-flex gap-3 align-items-center p-3 bg-primary-transparent">
                        <div>
                            <span className="avatar avatar-md online avatar-rounded">
                                <img src={ALLImages('face9')} alt="" />
                            </span>
                        </div>
                        <div>
                            <p className="fw-medium mb-0">Stark</p>
                            <p className="fs-13 mb-0">stark1992@gmail.com</p>
                        </div>
                    </div>
                    <SimpleBar className='mail-main-nav'>
                        <ul className="list-unstyled mail-main-nav" id="mail-main-nav">

                            {/* MAILS section */}
                            <li className="px-0 pt-0">
                                <span className="fs-11 text-muted op-7 fw-medium">MAILS</span>
                            </li>

                            {/* Mail Types */}
                            {mailTypes.map((mailType, index) => (
                                <li key={index} className={`mail-type ${index === 0 ? 'active' : ''}`}>
                                    <Link to="#">
                                        <div className="d-flex align-items-center">
                                            <span className="me-2 lh-1">
                                                <i className={`ri ${mailType.icon} align-middle fs-14`}></i>
                                            </span>
                                            <span className="flex-fill text-nowrap">{mailType.label}</span>
                                            {mailType.count && <span className="badge bg-success-transparent rounded-pill">{mailType.count}</span>}
                                        </div>
                                    </Link>
                                </li>
                            ))}

                            {/* SETTINGS section */}
                            <li className="px-0">
                                <span className="fs-11 text-muted op-7 fw-medium">SETTINGS</span>
                            </li>

                            {/* Settings */}
                            {settings.map((setting, index) => (
                                <li key={index}>
                                    <Link to="#">
                                        <div className="d-flex align-items-center">
                                            <span className="me-2 lh-1">
                                                <i className={`ri ${setting.icon} align-middle fs-14`}></i>
                                            </span>
                                            <span className="flex-fill text-nowrap">{setting.label}</span>
                                        </div>
                                    </Link>
                                </li>
                            ))}

                            {/* LABELS section */}
                            <li className="px-0">
                                <span className="fs-11 text-muted op-7 fw-medium">LABELS</span>
                            </li>

                            {/* Labels */}
                            {labels.map((label, index) => (
                                <li key={index}>
                                    <Link to="#">
                                        <div className="d-flex align-items-center">
                                            <span className="me-2 lh-1">
                                                <i className={`ri ${label.icon} align-middle fs-14 fw-medium ${label.color}`}></i>
                                            </span>
                                            <span className="flex-fill text-nowrap">{label.label}</span>
                                        </div>
                                    </Link>
                                </li>
                            ))}

                            {/* ONLINE USERS section */}
                            <li className="px-0">
                                <span className="fs-11 text-muted op-7 fw-medium">ONLINE USERS</span>
                            </li>

                            {/* Online Users */}
                            {onlineUsers.map((user, index) => (
                                <li key={index}>
                                    <Link to="#">
                                        <div className="d-flex align-items-top lh-1">
                                            <div className="me-2">
                                                <span className="avatar avatar-sm online avatar-rounded">
                                                    <img src={ALLImages(user.avatar)} alt="" />
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-default fw-medium mb-1">{user.name}</p>
                                                <p className="fs-12 text-muted mb-0">{user.status}</p>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </SimpleBar>
                </div>

                <div className={`total-mails border`}>
                    <div className="p-3 d-flex align-items-center border-bottom">
                        <div className="me-3">
                            <input className="form-check-input" type="checkbox" id="checkAll" value="" aria-label="..." />
                        </div>
                        <div className="flex-fill">
                            <h6 className="fw-medium mb-0">All Mails</h6>
                        </div>
                        <button className="btn btn-icon btn-light me-1 d-lg-none d-block total-mails-close"><i className="ri-close-line"></i></button>
                        <Dropdown>
                            <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-light btn-wave waves-light" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">Recent</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Unread</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Mark All Read</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Spam</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Delete All</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                    <div className="p-3 border-bottom">
                        <InputGroup>
                            <Form.Control className="form-control bg-light border-0" placeholder="Search Email" aria-describedby="button-addon2" value={searchQuery} onChange={handleSearch} />
                            <Button variant="light" id="button-addon2"><i className="ri-search-line text-muted"></i></Button>
                        </InputGroup>
                    </div>
                    <SimpleBar className="mail-messages" id="mail-messages">
                        <ul className="list-unstyled mb-0 mail-messages-container">
                            {filteredMessages.length > 0 ? (
                                filteredMessages.map((message) => (
                                    <li key={message.id} className={message.id == 2 ? "active" : ""}>
                                        <div className="d-sm-flex align-items-top">
                                            <div className="me-3 mt-1">
                                                <input className="form-check-input" type="checkbox" id={message.checkboxId} value="" aria-label="..." defaultChecked={message.isChecked} />
                                            </div>
                                            <div className="me-1 lh-1">
                                                <span className={`avatar avatar-md ${message.isChecked ? 'online' : 'offline'} me-2 avatar-rounded mail-msg-avatar`}>
                                                    <img src={message.avatarSrc} alt="" />
                                                </span>
                                            </div>
                                            <div className="flex-fill text-truncate">
                                                <Link to="#" onClick={() => { offcanvasShow(); UserhandleShow(message.sender, message.avatarSrc); }}>
                                                    <p className="mb-1 fs-12 text-truncate">
                                                        {message.sender}{' '}
                                                        {message.badge && <span className={`badge bg-${message.color}`}>{message.badge}</span>}
                                                        <span className="float-end text-muted fw-normal fs-11 ms-1">{message.id === 1 ? (
                                                            <span className=""><i className="ri-attachment-2 align-middle fs-12 me-2"></i>{message.time}</span>
                                                        ) : (
                                                            message.time
                                                        )}</span>
                                                    </p>
                                                </Link>
                                                <div className="mail-msg mb-0">
                                                    <span className="d-block mb-0 fw-medium text-truncate w-75">{message.subject}</span>
                                                    <div className="fs-12 text-muted text-wrap text-truncate mail-msg-content">
                                                        {message.content}
                                                        <button className={`btn p-0 lh-1 mail-starred ${message.isStarred ? 'true' : ''} border-0 float-end`}>
                                                            <i className={`ri-star-fill fs-14`}></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))
                            ) : (
                                <li className='text-center'>No data found</li>
                            )}
                        </ul>
                    </SimpleBar>
                </div>

                <div className="mail-recepients border">
                    <div className="p-3 border-bottom">
                        <OverlayTrigger placement='left' overlay={<Tooltip>Add Recepient</Tooltip>}><Button variant='light' className="btn-icon rounded-pill"><i className="ri-add-line"></i></Button></OverlayTrigger>
                    </div>
                    <SimpleBar className="p-3 d-flex flex-column align-items-center total-mail-recepients" id="mail-recepients">
                        {recipients.map((recipient) => (
                            <Link to="#" className="mail-recepeint-person" key={recipient.id}>
                                <span className={`avatar ${recipient.status} avatar-rounded`}>
                                    <OverlayTrigger placement={local_varaiable.dir == 'rtl' ? 'right' : 'left'}  overlay={<Tooltip>{recipient.name}</Tooltip>}>
                                        <img src={ALLImages(recipient.avatar)} alt="" />
                                    </OverlayTrigger>
                                </span>
                            </Link>
                        ))}
                    </SimpleBar>
                </div>
            </div>
            <Offcanvas show={offcancasshow} placement='end' onHide={offcanvasClose} className='mail-info-offcanvas' id="offcanvasRight">
                <Offcanvas.Body className='p-0'>
                    <div className="mails-information">
                        <div className="mail-info-header d-flex flex-wrap gap-2 align-items-center">
                            <div className="me-1">
                                <span className="avatar avatar-md online me-2 avatar-rounded mail-msg-avatar">
                                <img src={selectedChatImage} alt="" />
                                </span>
                            </div>
                            <div className="flex-fill">
                                <h6 className="mb-0 fw-medium">{selectedChatName}</h6>
                                <span className="text-muted fs-12">{selectedChatName}{Math.floor(Math.random() * 10000)}@gmail.com</span>
                            </div>
                            <div className="mail-action-icons">
                                <OverlayTrigger placement='bottom' overlay={<Tooltip>Starred</Tooltip>}><Button variant='outline-light' className="btn-icon border"><i className="ri-star-line"></i></Button></OverlayTrigger>
                                <OverlayTrigger placement='bottom' overlay={<Tooltip>Archive</Tooltip>}><Button variant='outline-light' className="btn-icon border ms-1"><i className="ri-inbox-archive-line"></i></Button></OverlayTrigger>
                                <OverlayTrigger placement='left' overlay={<Tooltip>Report spam</Tooltip>}><Button variant='outline-light' className="btn-icon border ms-1"><i className="ri-spam-2-line"></i></Button></OverlayTrigger>
                                <OverlayTrigger placement='bottom' overlay={<Tooltip>Delete</Tooltip>}><Button variant='outline-light' className="btn-icon border ms-1"><i className="ri-delete-bin-line"></i></Button></OverlayTrigger>
                                <OverlayTrigger placement='left' overlay={<Tooltip>Reply</Tooltip>}><Button variant='outline-light' className="btn-icon border ms-1"><i className="ri-reply-line"></i></Button></OverlayTrigger>
                                <button type="button" className="btn btn-icon btn-outline-light border ms-1" data-bs-dismiss="offcanvas" onClick={offcanvasClose} aria-label="Close"><i className="ri-close-line"></i></button>
                            </div>
                            <div className="responsive-mail-action-icons">
                                <Dropdown>
                                    <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-light btn-wave waves-light waves-effect waves-light" variant="" id="dropdown-basic"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1"><i className="ri-star-line me-1 align-middle d-inline-block"></i>Starred</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2"><i className="ri-inbox-archive-line me-1 align-middle d-inline-block"></i>Archive</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3"><i className="ri-spam-2-line me-1 align-middle d-inline-block"></i>Report Spam</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3"><i className="ri-reply-line me-1 align-middle d-inline-block"></i>Reply</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                                <Button variant='light' className="btn-icon ms-1 close-button" onClick={offcanvasClose}><i className="ri-close-line"></i></Button>
                            </div>
                        </div>
                        <SimpleBar className="mail-info-body p-4" id="mail-info-body">
                            <div className="d-sm-flex d-block align-items-center justify-content-between mb-4">
                                <div>
                                    <p className="fs-20 fw-medium mb-0">History of planets are discovered yesterday.</p>
                                </div>
                                <div className="float-end">
                                    <span className="me-2 fs-12 text-muted">Oct-22-2022,03:05PM</span>
                                </div>
                            </div>
                            <div className="main-mail-content mb-4">
                                <p className="fs-14 fw-medium mb-4">Hi, Mr Stark Greetings &#128400;</p>
                                <p className="mb-2 fs-12 text-muted">Earth, our home, is the third planet from the sun. While scientists continue to hunt for clues of life beyond Earth, our home planet remains the only place in the universe where we've ever identified living organisms. .</p>
                                <p className="mb-2 fs-12 text-muted">Earth has a diameter of roughly 8,000 miles (13,000 kilometers) and is mostly round because gravity generally pulls matter into a ball. But the spin of our home planet causes it to be squashed at its poles and swollen at the equator, making the true shape of the Earth an "oblate spheroid.".</p>
                                <p className="mb-0 mt-4">
                                    <span className="d-block">Regards,</span>
                                    <span className="d-block">{selectedChatName}</span>
                                </p>
                            </div>
                            <div className="mail-attachments mb-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="mb-0">
                                        <span className="fs-14 fw-medium"><i className="ri-attachment-2 me-1 align-middle"></i>Attachments (1.8mb):</span>
                                    </div>
                                    <div>
                                        <button className="btn btn-sm btn-success-light">Download All</button>
                                    </div>
                                </div>
                                <div className="mt-2 d-flex flex-wrap">
                                    <Link to="#" className="mail-attachment border mb-1">
                                        <div className="attachment-icon"><svg xmlns="http://www.w3.org/2000/svg" baseProfile="tiny" viewBox="0 0 512 512"><path fill="#FFF" d="M422.3 477.9c0 7.6-6.2 13.8-13.8 13.8h-305c-7.6 0-13.8-6.2-13.8-13.8V34.1c0-7.6 6.2-13.8 13.8-13.8h230.1V109h88.7v368.9z" /><path fill="#2B669F" d="M333.6 6H103.5C88 6 75.4 18.6 75.4 34.1v443.8c0 15.5 12.6 28.1 28.1 28.1h305c15.5 0 28.1-12.6 28.1-28.1V109.1L333.6 6zm88.7 471.9c0 7.6-6.2 13.8-13.8 13.8h-305c-7.6 0-13.8-6.2-13.8-13.8V34.1c0-7.6 6.2-13.8 13.8-13.8h230.1V109h88.7v368.9z" /><path fill="#084272" d="M333.6 6v103.1h103z" /><g><path fill="#084272" d="M465.9 450.8H46.1V308c0-9.8 7.9-17.7 17.7-17.7h384.3c9.8 0 17.7 7.9 17.7 17.7v142.8z" /><path fill="#1A252D" d="M436.6 450.8v19.5l29.3-19.5zM75.4 450.8v19.5l-29.3-19.5z" /><path fill="#2B669F" d="M64.1 308.4h383.7v124.5H64.1z" /></g><g fill="#2B669F"><path d="M298.3 78.6h-177a6.7 6.7 0 010-13.4h177a6.7 6.7 0 010 13.4zM298.3 110.6h-177a6.7 6.7 0 010-13.4h177a6.7 6.7 0 010 13.4zM391.8 142.5H121.3a6.7 6.7 0 010-13.4h270.5a6.7 6.7 0 010 13.4zM391.8 174.5H121.3a6.7 6.7 0 010-13.4h270.5a6.7 6.7 0 010 13.4zM391.8 206.5H121.3a6.7 6.7 0 010-13.4h270.5a6.7 6.7 0 010 13.4zM391.8 238.4H121.3a6.7 6.7 0 010-13.4h270.5a6.7 6.7 0 010 13.4zM391.8 270.4H121.3a6.7 6.7 0 010-13.4h270.5a6.7 6.7 0 010 13.4z" /></g><g fill="#FFF"><path d="M229.3 373.3c0 6.9-1.6 12.5-4.7 16.7-3.1 4.2-7.5 6.3-13.2 6.3-2.2 0-4.2-.4-5.9-1.3-1.7-.9-3.2-2.1-4.5-3.7v21.8h-14.4v-63.8h13.6l.4 5c1.3-1.9 2.8-3.3 4.6-4.3 1.8-1 3.8-1.5 6.1-1.5 5.7 0 10.1 2.2 13.3 6.6 3.1 4.4 4.7 10.2 4.7 17.4v.8zm-14.3-.9c0-3.9-.6-7-1.7-9.4-1.1-2.4-3-3.5-5.4-3.5-1.6 0-3 .3-4.1.9-1.1.6-2 1.5-2.7 2.6v19.2c.7 1 1.6 1.7 2.7 2.2 1.1.5 2.5.7 4.1.7 2.5 0 4.3-1 5.4-3.1 1.1-2.1 1.6-5 1.6-8.7v-.9zM239.8 372.4c0-7.2 1.6-13 4.7-17.4 3.1-4.4 7.6-6.6 13.3-6.6 2.1 0 4 .5 5.8 1.5 1.7 1 3.3 2.4 4.6 4.2V329h14.4v66.4H270l-1-5.6c-1.4 2.1-3 3.7-4.9 4.8-1.9 1.1-4 1.7-6.4 1.7-5.7 0-10.1-2.1-13.2-6.3-3.1-4.2-4.7-9.7-4.7-16.6v-1zm14.4.9c0 3.7.5 6.7 1.6 8.7 1.1 2.1 2.9 3.1 5.5 3.1 1.5 0 2.8-.3 4-.8 1.1-.6 2.1-1.4 2.8-2.4v-18.6c-.7-1.2-1.7-2.2-2.8-2.8-1.1-.7-2.4-1-3.9-1-2.6 0-4.4 1.2-5.5 3.5-1.1 2.4-1.7 5.5-1.7 9.4v.9zM300 395.4v-36.1h-6.6v-10h6.6v-4.8c0-5.3 1.6-9.3 4.8-12.2 3.2-2.9 7.7-4.3 13.5-4.3 1.1 0 2.2.1 3.3.2 1.1.2 2.4.4 3.8.7l-1.1 10.6c-.8-.1-1.5-.2-2.1-.3-.6-.1-1.3-.1-2.2-.1-1.8 0-3.2.5-4.2 1.4-1 .9-1.4 2.3-1.4 4v4.8h9.1v10h-9.1v36.1H300z" /></g></svg>
                                        </div>
                                        <div className="lh-1">
                                            <p className="mb-1 attachment-name text-truncate">Earth_Archeology_2.21-4.pdf</p>
                                            <p className="mb-0 fs-11 text-muted">0.85MB</p>
                                        </div>
                                    </Link>
                                    <Link to="#" className="mail-attachment ms-2 border mb-1">
                                        <div className="attachment-icon">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="#FFF" d="M422.3 477.9c0 7.6-6.2 13.8-13.8 13.8h-305c-7.6 0-13.8-6.2-13.8-13.8V34.1c0-7.6 6.2-13.8 13.8-13.8h230.1V109h88.7v368.9z" /><path fill="#24A885" d="M333.6 6H103.5C88 6 75.4 18.6 75.4 34.1v443.8c0 15.5 12.6 28.1 27.1 28.1h305c16.5 0 29.1-12.6 29.1-28.1V109.1L333.6 6zm88.7 471.9c0 7.6-6.2 13.8-13.8 13.8h-305c-7.6 0-13.8-6.2-13.8-13.8V34.1c0-7.6 6.2-13.8 13.8-13.8h230.1V109h88.7v368.9z" /><path fill="#16876B" d="M333.6 6v103.1h103zM465.9 450.8H46.1V308c0-9.8 7.9-17.7 17.7-17.7h384.3c9.8 0 17.7 7.9 17.7 17.7v142.8z" /><path fill="#59E0B9" d="M436.6 450.8v19.5l29.3-19.5zM75.4 450.8v19.5l-29.3-19.5z" /><path fill="#2EBA98" d="M64.1 308.4h383.7v124.5H64.1z" /><path fill="#16876B" d="M298.3 78.6h-177a6.7 6.7 0 0 1 0-13.4h177a6.7 6.7 0 0 1 0 13.4zM298.3 110.6h-177a6.7 6.7 0 0 1 0-13.4h177a6.7 6.7 0 0 1 0 13.4zM391.8 142.5H121.3a6.7 6.7 0 0 1 0-13.4h270.5a6.7 6.7 0 0 1 0 13.4zM391.8 174.5H121.3a6.7 6.7 0 0 1 0-13.4h270.5a6.7 6.7 0 0 1 0 13.4zM391.8 206.5H121.3a6.7 6.7 0 0 1 0-13.4h270.5a6.7 6.7 0 0 1 0 13.4zM391.8 238.4H121.3a6.7 6.7 0 0 1 0-13.4h270.5a6.7 6.7 0 0 1 0 13.4zM391.8 270.4H121.3a6.7 6.7 0 0 1 0-13.4h270.5a6.7 6.7 0 0 1 0 13.4z" /><path fill="#FFF" d="M191.3 349.7v43.9c0 5.4-1.4 9.6-4.3 12.5-2.9 2.9-6.9 4.4-12.1 4.4-1.2 0-2.2-.1-3.2-.2s-2-.3-3.1-.5l.6-10.2c.8.2 1.4.3 2 .4s1.2.1 2.1.1c1.5 0 2.6-.5 3.4-1.6.8-1.1 1.2-2.7 1.2-4.8v-43.9h13.4zm-.2-10h-13.6v-9.1h13.6v9.1zM244.8 372.3c0 6.5-1.5 11.7-4.4 15.7-2.9 3.9-7.1 5.9-12.4 5.9-2.1 0-3.9-.4-5.5-1.2-1.6-.8-3-2-4.2-3.5v20.5h-13.5v-60h12.8l.4 4.7c1.2-1.8 2.6-3.1 4.3-4.1 1.7-1 3.6-1.4 5.7-1.4 5.4 0 9.5 2.1 12.5 6.2s4.4 9.6 4.4 16.3v.9zm-13.5-.8c0-3.7-.5-6.6-1.6-8.8-1.1-2.2-2.8-3.3-5.1-3.3-1.5 0-2.8.3-3.9.8-1.1.6-1.9 1.4-2.5 2.4v18.1c.6.9 1.5 1.6 2.5 2.1 1.1.5 2.4.7 3.9.7 2.4 0 4.1-1 5.1-2.9 1-2 1.5-4.7 1.5-8.2v-.9zM275.7 393.9c-6.6 0-11.7-2-15.4-6-3.7-4-5.6-9-5.6-15.1v-1.5c0-6.6 1.8-12 5.3-16.2 3.5-4.2 8.6-6.2 15.2-6.2 5.8 0 10.4 1.7 13.6 5.2 3.2 3.5 4.8 8.3 4.8 14.4v7.1h-24.8l-.1.2c.2 2.3 1.1 4.1 2.5 5.5 1.5 1.4 3.6 2.1 6.3 2.1 2.6 0 4.7-.2 6.5-.6 1.7-.4 3.7-1.1 5.9-2l3.2 8.3c-1.9 1.4-4.4 2.5-7.5 3.4-3.1 1-6.4 1.4-9.9 1.4zm-.5-34.5c-2.2 0-3.8.7-4.8 2.1-1 1.4-1.6 3.2-1.8 5.6l.1.2h11.7v-1c0-2.2-.4-3.9-1.2-5.1-.7-1.3-2.1-1.8-4-1.8zM303.3 371.5c0-6.8 1.5-12.2 4.4-16.3 3-4.1 7.1-6.2 12.5-6.2 2.3 0 4.3.5 6 1.6 1.7 1.1 3.2 2.6 4.5 4.6l.9-5.4h11.9v42.9c0 5.7-2 10.1-5.9 13.3-3.9 3.1-9.3 4.7-16.2 4.7-2.2 0-4.6-.3-7.1-.9-2.5-.6-4.8-1.4-7.1-2.5l2.3-10c1.9.9 3.8 1.5 5.6 1.9 1.8.4 3.8.6 6.1.6 2.9 0 5-.6 6.4-1.7 1.4-1.1 2.1-3 2.1-5.4v-3.4c-1.2 1.6-2.7 2.8-4.3 3.6-1.6.8-3.5 1.2-5.5 1.2-5.3 0-9.5-2-12.4-5.9-2.9-4-4.4-9.2-4.4-15.7v-1zm13.5.8c0 3.5.5 6.3 1.5 8.2 1 2 2.8 2.9 5.2 2.9 1.5 0 2.7-.2 3.8-.7 1.1-.5 1.9-1.1 2.6-2v-18.2c-.7-1-1.5-1.8-2.6-2.4-1-.5-2.3-.8-3.7-.8-2.4 0-4.1 1.1-5.2 3.3-1.1 2.2-1.6 5.2-1.6 8.8v.9z" /></svg>
                                        </div>
                                        <div className="lh-1">
                                            <p className="mb-1 attachment-name text-truncate">Planets_Image.Jpeg</p>
                                            <p className="mb-0 fs-11 text-muted">457KB</p>
                                        </div>
                                    </Link>
                                    <OverlayTrigger overlay={<Tooltip>Image_012.jpeg</Tooltip>}><Link to='#' className="btn btn-icon btn-ghost-light ms-2 btn-lg mb-1 border text-default"><i className="ri-attachment-2"></i></Link></OverlayTrigger>
                                </div>
                            </div>
                            <div className="mb-3">
                                <span className="fs-14 fw-medium"><i className="ri-reply-all-line me-1 align-middle d-inline-block"></i>Reply:</span>
                            </div>
                            <div className="mail-reply">
                            <SunEditor/>
                            </div>
                        </SimpleBar>
                        <div className="mail-info-footer d-flex flex-wrap gap-2 align-items-center justify-content-between">
                            <div>
                                <OverlayTrigger overlay={<Tooltip>Print</Tooltip>}><button className="btn btn-icon btn-light"><i className="ri-printer-line"></i></button></OverlayTrigger>
                                <OverlayTrigger overlay={<Tooltip>Mark as read</Tooltip>}><button className="btn btn-icon btn-light ms-1"><i className="ri-mail-open-line"></i></button></OverlayTrigger>
                                <OverlayTrigger overlay={<Tooltip>Reload</Tooltip>}><button className="btn btn-icon btn-light ms-1"><i className="ri-refresh-line"></i></button></OverlayTrigger>
                            </div>
                            <div>
                                <button className="btn btn-secondary"><i className="ri-share-forward-line me-1 d-inline-block align-middle"></i>Forward</button>
                                <button className="btn btn-danger ms-1"><i className="ri-reply-all-line me-1 d-inline-block align-middle"></i>Reply</button>
                            </div>
                        </div>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>
        </Fragment>
    );
};

const mapStateToProps = (state) => ({
    local_varaiable: state
});

export default connect(mapStateToProps, { ThemeChanger })(Mailapp);