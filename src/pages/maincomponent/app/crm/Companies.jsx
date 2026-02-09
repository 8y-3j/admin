import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Dropdown, Form, Modal, Offcanvas, Pagination, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { ComponySize, Industry } from '../../../common/arreydata/Select2data';
import Select from 'react-select'
import { crmCompanies } from '../../../common/arreydata/Commondata';
import { Link } from 'react-router-dom';


const Companies = () => {

    //MOdal lunch functionality

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //Offcanvas lunch and the onClick to chnage and apear the data in offcanvas form arrey
    const [selectedContact, setSelectedContact] = useState(null);

    const [offcanvasshow, setoffcanvasShow] = useState(false);

    const offcanvashandleClose = () => {
        setoffcanvasShow(false);
        setSelectedContact(null);
    };

    const offcanvashandleShow = (contact)=> {
        setSelectedContact(contact);
        setoffcanvasShow(true);
    };
    //Delete function
    const [data, setData] = useState(crmCompanies);

    const handleDelete = (contactId) => {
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
          const result = reader.result;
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
            <Pageheader homepage='Companies' activepage='CRM' page='Companies' />

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Companies <span className="badge bg-light text-default rounded ms-1 fs-12 align-middle">14</span>
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <button className="btn btn-primary btn-sm btn-wave" onClick={handleShow}><i className="ri-add-line me-1 fw-medium align-middle"></i>Add Company</button>
                                <button className="btn btn-success-light btn-sm btn-wave">Export As CSV</button>
                                <Dropdown>
                                    <Dropdown.Toggle as='a' className="no-caret btn btn-light btn-sm btn-wave" variant="" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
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
                                            <th scope="col">Company Name</th>
                                            <th scope="col">Email</th>
                                            <th scope="col">Phone</th>
                                            <th scope="col">Company Size</th>
                                            <th scope="col">Industry</th>
                                            <th scope="col">Key Contact</th>
                                            <th scope="col">Total Deals</th>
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
                                                            <span className="avatar avatar-sm p-1 bg-light avatar-rounded">
                                                                <img src={contact.companyLogo} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <Link to="#" onClick={() => offcanvashandleShow(contact)} role="button">{contact.companyName}</Link>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div>
                                                        <span className="d-block mb-1">
                                                            <i className="ri-mail-line me-2 align-middle fs-14 text-muted d-inline-block"></i>
                                                            {contact.email}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div>
                                                        <span className="d-block">
                                                            <i className="ri-phone-line me-2 align-middle fs-14 text-muted d-inline-block"></i>
                                                            {contact.phone}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center flex-wrap gap-1">
                                                        {contact.badges.map((badge, index) => (
                                                            <span key={index} className={contact.id == 4 || contact.id == 10 ? 'badge bg-light text-default' : `badge bg-${contact.badgeColor}-transparent`}>
                                                                {badge}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td>{contact.category}</td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="lh-1">
                                                            <span className="avatar avatar-rounded avatar-sm">
                                                                <img src={contact.manager.avatar} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="d-block fw-medium">
                                                                {contact.manager.name}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{contact.score}</td>
                                                <td>
                                                    <div className="btn-list">
                                                        <Link to="#" role="button" onClick={() => offcanvashandleShow(contact)} className="btn btn-sm btn-warning-light btn-icon" >
                                                            <i className="ri-eye-line"></i>
                                                        </Link>
                                                        <button className="btn btn-sm btn-info-light btn-icon">
                                                            <i className="ri-pencil-line"></i>
                                                        </button>
                                                        <Button variant='danger-light' size='sm' className="btn-icon contact-delete" onClick={() => handleDelete(contact.id)}>
                                                            <i className="ri-delete-bin-line"></i>
                                                        </Button>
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

            <Offcanvas show={offcanvasshow} onHide={offcanvashandleClose} placement='end' id="offcanvasExample">
                <Offcanvas.Body className="p-0">
                    {selectedContact && (
                        <Fragment>
                            <div className="d-sm-flex align-items-top p-4 border-bottom border-block-end-dashed main-profile-cover bg-primary">
                                <div>
                                    <span className="avatar avatar-xxl avatar-rounded me-3 bg-light-transparent p-2">
                                        <img src={selectedContact.companyLogo} alt="" />
                                    </span>
                                </div>
                                <div className="flex-fill main-profile-info">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <h6 className="fw-medium mb-1 text-fixed-white">{selectedContact.companyName}</h6>
                                        <Button variant='' className="btn-close crm-contact-close-btn" onClick={offcanvashandleClose}></Button>
                                    </div>
                                    <p className="mb-1 text-muted text-fixed-white op-7">{selectedContact.category}</p>
                                    <p className="fs-12 text-fixed-white mb-4 op-5">
                                        <span className="me-3"><i className="ri-building-line me-1 align-middle"></i>Georgia</span>
                                        <span><i className="ri-map-pin-line me-1 align-middle"></i>Washington D.C</span>
                                    </p>
                                    <div className="d-flex mb-0">
                                        <div className="me-4">
                                            <p className="fw-medium fs-20 text-fixed-white text-shadow mb-0">113</p>
                                            <p className="mb-0 fs-11 op-5 text-fixed-white">Deals</p>
                                        </div>
                                        <div className="me-4">
                                            <p className="fw-medium fs-20 text-fixed-white text-shadow mb-0">$12.2k</p>
                                            <p className="mb-0 fs-11 op-5 text-fixed-white">Contributions</p>
                                        </div>
                                        <div className="me-4">
                                            <p className="fw-medium fs-20 text-fixed-white text-shadow mb-0">$10.67k</p>
                                            <p className="mb-0 fs-11 op-5 text-fixed-white">Comitted</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 border-bottom border-block-end-dashed">
                                <div className="mb-0">
                                    <p className="fs-15 mb-2 fw-medium">Professional Bio :</p>
                                    <p className="text-muted op-8 mb-0">
                                        <b className="text-default">{selectedContact.companyName.split(' ')[0]}</b> {selectedContact.companyName.split(' ').pop()} is a leading technology company specializing in innovative software solutions for businesses worldwide. With a strong focus on cutting-edge technologies and a team of skilled professionals.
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
                                    <button className="btn btn-sm btn-icon btn-primary-light btn-wave waves-effect waves-light mb-0">
                                        <i className="ri-facebook-line fw-medium"></i>
                                    </button>
                                    <button className="btn btn-sm btn-icon btn-secondary-light btn-wave waves-effect waves-light mb-0">
                                        <i className="ri-twitter-x-line fw-medium"></i>
                                    </button>
                                    <button className="btn btn-sm btn-icon btn-warning-light btn-wave waves-effect waves-light mb-0">
                                        <i className="ri-instagram-line fw-medium"></i>
                                    </button>
                                    <button className="btn btn-sm btn-icon btn-success-light btn-wave waves-effect waves-light mb-0">
                                        <i className="ri-github-line fw-medium"></i>
                                    </button>
                                    <button className="btn btn-sm btn-icon btn-danger-light btn-wave waves-effect waves-light mb-0">
                                        <i className="ri-youtube-line fw-medium"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="p-4 border-bottom border-block-end-dashed d-flex align-items-center gap-3">
                                <div className="fs-14 fw-medium">Company Size:</div>
                                <div>
                                    <span className="badge bg-primary-transparent m-1">Corporate</span> - 1001+ Employees
                                </div>
                            </div>
                            <div className="p-4 d-flex align-items-center gap-3">
                                <div className="fs-14 fw-medium">
                                    Key Contact :
                                </div>
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-rounded avatar-sm">
                                            <img src={ALLImages('face2')} alt="img" />
                                        </span>
                                    </div>
                                    <div className="fw-medium">Lisa Convay</div>
                                </div>
                            </div>
                        </Fragment>
                    )}
                </Offcanvas.Body>
            </Offcanvas>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title as='h6'>Add Company</Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4">
                    <Row className="gy-3">
                        <Col xl={12}>
                            <div className="mb-0 text-center">
                                <span className="avatar avatar-xxl avatar-rounded p-2 bg-light">
                                    <img src={imageSrc || ALLImages('comppanyLogo11')} alt="" id="profile-img" />
                                    <span className="badge rounded-pill bg-primary avatar-badge">
                                        <input type="file" name="photo" className="position-absolute w-100 h-100 op-0" id="profile-change" onChange={handleFileChange}/>
                                        <i className="fe fe-camera"></i>
                                    </span>
                                </span>
                            </div>
                        </Col>
                        <Col xl={6}>
                            <Form.Label htmlFor="company-name">Company Name</Form.Label>
                            <Form.Control type="text" id="company-name" placeholder="Contact Name" />
                        </Col>
                        <Col xl={6}>
                            <Form.Label htmlFor="company-lead-score">Total Deals</Form.Label>
                            <Form.Control type="number" id="company-lead-score" placeholder="Total Deals" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="company-mail">Email</Form.Label>
                            <Form.Control type="email" id="company-mail" placeholder="Enter Email" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="company-phone">Phone No</Form.Label>
                            <Form.Control type="tel" id="company-phone" placeholder="Enter Phone Number" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="key-contact">Key Contact</Form.Label>
                            <Form.Control type="text" id="key-contact" placeholder="Contact Name" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label>Industry</Form.Label>
                            <Select options={Industry} classNamePrefix="Select2" defaultValue={Industry[0]} menuPlacement='top' />
                        </Col>
                        <Col xl={12}>
                            <Form.Label>Company Size</Form.Label>
                            <Select options={ComponySize} classNamePrefix="Select2" defaultValue={ComponySize[0]} menuPlacement='top'/>
                        </Col>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={handleClose}> Cancel </Button>
                    <Button variant="primary"> Create Contact </Button>
                </Modal.Footer>
            </Modal>

        </Fragment>
    );
};

export default Companies;