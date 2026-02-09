import { Fragment, useEffect, useState } from 'react';
import { Button, Card, Col, Dropdown, Form, InputGroup, Modal, Offcanvas, Pagination, ProgressBar, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import SimpleBar from 'simplebar-react';
import { fileManagerItems } from '../../../common/arreydata/Commondata';
import { Link } from 'react-router-dom';

const Filemanager = () => {

    //Offcanvas function

    const [offcanvasshow, setoffcanvasShow] = useState(false);

    const handleoffcanvasClose = () => setoffcanvasShow(false);
    const handleoffcanvasShow = () => setoffcanvasShow(true);

    //modal function

    const [modalshow, setmodalShow] = useState(false);
    const handlemodalClose = () => setmodalShow(false);
    const handlemodalShow = () => setmodalShow(true);

    const [modalshow1, setmodalShow1] = useState(false);
    const handlemodalClose1 = () => setmodalShow1(false);
    const handlemodalShow1 = () => setmodalShow1(true);


    const [isFoldersOpen, setIsFoldersOpen] = useState(false);
    const [isNavigationClosed, setIsNavigationClosed] = useState(false);

    const handleResize = () => {
        if (window.innerWidth > 576) {
            setIsNavigationClosed(false);
        }
    };

    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleFilesTypeClick = () => {
        if (window.innerWidth <= 575) {
            setIsFoldersOpen(true);
            setIsNavigationClosed(true);
        }
    };

    const handleCloseFolders = () => {
        setIsNavigationClosed(false);
        setIsFoldersOpen(false);
    };
    return (
        <Fragment>
            <div className="file-manager-container p-2 gap-2 d-sm-flex">
                <div className={`file-manager-navigation ${isNavigationClosed ? 'close' : ''}`}>
                    <div className="d-flex align-items-center justify-content-between w-100 p-3 border-bottom">
                        <div>
                            <h6 className="fw-medium mb-0">File Manager</h6>
                        </div>
                        <Dropdown>
                            <Dropdown.Toggle as='a' size='sm' className="no-caret btn btn-sm btn-icon btn-primary-light btn-wave waves-light"><i className="ri-settings-3-line"></i></Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">Hidden Files</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                    <div className="p-3 border-bottom">
                        <InputGroup>
                            <Form.Control className='bg-light border-0' placeholder="Search Files" aria-describedby="button-addon2" />
                            <Button variant="light" id="button-addon2"><i className="ri-search-line text-muted"></i></Button>
                        </InputGroup>
                    </div>
                    <div>
                        <SimpleBar className="files-main-nav" id="files-main-nav" autoHide={true}>
                            <ul className="list-unstyled">
                                {fileManagerItems.map((item, index) => (
                                    <li key={index} className={index === 0 ? 'active files-type' : 'files-type'} onClick={handleFilesTypeClick}>
                                        <Link to="#">
                                            <div className="d-flex align-items-center">
                                                <div className="me-2">
                                                    <i className={`fs-16 ${item.icon}`}></i>
                                                </div>
                                                <span className="flex-fill text-nowrap">{item.text}</span>
                                                {item.badge && <span className="badge bg-primary">{item.badge}</span>}
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                                <li className="mb-4">
                                    <div className="text-muted mb-2">
                                        <p className="mb-1"><span className="fw-bold fs-14">69.42GB</span> Used</p>
                                        <p className="fs-12 mb-0">58% Used - 51.04Gb free</p>
                                    </div>
                                    <ProgressBar variant='info' className='progress-xs' now={58} min={0} max={100} />
                                </li>
                                <li className="d-flex align-items-center justify-content-center">
                                    <div className="filemanager-upgrade-storage">
                                        <span>
                                            <img src={ALLImages('file2')} alt="" />
                                        </span>
                                        <div className="text-default">
                                            <span className="fs-15 fw-medium">Want to <span className="fw-bold text-success"><u>Buy</u></span> Storage?</span>
                                        </div>
                                        <div className="mt-3 d-grid">
                                            <button className="btn btn-primary-gradient">Upgrade</button>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </SimpleBar>
                    </div>
                </div>
                <div className={`file-manager-folders ${isFoldersOpen ? 'open' : ''}`}>
                    <div className="d-flex p-3 flex-wrap gap-2 align-items-center justify-content-between border-bottom">
                        <div>
                            <h6 className="fw-medium mb-0">Folders</h6>
                        </div>
                        <div className="d-flex gap-2">
                            <button id="folders-close-btn" className="d-sm-none d-block btn btn-icon btn-sm btn-danger-light" onClick={handleCloseFolders}>
                                <i className="ri-close-fill"></i>
                            </button>
                            <Button size='sm' variant='primary' className="d-flex align-items-center justify-content-center btn-wave waves-light" onClick={handlemodalShow}><i className="ri-add-circle-line align-middle me-1"></i>Create Folder</Button>
                            <Modal show={modalshow} onHide={handlemodalClose} animation centered>
                                <Modal.Header>
                                    <Modal.Title as='h6'>Create Folder</Modal.Title>
                                    <Button variant='' className="btn-close" onClick={handlemodalClose}></Button>
                                </Modal.Header>
                                <Modal.Body>
                                    <Form.Label htmlFor="create-folder1">Folder Name</Form.Label>
                                    <Form.Control type="text" id="create-folder1" placeholder="Folder Name" />
                                </Modal.Body>
                                <Modal.Footer>
                                    <Button variant="light" size='sm' className="btn-icon" onClick={handlemodalClose}><i className="ri-close-fill"></i></Button>
                                    <Button variant="success" size='sm'>Create</Button>
                                </Modal.Footer>
                            </Modal>

                            <Button size='sm' variant='outline-secondary' className="d-flex align-items-center justify-content-center btn-wave waves-light" onClick={handlemodalShow1}><i className="ri-add-circle-line align-middle me-1"></i>Create File</Button>
                            <Modal show={modalshow1} onHide={handlemodalClose1} animation centered>
                                <Modal.Header>
                                    <Modal.Title as='h6'>Create File</Modal.Title>
                                    <Button variant='' className="btn-close" onClick={handlemodalClose1}></Button>
                                </Modal.Header>
                                <Modal.Body>
                                    <Form.Label htmlFor="create-folder1">File Name</Form.Label>
                                    <Form.Control type="text" id="create-folder1" placeholder="Folder Name" />
                                </Modal.Body>
                                <Modal.Footer>
                                    <Button variant="light" size='sm' className="btn-icon" onClick={handlemodalClose1}><i className="ri-close-fill"></i></Button>
                                    <Button variant="success" size='sm'>Create</Button>
                                </Modal.Footer>
                            </Modal>
                        </div>
                    </div>
                    <div className="p-3 file-folders-container overflow-auto" id="file-folders-container">
                        <div className="d-flex mb-3 align-items-center justify-content-between">
                            <p className="mb-0 fw-medium fs-14">My Files</p>
                            <button className="btn btn-sm btn-primary-light">View All</button>
                        </div>
                        <Row className="mb-3">
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="custom-card shadow-none bg-light">
                                    <Card.Body className="p-3">
                                        <Link to="#">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <div className="file-format-icon svg-primary">
                                                    <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><path opacity="0.3" d="M19 2H5a3.009 3.009 0 0 0-3 3v8.86l3.88-3.88a3.075 3.075 0 0 1 4.24 0l2.871 2.887.888-.888a3.008 3.008 0 0 1 4.242 0L22 15.86V5a3.009 3.009 0 0 0-3-3z" /><path opacity="1" d="M10.12 9.98a3.075 3.075 0 0 0-4.24 0L2 13.86V19a3.009 3.009 0 0 0 3 3h14c.815 0 1.595-.333 2.16-.92L10.12 9.98z" /><path opacity="0.1" d="m22 15.858-3.879-3.879a3.008 3.008 0 0 0-4.242 0l-.888.888 8.165 8.209c.542-.555.845-1.3.844-2.076v-3.142z" /></svg>
                                                </div>
                                                <div>
                                                    <span className="fw-medium mb-1">
                                                        Images
                                                    </span>
                                                    <span className="fs-10 d-block text-muted text-end">
                                                        214.32MB
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="custom-card shadow-none bg-light">
                                    <Card.Body className="p-3">
                                        <Link to="#">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <div className="file-format-icon svg-secondary">
                                                    <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><path opacity="0.3" d="M14 18H5a3.003 3.003 0 0 1-3-3V9a3.003 3.003 0 0 1 3-3h9a3.003 3.003 0 0 1 3 3v6a3.003 3.003 0 0 1-3 3z" /><path opacity="1" d="M21.895 7.554a1 1 0 0 0-1.342-.449l-3.564 1.783c.001.038.01.073.011.112v6c0 .039-.01.074-.011.112l3.564 1.783A1 1 0 0 0 22 16V8a1 1 0 0 0-.105-.446z" /></svg>
                                                </div>
                                                <div>
                                                    <span className="fw-medium mb-1">
                                                        Videos
                                                    </span>
                                                    <span className="fs-10 d-block text-muted text-end">
                                                        1.45GB
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="custom-card shadow-none bg-light">
                                    <Card.Body className="p-3">
                                        <Link to="#">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <div className="file-format-icon svg-warning">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path opacity="0.3" d="m20 9-7-7H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3Z" /><path opacity="1" d="M20 9h-5a2 2 0 0 1-2-2V2zm-5 9H9a1 1 0 0 1 0-2h6a1 1 0 0 1 0 2zm0-4H9a1 1 0 0 1 0-2h6a1 1 0 0 1 0 2zm-5-4H9a1 1 0 0 1 0-2h1a1 1 0 0 1 0 2z" /></svg>
                                                </div>
                                                <div>
                                                    <span className="fw-medium mb-1">
                                                        Docs
                                                    </span>
                                                    <span className="fs-10 d-block text-muted text-end">
                                                        432.29KB
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="custom-card shadow-none bg-light">
                                    <Card.Body className="p-3">
                                        <Link to="#">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <div className="file-format-icon svg-info">
                                                    <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><path opacity="0.3" d="M6 21H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h3a3.003 3.003 0 0 1 3 3v2a3.003 3.003 0 0 1-3 3zm15 0h-3a3.003 3.003 0 0 1-3-3v-2a3.003 3.003 0 0 1 3-3h3a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" /><path opacity="1" d="M12 3C6.477 3 2 7.477 2 13v1a1 1 0 0 1 1-1h1a8 8 0 0 1 16 0h1a1 1 0 0 1 1 1v-1c0-5.523-4.477-10-10-10z" /></svg>
                                                </div>
                                                <div>
                                                    <span className="fw-medium mb-1">
                                                        Music
                                                    </span>
                                                    <span className="fs-10 d-block text-muted text-end">
                                                        289MB
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="custom-card shadow-none bg-light">
                                    <Card.Body className="p-3">
                                        <Link to="#">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <div className="file-format-icon svg-success">
                                                    <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><circle cx="12" cy="4" r="2" opacity="0.3" /><path fill="#b7d7fd" d="M12 6a1.98 1.98 0 0 1-1-.277V8a1 1 0 0 0 2 0V5.723A1.98 1.98 0 0 1 12 6z" /><path opacity="0.3" d="M17 22H7a3.003 3.003 0 0 1-3-3v-9a3.003 3.003 0 0 1 3-3h10a3.003 3.003 0 0 1 3 3v9a3.003 3.003 0 0 1-3 3z" /><path opacity="1" d="M14.97 12.243 16.28 7H7.72l1.31 5.243A1 1 0 0 0 10 13h4a1 1 0 0 0 .97-.757z" /><path fill="#b7d7fd" d="M2 18a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1zm20 0a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1z" /><circle cx="9" cy="16" r="1" opacity="1" /><circle cx="15" cy="16" r="1" opacity="1" /></svg>
                                                </div>
                                                <div>
                                                    <span className="fw-medium mb-1">
                                                        Apps
                                                    </span>
                                                    <span className="fs-10 d-block text-muted text-end">
                                                        12.56GB
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="custom-card shadow-none bg-light">
                                    <Card.Body className="p-3">
                                        <Link to="#">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <div className="file-format-icon svg-danger">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path opacity="1" d="M15.707 13.293a1 1 0 0 0-1.414 0L13 14.586V3a1 1 0 0 0-2 0v11.586l-1.293-1.293a1 1 0 0 0-1.414 1.414l3 3a1 1 0 0 0 1.414 0l3-3a1 1 0 0 0 0-1.414Z" /><path opacity="0.3" d="M18 9h-5v5.586l1.293-1.293a1 1 0 0 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0l-3-3a1 1 0 0 1 1.414-1.414L11 14.586V9H6a3.003 3.003 0 0 0-3 3v7a3.003 3.003 0 0 0 3 3h12a3.003 3.003 0 0 0 3-3v-7a3.003 3.003 0 0 0-3-3Z" /></svg>
                                                </div>
                                                <div>
                                                    <span className="fw-medium mb-1">
                                                        Downloads
                                                    </span>
                                                    <span className="fs-10 d-block text-muted text-end">
                                                        3.12GB
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="custom-card shadow-none bg-light">
                                    <Card.Body className="p-3">
                                        <Link to="#">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <div className="file-format-icon svg-purple">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path opacity="0.3" d="M17 21H7a3.003 3.003 0 0 1-3-3V8a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v10a3.003 3.003 0 0 1-3 3Z" /><path opacity="1" d="M19 9H5a3 3 0 0 1 0-6h14a3 3 0 0 1 0 6zm-5 4h-4a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2z" /></svg>
                                                </div>
                                                <div>
                                                    <span className="fw-medium mb-1">
                                                        Archives
                                                    </span>
                                                    <span className="fs-10 d-block text-muted text-end">
                                                        28.5MB
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="custom-card shadow-none bg-light">
                                    <Card.Body className="p-3">
                                        <Link to="#">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <div className="file-format-icon svg-pink">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="9" height="9" x="2" y="2" opacity="1" rx="1" /><rect width="9" height="9" x="2" y="13" opacity="0.3" rx="1" /><rect width="9" height="9" x="13" y="2" opacity="0.3" rx="1" /><rect width="9" height="9" x="13" y="13" opacity="0.3" rx="1" /></svg>
                                                </div>
                                                <div>
                                                    <span className="fw-medium mb-1">
                                                        More
                                                    </span>
                                                    <span className="fs-10 d-block text-muted text-end">
                                                        32GB
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                        <div className="d-flex mb-3 align-items-center justify-content-between">
                            <p className="mb-0 fw-medium fs-14">Folders</p>
                            <button className="btn btn-sm btn-primary-light">View All</button>
                        </div>
                        <Row className="mb-3">
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="border custom-card shadow-none">
                                    <Card.Body className="bg-primary-transparent">
                                        <div className="mb-4 folder-svg-container d-flex flex-wrap justify-content-between align-items-top">
                                            <div className="svg-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 24 24"><path opacity="1" d="M19.97586,10V9a3,3,0,0,0-3-3H10.69678l-.31622-.94868A3,3,0,0,0,7.53451,3H3.97586a3,3,0,0,0-3,3V19a2,2,0,0,0,2,2H3.3067a2,2,0,0,0,1.96774-1.64223l1.40283-7.71554A2,2,0,0,1,8.645,10Z" /><path opacity="0.3" d="M22.02386,10H8.645a2,2,0,0,0-1.96777,1.64221L5.27441,19.35773A2,2,0,0,1,3.3067,21H19.55292a2,2,0,0,0,1.96771-1.64227l1.48712-8.17884A1,1,0,0,0,22.02386,10Z" /></svg>
                                            </div>
                                            <div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' variant='' className="no-caret btn btn-sm btn-icon btn-wave waves-light btn-primary"><i className="ri-more-2-fill"></i></Dropdown.Toggle>
                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Rename</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Hide Folder</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </div>
                                        <p className="fs-14 fw-medium mb-1 lh-1">
                                            <Link to="#">Images</Link>
                                        </p>
                                        <div className="d-flex align-items-center justify-content-between flex-wrap">
                                            <div>
                                                <span className="text-muted fs-12">
                                                    246 Files
                                                </span>
                                            </div>
                                            <div>
                                                <span className="text-default fw-medium">
                                                    214.32MB
                                                </span>
                                            </div>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="border custom-card shadow-none">
                                    <Card.Body>
                                        <div className="mb-4 folder-svg-container d-flex flex-wrap justify-content-between align-items-top">
                                            <div className="svg-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 24 24"><path opacity="1" d="M19.97586,10V9a3,3,0,0,0-3-3H10.69678l-.31622-.94868A3,3,0,0,0,7.53451,3H3.97586a3,3,0,0,0-3,3V19a2,2,0,0,0,2,2H3.3067a2,2,0,0,0,1.96774-1.64223l1.40283-7.71554A2,2,0,0,1,8.645,10Z" /><path opacity="0.3" d="M22.02386,10H8.645a2,2,0,0,0-1.96777,1.64221L5.27441,19.35773A2,2,0,0,1,3.3067,21H19.55292a2,2,0,0,0,1.96771-1.64227l1.48712-8.17884A1,1,0,0,0,22.02386,10Z" /></svg>
                                            </div>
                                            <div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' variant='' className="no-caret btn btn-sm btn-icon btn-wave waves-light btn-primary-transparent"><i className="ri-more-2-fill"></i></Dropdown.Toggle>
                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Rename</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Hide Folder</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </div>
                                        <p className="fs-14 fw-medium mb-1 lh-1">
                                            <Link to="#">Docs</Link>
                                        </p>
                                        <div className="d-flex align-items-center justify-content-between flex-wrap">
                                            <div>
                                                <span className="text-muted fs-12">
                                                    17 Files
                                                </span>
                                            </div>
                                            <div>
                                                <span className="text-default fw-medium">
                                                    432.39KB
                                                </span>
                                            </div>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="border custom-card shadow-none">
                                    <Card.Body>
                                        <div className="mb-4 folder-svg-container d-flex flex-wrap justify-content-between align-items-top">
                                            <div className="svg-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 24 24"><path opacity="1" d="M19.97586,10V9a3,3,0,0,0-3-3H10.69678l-.31622-.94868A3,3,0,0,0,7.53451,3H3.97586a3,3,0,0,0-3,3V19a2,2,0,0,0,2,2H3.3067a2,2,0,0,0,1.96774-1.64223l1.40283-7.71554A2,2,0,0,1,8.645,10Z" /><path opacity="0.3" d="M22.02386,10H8.645a2,2,0,0,0-1.96777,1.64221L5.27441,19.35773A2,2,0,0,1,3.3067,21H19.55292a2,2,0,0,0,1.96771-1.64227l1.48712-8.17884A1,1,0,0,0,22.02386,10Z" /></svg>
                                            </div>
                                            <div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' variant='' className="no-caret btn btn-sm btn-icon btn-wave waves-light btn-primary-transparent"><i className="ri-more-2-fill"></i></Dropdown.Toggle>
                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Rename</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Hide Folder</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </div>
                                        <p className="fs-14 fw-medium mb-1 lh-1">
                                            <Link to="#">Downloads</Link>
                                        </p>
                                        <div className="d-flex align-items-center justify-content-between flex-wrap">
                                            <div>
                                                <span className="text-muted fs-12">
                                                    437 Files
                                                </span>
                                            </div>
                                            <div>
                                                <span className="text-default fw-medium">
                                                    3.12GB
                                                </span>
                                            </div>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col xxl={3} xl={6} lg={6} md={6}>
                                <Card className="border custom-card shadow-none">
                                    <Card.Body>
                                        <div className="mb-4 folder-svg-container d-flex flex-wrap justify-content-between align-items-top">
                                            <div className="svg-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 24 24"><path opacity="1" d="M19.97586,10V9a3,3,0,0,0-3-3H10.69678l-.31622-.94868A3,3,0,0,0,7.53451,3H3.97586a3,3,0,0,0-3,3V19a2,2,0,0,0,2,2H3.3067a2,2,0,0,0,1.96774-1.64223l1.40283-7.71554A2,2,0,0,1,8.645,10Z" /><path opacity="0.3" d="M22.02386,10H8.645a2,2,0,0,0-1.96777,1.64221L5.27441,19.35773A2,2,0,0,1,3.3067,21H19.55292a2,2,0,0,0,1.96771-1.64227l1.48712-8.17884A1,1,0,0,0,22.02386,10Z" /></svg>
                                            </div>
                                            <div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' variant='' className="no-caret btn btn-sm btn-icon btn-wave waves-light btn-primary-transparent"><i className="ri-more-2-fill"></i></Dropdown.Toggle>
                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Rename</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Hide Folder</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </div>
                                        <p className="fs-14 fw-medium mb-1 lh-1">
                                            <Link to="#">Apps</Link>
                                        </p>
                                        <div className="d-flex align-items-center justify-content-between flex-wrap">
                                            <div>
                                                <span className="text-muted fs-12">
                                                    165 Files
                                                </span>
                                            </div>
                                            <div>
                                                <span className="text-default fw-medium">
                                                    12.56GB
                                                </span>
                                            </div>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                        <div className="d-flex mb-3 align-items-center justify-content-between">
                            <p className="mb-0 fw-medium fs-14">Recents</p>
                            <button className="btn btn-sm btn-primary-light">View All</button>
                        </div>
                        <Row>
                            <Col xl={12}>
                                <div className="table-responsive border border-bottom-0">
                                    <table className="table text-nowrap table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">File Name</th>
                                                <th scope="col">Category</th>
                                                <th scope="col">Size</th>
                                                <th scope="col">Date Modified</th>
                                                <th scope="col">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="files-list">
                                            <tr>
                                                <th scope="row">
                                                    <div className="d-flex align-items-center">
                                                        <div className="me-2">
                                                            <span className="avatar avatar-xs">
                                                                <img src={ALLImages('file1')} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <Link to="#" onClick={handleoffcanvasShow}>VID-00292312-SPK823.mp4</Link>
                                                        </div>
                                                    </div>
                                                </th>
                                                <td>Videos</td>
                                                <td>87MB</td>
                                                <td>22,Nov 2023</td>
                                                <td>
                                                    <div className="hstack gap-2 fs-15">
                                                        <Link to="#" className="btn btn-icon btn-sm btn-info-light rounded-pill"><i className="ri-eye-line"></i></Link>
                                                        <Link to="#" className="btn btn-icon btn-sm btn-danger-light rounded-pill"><i className="ri-delete-bin-line"></i></Link>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th scope="row">
                                                    <div className="d-flex align-items-center">
                                                        <div className="me-2">
                                                            <span className="avatar avatar-xs">
                                                                <img src={ALLImages('file1')} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <Link to="#" onClick={handleoffcanvasShow}>IMG-09123878-SPK734.jpeg</Link>
                                                        </div>
                                                    </div>
                                                </th>
                                                <td>Images</td>
                                                <td>1.35MB</td>
                                                <td>25,Nov 2023</td>
                                                <td>
                                                    <div className="hstack gap-2 fs-15">
                                                        <Link to="#" className="btn btn-icon btn-sm btn-info-light rounded-pill"><i className="ri-eye-line"></i></Link>
                                                        <Link to="#" className="btn btn-icon btn-sm btn-danger-light rounded-pill"><i className="ri-delete-bin-line"></i></Link>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr className="table-active">
                                                <th scope="row">
                                                    <div className="d-flex align-items-center">
                                                        <div className="me-2">
                                                            <span className="avatar avatar-xs">
                                                                <img src={ALLImages('file1')} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <Link to="#" onClick={handleoffcanvasShow}>AMB-2012.zip</Link>
                                                        </div>
                                                    </div>
                                                </th>
                                                <td>Archives</td>
                                                <td>422KB</td>
                                                <td>23,Nov 2023</td>
                                                <td>
                                                    <div className="hstack gap-2 fs-15">
                                                        <Link to="#" className="btn btn-icon btn-sm btn-info-light rounded-pill"><i className="ri-eye-line"></i></Link>
                                                        <Link to="#" className="btn btn-icon btn-sm btn-danger-light rounded-pill"><i className="ri-delete-bin-line"></i></Link>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th scope="row">
                                                    <div className="d-flex align-items-center">
                                                        <div className="me-2">
                                                            <span className="avatar avatar-xs">
                                                                <img src={ALLImages('file1')} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <Link to="#" onClick={handleoffcanvasShow}>AUD-1002-2012.mp3</Link>
                                                        </div>
                                                    </div>
                                                </th>
                                                <td>Archives</td>
                                                <td>422KB</td>
                                                <td>23,Nov 2023</td>
                                                <td>
                                                    <div className="hstack gap-2 fs-15">
                                                        <Link to="#" className="btn btn-icon btn-sm btn-info-light rounded-pill"><i className="ri-eye-line"></i></Link>
                                                        <Link to="#" className="btn btn-icon btn-sm btn-danger-light rounded-pill"><i className="ri-delete-bin-line"></i></Link>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th scope="row">
                                                    <div className="d-flex align-items-center">
                                                        <div className="me-2">
                                                            <span className="avatar avatar-xs">
                                                                <img src={ALLImages('file1')} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <Link to="#" onClick={handleoffcanvasShow}>Document-02.pdf</Link>
                                                        </div>
                                                    </div>
                                                </th>
                                                <td>Documents</td>
                                                <td>1.69MB</td>
                                                <td>2,Dec 2023</td>
                                                <td>
                                                    <div className="hstack gap-2 fs-15">
                                                        <Link to="#" className="btn btn-icon btn-sm btn-info-light rounded-pill"><i className="ri-eye-line"></i></Link>
                                                        <Link to="#" className="btn btn-icon btn-sm btn-danger-light rounded-pill"><i className="ri-delete-bin-line"></i></Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                        <tfoot>
                                            <tr>
                                                <td colSpan={5}>
                                                    <nav aria-label="Page navigation">
                                                        <Pagination className="justify-content-end mb-0">
                                                            <Pagination.Item disabled>Previous</Pagination.Item>
                                                            <Pagination.Item>{1}</Pagination.Item>
                                                            <Pagination.Item>{2}</Pagination.Item>
                                                            <Pagination.Item>Next</Pagination.Item>
                                                        </Pagination>
                                                    </nav>
                                                </td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </div>
            </div>

            <Offcanvas placement='end' show={offcanvasshow} onHide={handleoffcanvasClose} backdrop="static">
                <Offcanvas.Body className="p-0">
                    <div className="selected-file-details">
                        <div className="d-flex p-3 align-items-center justify-content-between border-bottom">
                            <div>
                                <h6 className="fw-medium mb-0">File Details</h6>
                            </div>
                            <div className="d-flex align-items-center">
                                <Dropdown className='me-1'>
                                    <Dropdown.Toggle variant="primary-light" as='a' className="no-caret btn btn-sm btn-icon btn-wave waves-light waves-effect waves-light"><i className="ri-more-2-fill"></i></Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">Share</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">Copy</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">Move</Dropdown.Item>
                                        <Dropdown.Item href="#/action-4">Delete</Dropdown.Item>
                                        <Dropdown.Item href="#/action-5">Raname</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                                <Button variant='outline-light' size='sm' className="btn-icon border" onClick={handleoffcanvasClose}><i className="ri-close-line"></i></Button>
                            </div>
                        </div>
                        <SimpleBar className="filemanager-file-details" id="filemanager-file-details" autoHide={true}>
                            <div className="p-3 text-center border-bottom border-block-end-dashed">
                                <div className="file-details mb-3">
                                    <img src={ALLImages('file3')} alt="" />
                                </div>
                                <div>
                                    <p className="mb-0 fw-medium fs-16">AMB-2012.zip</p>
                                    <p className="mb-0 text-muted fs-10">422KB | 23,Nov 2023</p>
                                </div>
                            </div>
                            <div className="p-3 border-bottom border-block-end-dashed">
                                <ul className="list-group">
                                    <li className="list-group-item">
                                        <div>
                                            <span className="fw-medium">File Format : </span><span className="fs-12 text-muted">zip</span>
                                        </div>
                                    </li>
                                    <li className="list-group-item">
                                        <div>
                                            <p className="fw-medium mb-0">File Description : </p>
                                            <span className="fs-12 text-muted">This file contains 3 folder UDON.main & UDON.premium & UDON.featured and 42 images and layout styles are added in this update.</span>
                                        </div>
                                    </li>
                                    <li className="list-group-item">
                                        <p className="fw-medium mb-0">File Location : </p>
                                        <span className="fs-12 text-muted">Device/Storage/Archives/AMB-2012.zip</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="p-3 border-bottom border-block-end-dashed">
                                <p className="mb-1 fw-medium fs-14">Downloaded from :</p>
                                <Link className="text-primary fw-medium text-break" to="https://themeforest.net/user/spruko/portfolio" target="_blank">
                                    <u>https://themeforest.net/user/spruko/portfolio</u>
                                </Link>
                            </div>
                            <div className="p-3">
                                <p className="mb-2 fw-medium fs-14">Shared With :</p>
                                <div className="d-flex align-items-center p-2 mb-1">
                                    <span className="avatar avatar-sm me-2">
                                        <img src={ALLImages('face1')} alt="" />
                                    </span>
                                    <span className="fw-medium flex-fill">Akira Susan</span>
                                    <span className="badge bg-success-transparent fw-normal">28,Nov 2023</span>
                                </div>
                                <div className="d-flex align-items-center p-2 mb-1">
                                    <span className="avatar avatar-sm me-2">
                                        <img src={ALLImages('face15')} alt="" />
                                    </span>
                                    <span className="fw-medium flex-fill">Khalid Ahmad</span>
                                    <span className="badge bg-success-transparent fw-normal">16,Oct 2023</span>
                                </div>
                                <div className="d-flex align-items-center p-2 mb-1">
                                    <span className="avatar avatar-sm me-2">
                                        <img src={ALLImages('face8')} alt="" />
                                    </span>
                                    <span className="fw-medium flex-fill">Jeremiah Jackson</span>
                                    <span className="badge bg-success-transparent fw-normal">05,Dec 2023</span>
                                </div>
                                <div className="d-flex align-items-center p-2">
                                    <span className="avatar avatar-sm me-2">
                                        <img src={ALLImages('face13')} alt="" />
                                    </span>
                                    <span className="fw-medium flex-fill">Brigo Jhonson</span>
                                    <span className="badge bg-success-transparent fw-normal">13,Nov 2023</span>
                                </div>
                            </div>
                        </SimpleBar>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>
        </Fragment>
    );
};

export default Filemanager;