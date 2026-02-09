import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Dropdown, Form, Modal, Pagination, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import Select from 'react-select'
import { LeadStatus, LeadTags, SourceLead } from '../../../common/arreydata/Select2data';
import { LeadsData } from '../../../common/arreydata/Commondata';

const Leads = () => {

    //modal lunch

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    //Delete function

    const [data, setData] = useState(LeadsData);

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
            <Pageheader homepage='Leads' activepage='CRM' page='Leads' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                            <div className="card-title">
                                Leads<span className="badge bg-light text-default rounded ms-1 fs-12 align-middle">30</span>
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <button className="btn btn-primary btn-sm" onClick={handleShow}><i className="ri-add-line me-1 fw-medium align-middle"></i>Create Lead</button>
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
                                            <th scope="col">Email</th>
                                            <th scope="col">Phone</th>
                                            <th scope="col">Lead Status</th>
                                            <th scope="col">Company</th>
                                            <th scope="col">Lead Source</th>
                                            <th scope="col">Tags</th>
                                            <th scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map((contact) => (
                                            <tr key={contact.id} className="crm-contact">
                                                <td>
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        id={`checkboxNoLabel${contact.id}`}
                                                        value=""
                                                        aria-label="..."
                                                    />
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="lh-1">
                                                            <span className="avatar avatar-rounded avatar-sm">
                                                                <img src={contact.avatar} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="d-block fw-medium">{contact.name}</span>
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
                                                            <i className="ri-phone-line me-2 align-middle fs-14 text-muted"></i>
                                                            {contact.phone}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className="badge bg-light text-default">{contact.status}</span>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="lh-1">
                                                            <span className="avatar avatar-sm p-1 bg-light avatar-rounded">
                                                                <img src={contact.companylogo} alt="" />
                                                            </span>
                                                        </div>
                                                        <div>{contact.company}</div>
                                                    </div>
                                                </td>
                                                <td>{contact.source}</td>
                                                <td>
                                                    <div className="d-flex align-items-center flex-wrap gap-1">
                                                        {contact.labels.map((label, index) => (
                                                            <span key={index} className={`badge ${contact.id === 4 && index === 0 ? 'bg-light text-default' : contact.id === 9 && index === 1 ? 'bg-light text-default' : `bg-${contact.labelscolor[index]}-transparent`}`}>
                                                                {label}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="btn-list">
                                                        <a className="btn btn-sm btn-warning-light btn-icon">
                                                            <i className="ri-eye-line"></i>
                                                        </a>
                                                        <button className="btn btn-sm btn-info-light btn-icon">
                                                            <i className="ri-pencil-line"></i>
                                                        </button>
                                                        <button className="btn btn-sm btn-danger-light btn-icon contact-delete">
                                                            <i className="ri-delete-bin-line" onClick={() => handleDelete(contact.id)}></i>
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

            <Modal show={show} onHide={handleClose} centered={true} animation={true}>
                <Modal.Header closeButton>
                    <Modal.Title as='h6'>Create Lead</Modal.Title>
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
                        <Col xl={12}>
                            <Form.Label htmlFor="contact-name">Contact Name</Form.Label>
                            <Form.Control type="text" id="contact-name" placeholder="Contact Name" />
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
                            <Form.Label>Lead Status</Form.Label>
                            <Select options={LeadStatus} classNamePrefix="Select2" placeholder='Select Status' menuPlacement='top' />
                        </Col>
                        <Col xl={12}>
                            <Form.Label>Lead Source</Form.Label>
                            <Select options={SourceLead} classNamePrefix="Select2" placeholder='Select Source' menuPlacement='top' />
                        </Col>
                        <Col xl={12}>
                            <Form.Label>Tags</Form.Label>
                            <Select isMulti isClearable={false} options={LeadTags} classNamePrefix="Select2" menuPlacement='top' />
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

export default Leads;