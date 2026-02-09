import { Fragment, useState } from 'react';
import ALLImages from '../../common/arreydata/Imagedata';
import { Card, Col, Dropdown, Form, InputGroup, OverlayTrigger, Pagination, Row, Tooltip } from 'react-bootstrap';
import { contactsData } from '../../common/arreydata/Commondata';

const Contact = () => {

    const [searchQuery, setSearchQuery] = useState('');

    const filteredContacts = contactsData.filter(contact =>
        contact.name.toLowerCase().startsWith(searchQuery.toLowerCase()) ||
        contact.email.toLowerCase().startsWith(searchQuery.toLowerCase()) ||
        contact.phone.toLowerCase().startsWith(searchQuery.toLowerCase())
    );

    return (
        <Fragment>
            <Row >
                <Col xl={12} >
                    <Card className="custom-card mt-4">
                        <Card.Body>
                            <div className="contact-header">
                                <div className="d-sm-flex d-block align-items-center justify-content-between">
                                    <div className="h5 fw-medium mb-0">Contacts</div>
                                    <div className="d-flex mt-sm-0 mt-2 align-items-center">
                                        <InputGroup>
                                            <Form.Control className="bg-light border-0" placeholder="Search Contact" aria-label="Search Contact" aria-describedby="search-contact-member" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                            <InputGroup.Text id="search-contact-member" className="btn btn-light border-0"><i className="ri-search-line text-muted"></i></InputGroup.Text>
                                        </InputGroup>
                                        <Dropdown className='ms-2'>
                                            <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-icon btn-primary-light btn-wave"><i className="ti ti-dots-vertical"></i></Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#/action-1">Delete All</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">Copy All</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">Move To</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                        <OverlayTrigger overlay={<Tooltip>Add Contact</Tooltip>}><button className="btn btn-icon btn-secondary-light ms-2"><i className="ri-add-line"></i></button></OverlayTrigger>

                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                {filteredContacts.length > 0 ? (
                    filteredContacts.map((contact) => (
                        <Col key={contact.id} xxl={2} xl={3} lg={3} md={4} sm={6}>
                            <Card className="custom-card text-center">
                                <Card.Body className="p-4">
                                    {contact.id === 11 || contact.id === 24 ? (
                                        <div className="avatar avatar-xl avatar-rounded bg-primary-transparent mb-3">
                                            {contact.image}
                                        </div>
                                    ) : (
                                        <div className="avatar avatar-xl avatar-rounded mb-3">
                                            <img src={ALLImages(contact.image)} alt="" className="img-thumbnail" />
                                        </div>
                                    )}
                                    <div className="mb-3">
                                        <h6 className="mb-1 fw-medium">{contact.name}</h6>
                                        <p className="mb-1 text-muted contact-mail text-truncate">{contact.email}</p>
                                        <p className="fw-medium fs-11 mb-0 text-primary">{contact.phone}</p>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-center gap-2">
                                        <button type="button" className="btn btn-sm btn-outline-light border">
                                            View Contact
                                        </button>
                                        <Dropdown>
                                            <Dropdown.Toggle as="a" variant="" className="no-caret btn btn-sm btn-icon btn-outline-light btn-wave border" id={`dropdown-basic-${contact.id}`}>
                                                <i className="ri-more-2-fill"></i>
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#/action-1"><i className="ri-share-line me-2 align-middle d-inline-block"></i>Share</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2"><i className="ri-phone-line me-2 align-middle d-inline-block"></i>Call</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3"><i className="ri-chat-2-line me-2 align-middle d-inline-block"></i>Message</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3"><i className="ri-video-chat-line me-2 align-middle d-inline-block"></i>Video Call</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-5-line me-2 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3"><i className="ri ri-heart-3-line me-2 align-middle d-inline-block"></i>Favourite</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                        <button aria-label="button" className="btn btn-sm btn-icon btn-outline-light border" type="button">
                                            <i className="ri-heart-3-fill text-danger"></i>
                                        </button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <div className="text-center mt-4">
                        <p>No data found</p>
                    </div>
                )}
                <Pagination className='justify-content-end'>
                    <Pagination.Item disabled>Previous</Pagination.Item>
                    <Pagination.Item>{1}</Pagination.Item>
                    <Pagination.Item>{2}</Pagination.Item>
                    <Pagination.Item>Next</Pagination.Item>
                </Pagination>
            </Row>
        </Fragment>
    );
};

export default Contact;