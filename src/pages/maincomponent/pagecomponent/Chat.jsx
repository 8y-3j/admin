import { Fragment, useEffect, useState } from 'react';
import { Col, Dropdown, Form, InputGroup, ListGroup, Nav, Offcanvas, Tab } from 'react-bootstrap';
import SimpleBar from 'simplebar-react';
import ALLImages from '../../common/arreydata/Imagedata';
import { chatCalls, chatData, groupChats } from '../../common/arreydata/Commondata';
import { Link } from 'react-router-dom';

const Chat = () => {

    //offcanvas function 
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //Username show
    const [selectedChatName, setSelectedChatName] = useState('Scarlett ');
    const [selectedimage, setSelectedimage] = useState();

    const UserhandleShow = (name, image) => {
        setSelectedChatName(name);
        setSelectedimage(image);
    };

    //SearchData show
    const [inputValue, setInputValue] = useState('');
    const users = chatCalls;

    const handleInputChange = (event) => {
        const value = event.target.value;
        setInputValue(value);
    };

    const searchUsers = () => {
        if (!inputValue) {
            return [];
        }

        const filteredUsers = users.filter((user) =>
            user.name.toLowerCase().startsWith(inputValue.toLowerCase())
        );

        return filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
                <ListGroup.Item key={user.id}>{user.name}</ListGroup.Item>
            ))
        ) : (
            <Link to='#' className='text-danger text-start'>No user existing</Link>
        );
    };

    //responsive chat function

    const [isSmallScreen, setIsSmallScreen] = useState(false);

    useEffect(() => {
      const handleResize = () => {
        setIsSmallScreen(window.innerWidth <= 992);
      };
  
      handleResize(); // Check screen size on component mount
      window.addEventListener('resize', handleResize);
  
      return () => window.removeEventListener('resize', handleResize);
    }, []);
  
    const handleLiClick = () => {
        if (window.innerWidth <= 992) {
          setIsSmallScreen(true);
        }
      };
  
    const handleButtonClick = () => {
      setIsSmallScreen(false);
    };
  

    return (
        <Fragment>
            <div className="main-chart-wrapper p-2 gap-2 d-lg-flex">
                <div className={`chat-info border ${isSmallScreen ? 'd-none' : ''}`}>
                    <Link aria-label="anchor" to="#" className="btn btn-secondary btn-icon rounded-circle chat-add-icon">
                        <i className="ri-add-line"></i>
                    </Link>
                    <div className="d-flex align-items-center justify-content-between w-100 p-3 border-bottom">
                        <div>
                            <h5 className="fw-medium mb-0">Messages</h5>
                        </div>
                        <Dropdown>
                            <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-icon btn-secondary-light btn-wave waves-light"><i className="ri-settings-3-line"></i></Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                    <div className="chat-search p-3 border-bottom">
                        <InputGroup className="">
                            <Form.Control className="bg-light border-0" placeholder="Search Chat" aria-label="Username" aria-describedby="basic-addon1" value={inputValue} onChange={handleInputChange} />
                            <InputGroup.Text className="btn btn-light border-0" id="basic-addon1"><i className="ri-search-line text-muted"></i></InputGroup.Text>
                        </InputGroup>
                        <ListGroup className='mt-2'>{searchUsers()}</ListGroup>
                    </div>

                    <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                        <Nav as='ul' variant="pills" className="tab-style-2 nav-justified mb-0 border-bottom d-flex">
                            <Nav.Item as='li' className='border-end me-0'><Nav.Link eventKey="first" className='h-100'><i className="ri-history-line me-1 align-middle d-inline-block"></i>Recent </Nav.Link></Nav.Item>
                            <Nav.Item as='li' className='border-end me-0'><Nav.Link className='h-100' eventKey="second"><i className="ri-group-2-line me-1 align-middle d-inline-block"></i>Groups</Nav.Link></Nav.Item>
                            <Nav.Item as='li' className='h-100'><Nav.Link eventKey="third" className='h-100'><i className="ri-phone-line me-1 align-middle d-inline-block"></i>Calls</Nav.Link></Nav.Item>
                        </Nav>
                        <Tab.Content>
                            <Tab.Pane eventKey="first" className="border-0 chat-users-tab">
                                <SimpleBar className="ul list-unstyled mb-0 mt-2 chat-users-tab" id="chat-msg-scroll">

                                    {chatData.map((chatItem, index) => (
                                        <Fragment key={index}>
                                            {index === chatData.findIndex(item => item.name === 'Olivia') && (
                                                <li className="pb-0">
                                                    <p className="text-muted fs-11 fw-medium mb-2 op-7">ACTIVE CHATS</p>
                                                </li>
                                            )}
                                            <li key={index} className={chatItem.isActive ? 'checkforactive' : 'chat-inactive'} onClick={handleLiClick}>
                                                <Link to="#" onClick={() => UserhandleShow(chatItem.name, chatItem.avatar)}>
                                                    <div className="d-flex align-items-top">
                                                        <div className="me-1 lh-1">
                                                            <span className={`avatar avatar-md ${chatItem.isActive ? 'online' : 'offline'} me-2 avatar-rounded`}>
                                                                <img src={ALLImages(chatItem.avatar)} alt="img" />
                                                            </span>
                                                        </div>
                                                        <div className="flex-fill">
                                                            <p className="mb-0 fw-medium">
                                                                {chatItem.name} <span className="float-end text-muted fw-normal fs-11">{chatItem.time}</span>
                                                            </p>
                                                            <p className={`fs-12 mb-0 ${chatItem.isUnread ? 'chat-msg-unread' : 'chat-msg'}`}>
                                                                <span className={`chat-msg text-truncate ${chatItem.id == 2 ? 'text-success' : '' }`}>{chatItem.message}</span>
                                                                <span className="chat-read-icon float-end align-middle"><i className="ri-check-double-fill"></i></span>
                                                                {chatItem.isUnread && (
                                                                    <span className="badge bg-success-transparent rounded-circle float-end">2</span>
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </li>
                                            {index === chatData.findIndex(item => item.name === 'Isabella') && (
                                                <li className="pb-0">
                                                    <p className="text-muted fs-11 fw-medium mb-2 op-7">ALL CHATS</p>
                                                </li>
                                            )}
                                        </Fragment>
                                    ))}

                                </SimpleBar>
                            </Tab.Pane>
                            <Tab.Pane eventKey="second" className="border-0">
                                <SimpleBar className='chat-groups-tab' id='groups-tab-pane'>
                                    <ul className="list-unstyled mb-0 mt-2 ">
                                        <li className="pb-0">
                                            <p className="text-muted fs-11 fw-medium mb-1 op-7">MY CHAT GROUPS</p>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <div>
                                                    <p className="mb-0">1) Family Together</p>
                                                    <p className="mb-0"><span className="badge bg-success-transparent">4
                                                        Online</span></p>
                                                </div>
                                                <div className="avatar-list-stacked my-auto">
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
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#"> +19 </Link>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <div>
                                                    <p className="mb-0">2) Work Buddies </p>
                                                    <p className="mb-0"><span className="badge bg-secondary-transparent">32
                                                        Online</span></p>
                                                </div>
                                                <div className="avatar-list-stacked my-auto">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face1')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face7')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face3')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face9')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face12')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#"> +123 </Link>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <div>
                                                    <p className="mb-0">3) Friends Forever</p>
                                                    <p className="mb-0"><span className="badge bg-warning-transparent">3
                                                        Online</span></p>
                                                </div>
                                                <div className="avatar-list-stacked my-auto">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face4')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face8')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face13')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#"> +15 </Link>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <div>
                                                    <p className="mb-0">4) Social Media Deals</p>
                                                    <p className="mb-0"><span className="badge bg-danger-transparent">5
                                                        Online</span></p>
                                                </div>
                                                <div className="avatar-list-stacked my-auto">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face1')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face7')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face14')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#"> +28 </Link>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <div>
                                                    <p className="mb-0">4) Apartment Group</p>
                                                    <p className="mb-0"><span className="badge bg-light text-dark">0 Online</span>
                                                    </p>
                                                </div>
                                                <div className="avatar-list-stacked my-auto">
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face5')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face6')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face12')} alt="img" />
                                                    </span>
                                                    <span className="avatar avatar-sm avatar-rounded">
                                                        <img src={ALLImages('face3')} alt="img" />
                                                    </span>
                                                    <Link className="avatar avatar-sm bg-primary text-fixed-white avatar-rounded" to="#"> +53 </Link>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                    <ul className="list-unstyled mb-0 mt-2">
                                        {groupChats.map((chat, index) => (
                                            <li key={index} className={`chat-${chat.isActive ? 'active' : 'inactive'}`} onClick={handleLiClick}>
                                                <Link to="#" onClick={() => UserhandleShow(chat.name, chat.avatar)}>
                                                    <div className="d-flex align-items-top">
                                                        <div className="me-1 lh-1">
                                                            <span className={`avatar avatar-md ${chat.isActive ? 'online' : 'offline'} me-2 avatar-rounded`}>
                                                                <img src={ALLImages(chat.avatar)} alt="img" />
                                                            </span>
                                                        </div>
                                                        <div className="flex-fill">
                                                            <p className="mb-0 fw-medium">
                                                                {chat.name} <span className="float-end text-muted fw-normal fs-11">{chat.timestamp}</span>
                                                            </p>
                                                            <p className="fs-12 mb-0">
                                                                {chat.isTyping && (
                                                                    <span className="chat-msg-typing">
                                                                        <span className="chat-msg text-truncate">{chat.lastMessage}</span>
                                                                        <span className="chat-read-icon float-end align-middle">
                                                                            <i className="ri-check-double-fill"></i>
                                                                        </span>
                                                                        <span className="badge bg-success-transparent rounded-circle float-end">{chat.unreadCount}</span>
                                                                    </span>
                                                                )}
                                                                {!chat.isTyping && (
                                                                    <span className="chat-msg-unread">
                                                                        <span className="chat-msg text-truncate">{chat.lastMessage}</span>
                                                                        <span className="chat-read-icon float-end align-middle">
                                                                            <i className="ri-check-double-fill"></i>
                                                                        </span>
                                                                    </span>
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </SimpleBar>
                            </Tab.Pane>
                            <Tab.Pane eventKey="third" className="border-0">
                                <SimpleBar className='chat-calls-tab' id='calls-tab-pane'>
                                    <ul className="list-unstyled mb-0 mt-2 chat-calls-tab">
                                        {chatCalls.map((call, index) => (
                                            <li key={index}>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-1 lh-1">
                                                        <span className={`avatar avatar-md ${call.status === 'success' ? 'online' : 'offline'} me-2 avatar-rounded`}>
                                                            <img src={ALLImages(call.avatar)} alt="img" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill my-auto">
                                                        <p className="mb-0 fw-medium">
                                                            {call.name}
                                                            <span className={`ms-1 ${call.callType === 'incoming' ? 'incoming-call-success' : 'outgoing-call-failed'}`}>
                                                                <i className={`ti ${call.callType === 'incoming' ? 'ti-arrow-down-left' : 'ti-arrow-up-right'}`}></i>
                                                            </span>
                                                        </p>
                                                        <p className="fs-12 mb-0">
                                                            <span className="text-muted text-truncate">{call.timestamp}</span>
                                                        </p>
                                                    </div>
                                                    <div className="">
                                                        <button
                                                            aria-label="button"
                                                            type="button"
                                                            className={`btn btn-sm btn-icon btn-${call.isVideoCall ? 'primary' : 'secondary'}-light`}
                                                        >
                                                            <i className={`ti ti-${call.isVideoCall ? 'video' : 'phone'}`}></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </SimpleBar>
                            </Tab.Pane>
                        </Tab.Content>
                    </Tab.Container>
                </div>
                <div className={`main-chat-area border ${isSmallScreen ? 'd-block' : ''}`}>
                    <div className="d-flex align-items-center p-2 border-bottom">
                        <div className="me-2 lh-1">
                            <span className="avatar avatar-lg online me-2 avatar-rounded chatstatusperson">
                                <img className="chatimageperson" src={selectedimage ? ALLImages(selectedimage) : ALLImages('face2')} alt="img" />
                            </span>
                        </div>
                        <div className="flex-fill">
                            <p className="mb-0 fw-medium fs-14">
                                <Link to="#" onClick={handleShow} className="chatnameperson responsive-userinfo-open">{selectedChatName}</Link>
                            </p>
                            <p className="text-muted mb-0 chatpersonstatus">online</p>
                        </div>
                        <div className="d-flex flex-wrap rightIcons">
                            <button aria-label="button" type="button" className="btn btn-icon btn-outline-light my-1 ms-2">
                                <i className="ti ti-phone"></i>
                            </button>
                            <button aria-label="button" type="button" className="btn btn-icon btn-outline-light my-1 ms-2">
                                <i className="ti ti-video"></i>
                            </button>
                            <button aria-label="button" type="button" className="btn btn-icon btn-outline-light my-1 ms-2 responsive-userinfo-open">
                                <i className="ti ti-user-circle" id="responsive-chat-close"></i>
                            </button>
                            <Dropdown className='ms-2'>
                                <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-icon btn-outline-light my-1 btn-wave waves-light"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Profile</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Clear Chat</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Delete User</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Block User</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Report</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>

                            <button aria-label="button" type="button" className="btn btn-icon btn-outline-light my-1 ms-2 responsive-chat-close" onClick={handleButtonClick}>
                                <i className="ri-close-line"></i>
                            </button>

                        </div>
                    </div>
                    <SimpleBar className="chat-content" id="main-chat-content">
                        <ul className="list-unstyled">
                            <li className="chat-day-label">
                                <span>Today</span>
                            </li>
                            <li className="chat-item-start">
                                <div className="chat-list-inner">
                                    <div className="chat-user-profile">
                                        <span className="avatar avatar-md online avatar-rounded chatstatusperson">
                                            <img className="chatimageperson"  src={selectedimage ? ALLImages(selectedimage) : ALLImages('face2')} alt="img" />
                                        </span>
                                    </div>
                                    <div className="ms-3">
                                        <span className="chatting-user-info">
                                            <span className="chatnameperson">{selectedChatName}</span> <span className="msg-sent-time">11:48PM</span>
                                        </span>
                                        <div className="main-chat-msg">
                                            <div>
                                                <p className="mb-0">Nice to meet you &#128512;</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                            <li className="chat-item-end">
                                <div className="chat-list-inner">
                                    <div className="me-3">
                                        <span className="chatting-user-info">
                                            <span className="msg-sent-time"><span className="chat-read-mark align-middle d-inline-flex"><i
                                                className="ri-check-double-line"></i></span>11:50PM</span> You
                                        </span>
                                        <div className="main-chat-msg">
                                            <div>
                                                <p className="mb-0">It is a long established fact that a reader will be
                                                    distracted by the readable content of a page when looking at its
                                                    layout</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="chat-user-profile">
                                        <span className="avatar avatar-md online avatar-rounded">
                                            <img src={ALLImages('face15')} alt="img" />
                                        </span>
                                    </div>
                                </div>
                            </li>
                            <li className="chat-item-start">
                                <div className="chat-list-inner">
                                    <div className="chat-user-profile">
                                        <span className="avatar avatar-md online avatar-rounded chatstatusperson">
                                            <img className="chatimageperson"  src={selectedimage ? ALLImages(selectedimage) : ALLImages('face2')} alt="img" />
                                        </span>
                                    </div>
                                    <div className="ms-3">
                                        <span className="chatting-user-info">
                                            <span className="chatnameperson">{selectedChatName}</span> <span className="msg-sent-time">11:51PM</span>
                                        </span>
                                        <div className="main-chat-msg">
                                            <div>
                                                <p className="mb-0">Who are you ?</p>
                                            </div>
                                            <div>
                                                <p className="mb-0">I don't know anyone named jeremiah.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                            <li className="chat-item-end">
                                <div className="chat-list-inner">
                                    <div className="me-3">
                                        <span className="chatting-user-info">
                                            <span className="msg-sent-time"><span className="chat-read-mark align-middle d-inline-flex"><i
                                                className="ri-check-double-line"></i></span>11:52PM</span> You
                                        </span>
                                        <div className="main-chat-msg">
                                            <div>
                                                <p className="mb-0">Some of the recent images taken are nice &#128076;</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="chat-user-profile">
                                        <span className="avatar avatar-md online avatar-rounded">
                                            <img src={ALLImages('face15')} alt="img" />
                                        </span>
                                    </div>
                                </div>
                            </li>
                            <li className="chat-item-start">
                                <div className="chat-list-inner">
                                    <div className="chat-user-profile">
                                        <span className="avatar avatar-md online avatar-rounded chatstatusperson">
                                            <img className="chatimageperson"  src={selectedimage ? ALLImages(selectedimage) : ALLImages('face2')} alt="img" />
                                        </span>
                                    </div>
                                    <div className="ms-3">
                                        <span className="chatting-user-info">
                                            <span className="chatnameperson">{selectedChatName}</span> <span className="msg-sent-time">11:55PM</span>
                                        </span>
                                        <div className="main-chat-msg">
                                            <div>
                                                <p className="mb-0">Here are some of them have a look</p>
                                            </div>
                                            <div>
                                                <p className="mb-0 d-sm-flex d-block flex-wrap">
                                                    <Link aria-label="anchor" to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="avatar avatar-xl m-1"><img src={ALLImages('media64')} alt="" /></Link>
                                                    <Link aria-label="anchor" to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="avatar avatar-xl m-1"><img src={ALLImages('media63')} alt="" /></Link>
                                                    <Link aria-label="anchor" to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="avatar avatar-xl m-1"><img src={ALLImages('media62')} alt="" /></Link>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                            <li className="chat-item-end">
                                <div className="chat-list-inner">
                                    <div className="me-3">
                                        <span className="chatting-user-info">
                                            <span className="msg-sent-time"><span className="chat-read-mark align-middle d-inline-flex"><i
                                                className="ri-check-double-line"></i></span>11:52PM</span> You
                                        </span>
                                        <div className="main-chat-msg">
                                            <div className="">
                                                <Link aria-label="anchor" to="#" className="text-fixed-white"><i
                                                    className="ri-play-circle-line align-middle"></i></Link>
                                                <span className="mx-1">
                                                    <svg width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                    <svg className="chat_audio" width="20" height="20">
                                                        <defs></defs>
                                                        <g transform="matrix(1,0,0,1,0,0)"><svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            data-name="Layer 3" viewBox="0 0 24 24" width="20"
                                                            height="20">
                                                            <path
                                                                d="M6 19a1 1 0 0 1-1-1V6A1 1 0 0 1 7 6V18A1 1 0 0 1 6 19zM12 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 12 18zM9 21a1 1 0 0 1-1-1V4a1 1 0 0 1 2 0V20A1 1 0 0 1 9 21zM3 17a1 1 0 0 1-1-1V8A1 1 0 0 1 4 8v8A1 1 0 0 1 3 17zM21 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 21 16zM15 16a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v6A1 1 0 0 1 15 16zM18 18a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0V17A1 1 0 0 1 18 18z"
                                                                fill="rgba(255, 255, 255, 0.5)"
                                                                className="fill-primary"></path>
                                                        </svg></g>
                                                    </svg>
                                                </span>
                                                <Link aria-label="anchor" to="#" className="text-fixed-white"><i
                                                    className="ri-download-2-line align-middle"></i></Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="chat-user-profile">
                                        <span className="avatar avatar-md online avatar-rounded">
                                            <img src={ALLImages('face15')} alt="img" />
                                        </span>
                                    </div>
                                </div>
                            </li>
                            <li className="chat-item-start">
                                <div className="chat-list-inner">
                                    <div className="chat-user-profile">
                                        <span className="avatar avatar-md online avatar-rounded">
                                            <img className="chatimageperson"  src={selectedimage ? ALLImages(selectedimage) : ALLImages('face2')} alt="img" />
                                        </span>
                                    </div>
                                    <div className="ms-3">
                                        <span className="chatting-user-info chatnameperson">
                                            {selectedChatName} <span className="msg-sent-time">11:45PM</span>
                                        </span>
                                        <div className="main-chat-msg">
                                            <div>
                                                <p className="mb-0">Happy to talk with you,chat you later &#128075;</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </SimpleBar>
                    <div className="chat-footer">
                        <input className="form-control" placeholder="Type your message here..." type="text" />
                        <Link aria-label="anchor" className="btn btn-icon mx-2 btn-success-light" to="#">
                            <i className="ri-emotion-line"></i>
                        </Link>
                        <Link aria-label="anchor" className="btn btn-primary btn-icon btn-send" to="#">
                            <i className="ri-send-plane-2-line"></i>
                        </Link>
                    </div>
                </div>
            </div>


            {/* //offcanvas body for the users */}

            <Offcanvas show={show} onHide={handleClose} placement='end'>
                <Offcanvas.Header>
                    <button type="button" className="btn-close btn btn-sm btn-icon btn-outline-light border" onClick={handleClose}></button>
                </Offcanvas.Header>

                <Offcanvas.Body>
                    <div className="chat-user-details" id="chat-user-details">
                        <div className="text-center mb-5">
                            <span className="avatar avatar-rounded online avatar-xxl me-2 mb-3 chatstatusperson">
                                <img className="chatimageperson" src={selectedimage ? ALLImages(selectedimage) : ALLImages('face12')} alt="img" />
                            </span>
                            <p className="mb-1 fs-15 fw-medium text-dark lh-1 chatnameperson">{selectedChatName}</p>
                            <p className="fs-12 text-muted"><span className="chatnameperson">{selectedChatName}{Math.floor(Math.random() * 10000)}</span>@gmail.com</p>
                            <p className="text-center mb-0">
                                <button type="button" aria-label="button" className="btn btn-icon rounded-pill btn-primary-light"><i
                                    className="ri-phone-line"></i></button>
                                <button type="button" aria-label="button" className="btn btn-icon rounded-pill btn-primary-light ms-2"><i
                                    className="ri-video-add-line"></i></button>
                                <button type="button" aria-label="button" className="btn btn-icon rounded-pill btn-primary-light ms-2"><i
                                    className="ri-chat-1-line"></i></button>
                            </p>
                        </div>
                        <div className="mb-5">
                            <div className="fw-medium mb-4">Shared Files
                                <span className="badge bg-primary-transparent rounded-circle ms-1">4</span>
                                <span className="float-end fs-11"><Link to="#" className="link-primary text-underline"><u>View All</u></Link></span>
                            </div>
                            <ul className="shared-files list-unstyled">
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2">
                                            <span className="shared-file-icon">
                                                <i className="ti ti-file-text"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <p className="fs-12 fw-medium mb-0">Project Details.pdf</p>
                                            <p className="mb-0 text-muted fs-11">24,Oct 2023 - 14:24PM</p>
                                        </div>
                                        <div className="fs-18">
                                            <Link aria-label="anchor" to="#"><i className="ri-download-2-line text-muted"></i></Link>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2">
                                            <span className="shared-file-icon">
                                                <i className="ri-image-line"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <p className="fs-12 fw-medium mb-0">Img_02.Jpg</p>
                                            <p className="mb-0 text-muted fs-11">22,Oct 2023 - 10:19AM</p>
                                        </div>
                                        <div className="fs-18">
                                            <Link aria-label="anchor" to="#"><i className="ri-download-2-line text-muted"></i></Link>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2">
                                            <span className="shared-file-icon">
                                                <i className="ri-image-line"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <p className="fs-12 fw-medium mb-0">Img_15.Jpg</p>
                                            <p className="mb-0 text-muted fs-11">22,Oct 2023 - 10:18AM</p>
                                        </div>
                                        <div className="fs-18">
                                            <Link aria-label="anchor" to="#"><i className="ri-download-2-line text-muted"></i></Link>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="me-2">
                                            <span className="shared-file-icon">
                                                <i className="ri-video-line"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <p className="fs-12 fw-medium mb-0">Video_15_02_2022.MP4</p>
                                            <p className="mb-0 text-muted fs-11">22,Oct 2023 - 10:18AM</p>
                                        </div>
                                        <div className="fs-18">
                                            <Link to="#"><i className="ri-download-2-line text-muted"></i></Link>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mb-0">
                            <div className="fw-medium mb-4">Photos & Media
                                <span className="badge bg-primary-transparent rounded-circle ms-1">22</span>
                                <span className="float-end fs-11"><Link to="#" className="link-primary text-underline"><u>View All</u></Link></span>
                            </div>
                            <div className="row">
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link aria-label="anchor" to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media56')} alt="" /></Link></Col>
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link aria-label="anchor" to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media52')} alt="" /></Link></Col>
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media53')} alt="" /></Link></Col>
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media62')} alt="" /></Link></Col>
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media63')} alt="" /></Link></Col>
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media64')} alt="" /></Link></Col>
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media13')} alt="" /></Link></Col>
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media19')} alt="" /></Link></Col>
                                <Col xl={4} lg={4} md={4} sm={4} className="col-4"><Link to={`${import.meta.env.BASE_URL}maincomponent/app/gallery/`} className="chat-media"><img src={ALLImages('media20')} alt="" /></Link></Col>
                            </div>
                        </div>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>
        </Fragment>
    );
};

export default Chat;