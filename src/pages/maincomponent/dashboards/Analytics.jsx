import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Audience_report, Country_session, Session, Session_user } from '../../common/reusedcomponent/Chartfunctionality';
import ALLImages from '../../common/arreydata/Imagedata';
import { Visitor_channel_report } from '../../common/arreydata/Commondata';
import { Badge, Card, Col, Dropdown, Pagination, ProgressBar, Row } from 'react-bootstrap';

const Analytics = () => {
    return (
        <Fragment>
            <Pageheader homepage='Analytics' activepage='Dashboards' page='Analytics' />
            <Row>
                <Col xl={7}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        Audience Report
                                    </div>
                                    <div>
                                        <button type="button" className="btn btn-primary-light btn-wave"><i className="ri-share-forward-line me-1 align-middle d-inline-block"></i>Export</button>
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <Audience_report />
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={4} lg={4} md={4} sm={12}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <div>
                                            <div className="fs-15 mb-3">Total Users</div>
                                        </div>
                                        <div>
                                            <span className="avatar avatar-md bg-outline-primary">
                                                <i className="ri-map-pin-user-line fs-18"></i>
                                            </span>
                                        </div>
                                    </div>
                                    <div className="fs-25 d-flex align-items-end justify-content-between lh-1">18.2k<span className="text-success fs-12 ms-auto">+0.743 <i className="ti ti-trending-up ms-1"></i></span></div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={4} lg={4} md={4} sm={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <div>
                                            <div className="fs-15 mb-3">Live Visitors</div>
                                        </div>
                                        <div>
                                            <span className="avatar avatar-md bg-outline-success">
                                                <i className="ri-user-3-line fs-18"></i>
                                            </span>
                                        </div>
                                    </div>
                                    <div className="fs-25 d-flex align-items-end justify-content-between lh-1">27,142
                                        <span className="d-block text-danger fs-12">+0.59<i className="ti ti-trending-down ms-1 d-inline-flex"></i></span></div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={4} lg={4} md={4} sm={6}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Body>
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <div>
                                            <div className="fs-15 mb-3">Bounce Rate</div>
                                        </div>
                                        <div>
                                            <span className="avatar avatar-md bg-outline-warning">
                                                <i className="ri-line-chart-line fs-18"></i>
                                            </span>
                                        </div>
                                    </div>
                                    <div className="fs-25 d-flex align-items-end justify-content-between lh-1">54.7%
                                        <span className="fs-12 text-warning op-7 ms-2">+0.28<i className="ti ti-arrow-big-up-line ms-1 d-inline-flex"></i></span></div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xl={5}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">Sessions Duration By New Users</div>
                            <Dropdown>
                                <Dropdown.Toggle as='a' className="no-caret p-2 fs-12 text-muted" variant="" id="dropdown-basic">View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Download</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Import</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Export</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <Session_user />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xxl={3} xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Sessions By Device
                            </div>
                            <div>
                                <button type="button" className="btn btn-primary-light">View All</button>
                            </div>
                        </Card.Header>
                        <Card.Body className="my-2 py-4">
                            <Session />
                        </Card.Body>
                        <div className="card-footer p-0">
                            <Row className="row-cols-12 justify-content-center">
                                <div className="col pe-0 text-center">
                                    <div className="p-sm-3 p-2 ">
                                        <span className="text-muted fs-11">Mobile</span>
                                        <span className="d-block fs-16 fw-medium text-primary">68.3%</span>
                                    </div>
                                </div>
                                <div className="col px-0 text-center">
                                    <div className="p-sm-3 p-2 ">
                                        <span className="text-muted fs-11">Tablet</span>
                                        <span className="d-block fs-16 fw-medium text-info">17.68%</span>
                                    </div>
                                </div>
                                <div className="col px-0 text-center">
                                    <div className="p-sm-3 p-2 ">
                                        <span className="text-muted fs-11">Desktop</span>
                                        <span className="d-block fs-16 fw-medium text-success">10.5%</span>
                                    </div>
                                </div>
                                <div className="col ps-0 text-center">
                                    <div className="p-sm-3 p-2">
                                        <span className="text-muted fs-11">Others</span>
                                        <span className="d-block fs-16 fw-medium text-warning">5.16%</span>
                                    </div>
                                </div>
                            </Row>
                        </div>
                    </Card>
                </Col>
                <Col xxl={3} xl={12}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Traffic Sources
                            </div>
                            <Dropdown>
                                <Dropdown.Toggle as='a' className="no-caret p-2 fs-12 text-muted" variant="" id="dropdown-basic">View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Download</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Import</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Export</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table table-hover text-nowrap">
                                    <thead>
                                        <tr>
                                            <th scope="col">Browser</th>
                                            <th scope="col">Traffic</th>
                                            <th scope="col" className="text-end">Sessions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm p-2 me-2 bg-outline-primary">
                                                        <i className="ri-google-fill fs-18 text-primary"></i>
                                                    </span>
                                                    <div className="fw-medium">Google</div>
                                                </div>
                                            </td>
                                            <td>
                                                <ProgressBar variant='primary' className='progress-xs' now={78} />
                                            </td>
                                            <td className="text-end">
                                                <Badge bg="success-transparent"><i className="ri-arrow-up-s-fill me-1 text-success align-middle"></i>23,379</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm p-2 bg-outline-secondary me-2">
                                                        <i className="ri-safari-line fs-18 text-secondary"></i>
                                                    </span>
                                                    <div className="fw-medium">Safari</div>
                                                </div>
                                            </td>
                                            <td>
                                                <ProgressBar variant='secondary' className='progress-xs' now={32} />
                                            </td>
                                            <td className="text-end">
                                                <Badge bg="success-transparent"><i className="ri-arrow-up-s-fill me-1 text-success align-middle"></i>78,973</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm p-2 bg-outline-success me-2">
                                                        <i className="ri-opera-fill fs-18 text-success"></i>
                                                    </span>
                                                    <div className="fw-medium">Opera</div>
                                                </div>
                                            </td>
                                            <td>
                                                <ProgressBar variant='success' className='progress-xs' now={21} />
                                            </td>
                                            <td className="text-end">
                                                <Badge className="badge bg-danger-transparent"><i className="ri-arrow-down-s-fill me-1 text-danger align-middle"></i>12,457</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm p-2 bg-outline-info me-2">
                                                        <i className="ri-edge-fill fs-18 text-info"></i>
                                                    </span>
                                                    <div className="fw-medium">Edge</div>
                                                </div>
                                            </td>
                                            <td>
                                                <ProgressBar variant='info' className='progress-xs' now={25} />

                                            </td>
                                            <td className="text-end">
                                                <Badge bg="success-transparent"><i className="ri-arrow-up-s-fill me-1 text-success align-middle"></i>8,570</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm p-2 bg-outline-warning me-2">
                                                        <i className="ri-firefox-fill fs-18 text-warning"></i>
                                                    </span>
                                                    <div className="fw-medium">Firefox</div>
                                                </div>
                                            </td>
                                            <td>
                                                <ProgressBar variant='warning' className='progress-xs' now={35} />
                                            </td>
                                            <td className="text-end">
                                                <Badge className="badge bg-danger-transparent"><i className="ri-arrow-down-s-fill me-1 text-danger align-middle"></i>6,135</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border-bottom-0">
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm p-2 bg-outline-danger me-2">
                                                        <i className="ri-ubuntu-fill fs-18 text-danger"></i>
                                                    </span>
                                                    <div className="fw-medium">Ubuntu</div>
                                                </div>
                                            </td>
                                            <td className="border-bottom-0">

                                                <ProgressBar variant='danger' className='progress-xs' now={12} />
                                            </td>
                                            <td className="border-bottom-0 text-end">
                                                <Badge bg="success-transparent"><i className="ri-arrow-up-s-fill me-1 text-success align-middle"></i>4,789</Badge>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={6} xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Top Countries Sessions vs Bounce Rate
                            </div>

                            <Dropdown>
                                <Dropdown.Toggle as='a' className="no-caret p-2 fs-12 text-muted" variant="" id="dropdown-basic">View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Day</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Month</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Year</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <Country_session />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={3}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Visitors By Countries
                            </div>

                            <Dropdown>
                                <Dropdown.Toggle as='a' className="no-caret p-2 fs-12 text-muted" variant="" id="dropdown-basic">View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Day</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Month</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Year</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <ul className="list-unstyled mb-0 analytics-visitors-countries">
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('usa')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">United States</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">32,190</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('germany')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">Germany</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">8,798</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('mexico')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">Mexico</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">16,885</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('uae')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">Uae</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">14,885</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('argentina')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">Argentina</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">17,578</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('russia')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">Russia</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">10,118</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('china')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">China</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">6,578</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('french')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">France</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">2,345</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center">
                                        <div className="lh-1">
                                            <span className="avatar avatar-xs text-default">
                                                <img src={ALLImages('canada')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3 flex-fill lh-1">
                                            <span className="fs-14">Canada</span>
                                        </div>
                                        <div>
                                            <Badge className='mt-2' bg="primary-transparent">1,678</Badge>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={9}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Visitors By Channel Report
                            </div>
                            <div className="d-flex flex-wrap">
                                <div className="me-3 my-1">
                                    <input className="form-control form-control-sm" type="text" placeholder="Search Here" aria-label=".form-control-sm example" />
                                </div>

                                <Dropdown className="my-1">
                                    <Dropdown.Toggle as='a' className="no-caret btn btn-primary btn-sm btn-wave waves-effect waves-light" variant="" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">New</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">Popular</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">Relevant</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table table-hover text-nowrap">
                                    <thead>
                                        <tr>
                                            <th scope="col">S.No</th>
                                            <th scope="col">Channel</th>
                                            <th scope="col">Sessions</th>
                                            <th scope="col">Bounce Rate</th>
                                            <th scope="col">Avg Session Duration</th>
                                            <th scope="col">Goal Completed</th>
                                            <th scope="col">Pages Per Session</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Visitor_channel_report.map((idx) => (
                                            <tr key={idx.id}>
                                                <th scope="row">
                                                    {idx.id}
                                                </th>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <span className={`avatar avatar-sm bg-outline-${idx.color}`}>
                                                            <i className={`ri-${idx.icon} fs-15 fw-semibiold text-${idx.color}`}></i>
                                                        </span>
                                                        <span className="ms-2">
                                                            {idx.channelname}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td>{idx.session}</td>
                                                <td>{idx.Bounce_rate}</td>
                                                <td>
                                                    {idx.Avg_duration}
                                                </td>
                                                <td>
                                                    <span className={`badge bg-${idx.color}-transparent`}>{idx.goal}</span>
                                                </td>
                                                <td>
                                                    {idx.page_per_session}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <div className="d-sm-flex align-items-center">
                                <div>
                                    Showing 6 Entries <i className="bi bi-arrow-right ms-2"></i>
                                </div>
                                <div className="ms-auto">
                                    <nav aria-label="Page navigation" className="pagination-style-4">
                                        <Pagination className='mb-0'>
                                            <Pagination.Item disabled>Prev</Pagination.Item>
                                            <Pagination.Item active>{1}</Pagination.Item>
                                            <Pagination.Item>{2}</Pagination.Item>
                                            <Pagination.Item className='text-primary' disabled>Next</Pagination.Item>
                                        </Pagination>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>

        </Fragment>
    );
};

export default Analytics;