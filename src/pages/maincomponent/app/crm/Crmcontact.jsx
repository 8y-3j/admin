import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Dropdown, Form, InputGroup, Modal, Offcanvas, OverlayTrigger, Pagination, Row, Tooltip } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import Select from 'react-select'
import { CRMtags, LeadSource } from '../../../common/arreydata/Select2data';
import ALLImages from '../../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';
import { crmContact } from '../../../common/arreydata/Commondata';

const Crmcontact = () => {


    //MOdal lunch functionality

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    //React date picker functionality
    const [startDate1, setStartDate1] = useState(new Date());


    //Offcanvas lunch and the onClick to chnage and apear the data in offcanvas form arrey
    const [selectedContact, setSelectedContact] = useState(null);

    const [offcanvasshow, setoffcanvasShow] = useState(false);

    const offcanvashandleClose = () => {
        setoffcanvasShow(false);
        setSelectedContact(null);
    };

    const offcanvashandleShow = (contact) => {
        setSelectedContact(contact);
        setoffcanvasShow(true);
    };

    //Delete function

    const [data, setData] = useState(crmContact);

    const handleDelete = (contactId)=> {
        setData((prevData) => {
            const updatedCompanies = prevData.filter((contact) => contact.id !== contactId);
            return updatedCompanies;
        });
    };

    //Profile picture change

    const [imageSrc, setImageSrc] = useState('');

    const handleFileChange = (event) => {
      const file = event.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result ;
          setImageSrc(result);
        };
        if (file.type.match('image.*')) {
          reader.readAsDataURL(file);
        } else {
          event.target.value = '';
          alert('Please select a valid image.');
        }
      }
    };


    return (
        <Fragment>
            <Pageheader homepage='Contacts' activepage='CRM' page='Contacts' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                            <div className="card-title">
                                Contacts<span className="badge bg-light text-default rounded ms-1 fs-12 align-middle">28</span>
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <button className="btn btn-primary btn-sm" onClick={handleShow}><i className="ri-add-line me-1 fw-medium align-middle"></i>Create Contact</button>
                                <button className="btn btn-success-light btn-sm">Export As CSV</button>

                                <Dropdown>
                                    <Dropdown.Toggle as='a' className="no-caret btn btn-light btn-sm btn-wave waves-effect waves-light" variant="" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">Newest</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">Date Added</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">A - Z</Dropdown.Item>
                                    </Dropdown.Menu>

                                </Dropdown>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <thead>
                                        <tr>
                                            <th scope="col">
                                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" value="" aria-label="..." />
                                            </th>
                                            <th scope="col">Contact Name</th>
                                            <th scope="col">Lead Score</th>
                                            <th scope="col">Email</th>
                                            <th scope="col">Company</th>
                                            <th scope="col">Phone</th>
                                            <th scope="col">Lead Source</th>
                                            <th scope="col">Tags</th>
                                            <th scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map((contact) => (
                                            <tr key={contact.id} className="crm-contact">
                                                <td>
                                                    <input className="form-check-input" type="checkbox" id={`checkboxNoLabel${contact.id}`} value="" aria-label="..." />
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="lh-1">
                                                            <span className="avatar avatar-rounded avatar-sm">
                                                                <img src={contact.avatar} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <Link to="#" onClick={() => offcanvashandleShow(contact)}><span className="d-block fw-medium">{contact.name}</span> </Link>
                                                            <OverlayTrigger overlay={<Tooltip className='tooltip-primary'>Last Contacted</Tooltip>}><span className='d-block text-muted fs-11'><i className="ri-account-circle-line me-1 fs-13 align-middle"></i>{contact.lastContacted}</span></OverlayTrigger>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{contact.score}</td>
                                                <td>
                                                    <div>
                                                        <span className="d-block mb-1">
                                                            <i className="ri-mail-line me-2 align-middle fs-14 text-muted"></i>
                                                            {contact.email}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="lh-1">
                                                            <span className="avatar avatar-sm p-1 bg-light avatar-rounded">
                                                                <img src={contact.companyLogo} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>{contact.companyName}</div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div>
                                                        <span className="d-block">
                                                            <i className="ri-phone-line me-2 align-middle fs-14 text-muted"></i>
                                                            {contact.phone}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td>{contact.category}</td>
                                                <td>
                                                    <div className="d-flex align-items-center flex-wrap gap-1">
                                                        {contact.badges.map((badge, index) => {

                                                            let badgeClass = '';

                                                            if (contact.id === 4 && index === 0) { badgeClass = 'badge bg-light text-default'; }

                                                            else if (contact.id === 9 && index === 1) { badgeClass = 'badge bg-light text-default'; }

                                                            else { badgeClass = `badge bg-${contact.badgescolor[index] || 'primary'}-transparent`; }

                                                            return (<span key={index} className={badgeClass}>{badge}</span>);
                                                        })}
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="btn-list">
                                                        <button className="btn btn-sm btn-warning-light btn-icon" onClick={() => offcanvashandleShow(contact)}><i className="ri-eye-line"></i></button>
                                                        <button className="btn btn-sm btn-info-light btn-icon">
                                                            <i className="ri-pencil-line"></i>
                                                        </button>
                                                        <button className="btn btn-sm btn-danger-light btn-icon contact-delete" onClick={() => handleDelete(contact.id)}>
                                                            <i className="ri-delete-bin-line"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <div className="d-flex align-items-center">
                                <div>
                                    Showing 10 Entries <i className="bi bi-arrow-right ms-2 fw-medium"></i>
                                </div>
                                <div className="ms-auto">
                                    <nav aria-label="Page navigation" className="pagination-style-4">
                                        <Pagination className="mb-0">
                                            <Pagination.Item disabled>Prev</Pagination.Item>
                                            <Pagination.Item active>{1}</Pagination.Item>
                                            <Pagination.Item>{2}</Pagination.Item>
                                            <Pagination.Item>Next</Pagination.Item>
                                        </Pagination>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Offcanvas show={offcanvasshow} onHide={offcanvashandleClose} placement='end'>
                <Offcanvas.Body className="p-0">
                    {selectedContact && (
                        <Fragment>
                            <div className="d-sm-flex align-items-top p-4 border-bottom border-block-end-dashed main-profile-cover">
                                <div>
                                    <span className="avatar avatar-xxl avatar-rounded online me-3">
                                        <img src={selectedContact.avatar} alt="" />
                                    </span>
                                </div>
                                <div className="flex-fill main-profile-info">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <h6 className="fw-medium mb-1">{selectedContact.name}</h6>
                                        <Button variant='' className="btn-close " onClick={offcanvashandleClose}></Button>
                                    </div>
                                    <p className="mb-1 text-muted op-7">Chief Executive Officer (C.E.O)</p>
                                    <p className="fs-12 mb-4 op-5">
                                        <span className="me-3"><i className="ri-building-line me-1 align-middle"></i>Georgia</span>
                                        <span><i className="ri-map-pin-line me-1 align-middle"></i>Washington D.C</span>
                                    </p>
                                    <div className="d-flex mb-0">
                                        <div className="me-4">
                                            <p className="fw-bold fs-20 text-shadow mb-0">113</p>
                                            <p className="mb-0 fs-11 op-5">Deals</p>
                                        </div>
                                        <div className="me-4">
                                            <p className="fw-bold fs-20 text-shadow mb-0">$12.2k</p>
                                            <p className="mb-0 fs-11 op-5">Contributions</p>
                                        </div>
                                        <div className="me-4">
                                            <p className="fw-bold fs-20 text-shadow mb-0">$10.67k</p>
                                            <p className="mb-0 fs-11 op-5">Comitted</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 border-bottom border-block-end-dashed">
                                <div className="mb-0">
                                    <p className="fs-15 mb-2 fw-medium">Professional Bio :</p>
                                    <p className="text-muted op-8 mb-0">
                                        I am <b className="text-default">{selectedContact.name},</b> here by conclude that,i am the founder and managing director of the prestigeous company name laugh at all and acts as the cheif executieve officer of the company.
                                    </p>
                                </div>
                            </div>
                            <div className="p-4 border-bottom border-block-end-dashed">
                                <p className="fs-14 mb-2 me-4 fw-medium">Contact Information :</p>
                                <div className="">
                                    <div className="d-flex align-items-center mb-2">
                                        <div className="me-2">
                                            <span className="avatar avatar-sm avatar-rounded bg-light text-muted">
                                                <i className="ri-mail-line align-middle fs-14"></i>
                                            </span>
                                        </div>
                                        <div>
                                            {selectedContact.email}
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center mb-2">
                                        <div className="me-2">
                                            <span className="avatar avatar-sm avatar-rounded bg-light text-muted">
                                                <i className="ri-phone-line align-middle fs-14"></i>
                                            </span>
                                        </div>
                                        <div>
                                            {selectedContact.phone}
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center mb-0">
                                        <div className="me-2">
                                            <span className="avatar avatar-sm avatar-rounded bg-light text-muted">
                                                <i className="ri-map-pin-line align-middle fs-14"></i>
                                            </span>
                                        </div>
                                        <div>
                                            MIG-1-11, Monroe Street, Georgetown, Washington D.C, USA,20071
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 border-bottom border-block-end-dashed d-flex align-items-center">
                                <p className="fs-14 mb-0 me-4 fw-medium">Social Networks :</p>
                                <div className="btn-list mb-0">
                                    <button className="btn btn-sm btn-icon btn-primary-light btn-wave waves-effect waves-light mb-2">
                                        <i className="ri-facebook-line fw-medium"></i>
                                    </button>
                                    <button className="btn btn-sm btn-icon btn-secondary-light btn-wave waves-effect waves-light mb-2">
                                        <i className="ri-twitter-x-line fw-medium"></i>
                                    </button>
                                    <button className="btn btn-sm btn-icon btn-warning-light btn-wave waves-effect waves-light mb-2">
                                        <i className="ri-instagram-line fw-medium"></i>
                                    </button>
                                    <button className="btn btn-sm btn-icon btn-success-light btn-wave waves-effect waves-light mb-2">
                                        <i className="ri-github-line fw-medium"></i>
                                    </button>
                                    <button className="btn btn-sm btn-icon btn-danger-light btn-wave waves-effect waves-light mb-2">
                                        <i className="ri-youtube-line fw-medium"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="p-4 border-bottom border-block-end-dashed">
                                <p className="fs-14 mb-2 me-4 fw-medium">Tags :</p>
                                <div>
                                    <span className="badge bg-light text-muted m-1">New Lead</span>
                                    <span className="badge bg-light text-muted m-1">Others</span>
                                </div>
                            </div>
                            <div className="p-4">
                                <p className="fs-14 mb-2 fw-medium">Relationship Manager :
                                    <a className="fs-14 text-primary mb-0 float-end" href="#"><i className="ri-add-line me-1 align-middle"></i>Add Manager</a>
                                </p>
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
                                </div>
                            </div>
                        </Fragment>
                    )}
                </Offcanvas.Body>
            </Offcanvas>

            <Modal show={show} onHide={handleClose} centered={true} animation={true}>
                <Modal.Header closeButton>
                    <Modal.Title as='h6'>Create Contact</Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4">
                    <Row className="gy-3">
                        <Col xl={12}>
                            <div className="mb-0 text-center">
                                <span className="avatar avatar-xxl avatar-rounded">
                                    <img src={imageSrc || ALLImages('face9')} alt="" id="profile-img" />
                                    <span className="badge rounded-pill bg-primary avatar-badge">
                                        <input type="file" name="photo" className="position-absolute w-100 h-100 op-0" id="profile-change" onChange={handleFileChange}/>
                                        <i className="fe fe-camera"></i>
                                    </span>
                                </span>
                            </div>
                        </Col>
                        <Col xl={6}>
                            <Form.Label htmlFor="deal-title">Deal Title</Form.Label>
                            <Form.Control type="text" id="deal-title" placeholder="Deal Title" />
                        </Col>
                        <Col xl={6}>
                            <Form.Label htmlFor="contact-lead-score">Lead Score</Form.Label>
                            <Form.Control type="number" id="contact-lead-score" placeholder="Lead Score" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="contact-mail">Email</Form.Label>
                            <Form.Control type="email" id="contact-mail" placeholder="Enter Email" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="contact-phone">Phone No</Form.Label>
                            <Form.Control type="number" id="contact-phone" placeholder="Enter Phone Number" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="company-name">Company Name</Form.Label>
                            <Form.Control type="text" id="company-name" placeholder="Company Name" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label>Lead Source</Form.Label>
                            <Select options={LeadSource} classNamePrefix="Select2" defaultValue={LeadSource[0]} />
                        </Col>
                        <Col xl={6}>
                            <Form.Label>Last Contacted</Form.Label>
                            <Form.Group>
                                <InputGroup className='flex-nowrap'>
                                    <InputGroup.Text className="text-muted"> <i className="ri-calendar-line"></i> </InputGroup.Text>
                                    <DatePicker className='form-control rounded-start-0' selected={startDate1} onChange={(date) => setStartDate1(date)} />
                                </InputGroup>
                            </Form.Group>
                        </Col>
                        <Col xl={6}>
                            <Form.Label>Tags</Form.Label>
                            <Select isMulti isClearable={false} options={CRMtags} classNamePrefix="Select2" placeholder='Select Tag' menuPlacement='top' />
                        </Col>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={handleClose}>Cancel</Button>
                    <Button variant="primary">Create Contact</Button>
                </Modal.Footer>
            </Modal>
        </Fragment>
    );
};

export default Crmcontact;