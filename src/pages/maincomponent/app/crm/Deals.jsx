import { FC, Fragment, useEffect, useRef, useState, ChangeEvent } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Dropdown, Form, InputGroup, Modal, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';
import DatePicker from 'react-datepicker';

const Deals = () => {

    //React date picker functionality
    const [startDate1, setStartDate1] = useState(new Date());

    //modal lunch

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //Draggble

    const firstContainerRef = useRef(null);
    const secondContainerRef = useRef(null);
    const thirdContainerRef = useRef(null);
    const fourthContainerRef = useRef(null);
    const fifthContainerRef = useRef(null);
    const sixthContainerRef = useRef(null);
  
    const windowElement = window;
  
    useEffect(() => {
      const containers = [
        firstContainerRef.current,
        secondContainerRef.current,
        thirdContainerRef.current,
        fourthContainerRef.current,
        fifthContainerRef.current,
        sixthContainerRef.current,
      ].filter(ref => ref !== null);
  
      if (containers.length > 1) {
        windowElement.dragula(containers);
      }
    }, []);;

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
            <Pageheader homepage='Deals' activepage='CRM' page='Deals' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center flex-wrap gap-2 justify-content-between">
                                <div className="d-flex align-items-center">
                                    <span className="fw-medium fs-16 me-1">Deals</span><span className="badge bg-light text-default align-middle">16</span>
                                </div>
                                <div className="d-flex flex-wrap gap-2">
                                    <button className="btn btn-primary btn-sm" onClick={handleShow}><i className="ri-add-line me-1 fw-medium align-middle"></i>New Deal</button>
                                    <button className="btn btn-success-light btn-sm">Export As CSV</button>
                                    <Dropdown>
                                        <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-light btn-sm btn-wave waves-effect waves-light" id="dropdown-basic">
                                            Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i>
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            <Dropdown.Item href="#/action-1">Newest</Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">Date Added</Dropdown.Item>
                                            <Dropdown.Item href="#/action-3">A - Z</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xxl={2} md={4}>
                    <Card className="custom-card">
                        <Card.Body className="p-3">
                            <div className="d-flex align-items-top flex-wrap justify-content-between">
                                <div>
                                    <div className="fw-medium fs-15 lead-discovered">Leads Discovered</div>
                                    <span className=" badge bg-light text-default">24 Leads</span>
                                </div>
                                <div>
                                    <span className="text-primary fw-medium">$25,238</span>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={2} md={4}>
                    <Card className="custom-card">
                        <Card.Body className="p-3">
                            <div className="d-flex align-items-top flex-wrap justify-content-between">
                                <div>
                                    <div className="fw-medium fs-15 lead-qualified">Qualified Leads</div>
                                    <span className=" badge bg-light text-default">17 Leads</span>
                                </div>
                                <div>
                                    <span className="text-warning fw-medium">$32,453</span>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={2} md={4}>
                    <Card className="custom-card">
                        <Card.Body className="p-3">
                            <div className="d-flex align-items-top flex-wrap justify-content-between">
                                <div>
                                    <div className="fw-medium fs-15 contact-initiated">Contact Initiated</div>
                                    <span className=" badge bg-light text-default">5 Leads</span>
                                </div>
                                <div>
                                    <span className="text-success fw-medium">$13,756</span>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={2} md={4}>
                    <Card className="custom-card">
                        <Card.Body className="p-3">
                            <div className="d-flex align-items-top flex-wrap justify-content-between">
                                <div>
                                    <div className="fw-medium fs-15 need-identified">Needs Identified</div>
                                    <span className=" badge bg-light text-default">43 Leads</span>
                                </div>
                                <div>
                                    <span className="text-info fw-medium">$47,093</span>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={2} md={4}>
                    <Card className="custom-card">
                        <Card.Body className="p-3">
                            <div className="d-flex align-items-top flex-wrap justify-content-between">
                                <div>
                                    <div className="fw-medium fs-15 negotiation">Negotiation</div>
                                    <span className=" badge bg-light text-default">15 Leads</span>
                                </div>
                                <div>
                                    <span className="text-danger fw-medium">$26,146</span>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={2} md={4}>
                    <Card className="custom-card">
                        <Card.Body className="p-3">
                            <div className="d-flex align-items-top flex-wrap justify-content-between">
                                <div>
                                    <div className="fw-medium fs-15 deal-finalized">Deal Finalized</div>
                                    <span className=" badge bg-light text-default">127 Deals</span>
                                </div>
                                <div>
                                    <span className="text-secondary fw-medium">$1,74,679</span>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xxl={2} ref={firstContainerRef} id="leads-discovered">
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face12')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Service Upgrade</div>
                                </div>
                                <div>$5000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Spruko Technologies</Link>
                                </div>
                                <div className="text-muted fs-12">24,Jun 2023 - 12:45PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face5')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Product Demo</div>
                                </div>
                                <div>$50,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Acme Corporation LTD</Link>
                                </div>
                                <div className="text-muted fs-12">18,Apr 2023 - 11:22AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face15')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Website Redesign</div>
                                </div>
                                <div>$20,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Embark Technologies</Link>
                                </div>
                                <div className="text-muted fs-12">12,Jul 2023 - 10:15AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face6')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Consulting Services</div>
                                </div>
                                <div>$10,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Adam Johnson</Link>
                                </div>
                                <div className="text-muted fs-12">29,Jul 2023 - 4:45PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            
                <Col xxl={2} ref={secondContainerRef} id="leads-qualified">
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face11')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Event Sponsorship</div>
                                </div>
                                <div>$10,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Initech Info</Link>
                                </div>
                                <div className="text-muted fs-12">21,May 2023 - 10:25AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face11')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Sales Training</div>
                                </div>
                                <div>$6,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Soylent Corp</Link>
                                </div>
                                <div className="text-muted fs-12">10,May 2023 - 9:20AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face14')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Content Creation</div>
                                </div>
                                <div>$3,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Hooli Technologies</Link>
                                </div>
                                <div className="text-muted fs-12">25,Aug 2023 - 3:38PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xxl={2} ref={thirdContainerRef} id="contact-initiated">
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face3')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">E-commerce Integration</div>
                                </div>
                                <div>$12,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Spice Infotech</Link>
                                </div>
                                <div className="text-muted fs-12">15,Sep 2023 - 8:32PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face16')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Ad Campaign</div>
                                </div>
                                <div>$5,500</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Umbrella Corp</Link>
                                </div>
                                <div className="text-muted fs-12">17,Jun 2023 - 10:54AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xxl={2} ref={fourthContainerRef} id="needs-identified">
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face10')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Webinar Series</div>
                                </div>
                                <div>$9,500</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Massive Dynamic</Link>
                                </div>
                                <div className="text-muted fs-12">16,May 2023 - 11:22AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face13')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">SEO Audit</div>
                                </div>
                                <div>$3,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Logitech ecostics</Link>
                                </div>
                                <div className="text-muted fs-12">27,Apr 2023 - 5:15PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face8')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Loyalty Program</div>
                                </div>
                                <div>$12,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">Globex Corp</Link>
                                </div>
                                <div className="text-muted fs-12">26,Jul 2023 - 5:28AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face9')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">CRM Integration</div>
                                </div>
                                <div>$10,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">CrystalClear Consulting</Link>
                                </div>
                                <div className="text-muted fs-12">14,May 2023 - 11:29PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xxl={2} ref={fifthContainerRef} id="negotiation">
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face16')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Media Analytics</div>
                                </div>
                                <div>$9,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">GlobalConnect</Link>
                                </div>
                                <div className="text-muted fs-12">18,Mar 2023 - 2:32PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded bg-light">
                                            <img src={ALLImages('face21')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Lead Nurturing Strategy</div>
                                </div>
                                <div>$4,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">AlphaTech Solutions</Link>
                                </div>
                                <div className="text-muted fs-12">16,Jul 2023 - 7:53AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            PL
                                        </span>
                                    </div>
                                    <div className="fs-14">Website Maintenance</div>
                                </div>
                                <div>$7,500</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">RedRock Industries</Link>
                                </div>
                                <div className="text-muted fs-12">30,Jul 2023 - 6:30AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face2')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Newsletter Campaign</div>
                                </div>
                                <div>$2,500</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">CoreTech Solutions</Link>
                                </div>
                                <div className="text-muted fs-12">12,May 2023 - 10:22AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face17')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Graphic Design</div>
                                </div>
                                <div>$5,000</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">TechPro Services</Link>
                                </div>
                                <div className="text-muted fs-12">10,Jul 2023 - 10:15PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xxl={2} ref={sixthContainerRef} id="deal-finalized">
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face1')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">CRM Training</div>
                                </div>
                                <div>$4,200</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">BlueSky Industries</Link>
                                </div>
                                <div className="text-muted fs-12">15,May 2023 - 8:20AM</div>
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center fw-medium justify-content-between gap-1 flex-wrap">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages('face10')} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Market Research</div>
                                </div>
                                <div>$10,500</div>
                            </div>
                            <div className="deal-description">
                                <div className="my-1">
                                    <Link to="#" className="company-name">BrightStar Solutions</Link>
                                </div>
                                <div className="text-muted fs-12">28,Jun 2023 - 9:27PM</div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>

            <Modal show={show} onHide={handleClose} centered={true} animation={true}>
                <Modal.Header closeButton>
                    <Modal.Title as='h6'>New Deal</Modal.Title>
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
                            <Form.Label htmlFor="deal-name">Contact Name</Form.Label>
                            <Form.Control type="text" id="deal-name" placeholder="Contact Name" />
                        </Col>
                        <Col xl={6}>
                            <Form.Label htmlFor="deal-lead-score">Deal Value</Form.Label>
                            <Form.Control type="number" id="deal-lead-score" placeholder="Deal Value" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="company-name">Company Name</Form.Label>
                            <Form.Control type="text" id="company-name" placeholder="Company Name" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label>Last Contacted</Form.Label>
                            <Form.Group>
                                <InputGroup className='flex-nowrap deal_des'>
                                    <InputGroup.Text className='text-muted' id="basic-addon1"><i className="ri-calendar-line"></i></InputGroup.Text>
                                    <DatePicker className='form-control rounded-start-0' selected={startDate1} onChange={(date) => setStartDate1(date)} />
                                </InputGroup>
                            </Form.Group>
                        </Col>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={handleClose}>Cancel</Button>
                    <Button variant="primary">Create Deal</Button>
                </Modal.Footer>
            </Modal>
        </Fragment>
    );
};

export default Deals;