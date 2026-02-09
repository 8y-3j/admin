import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Leads_bysource_crm, Revenue_analytics_crm, Total_deals_crm } from '../../common/reusedcomponent/Chartfunctionality';
import { Badge, Card, Col, Dropdown, Form, Pagination, Row } from 'react-bootstrap';
import ALLImages from '../../common/arreydata/Imagedata';
import { WorldMap } from 'world-svg';
import { Link } from 'react-router-dom';

const Crm = () => {
    return (
        <Fragment>
            <Pageheader homepage='CRM' activepage='Dashboards' page='CRM' />
            <Row>
                <Col xxl={3} xl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between">
                                <div>
                                    <span className="avatar bg-primary-transparent svg-primary">
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none" /><path d="M12 16c-2.69 0-5.77 1.28-6 2h12c-.2-.71-3.3-2-6-2z" opacity=".3" /><circle cx="12" cy="8" opacity=".3" r="2" /><path d="M12 14c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm-6 4c.22-.72 3.31-2 6-2 2.7 0 5.8 1.29 6 2H6zm6-6c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" /></svg>
                                    </span>
                                </div>
                                <div className="flex-fill ms-3 d-flex align-items-start justify-content-between">
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                        <div>
                                            <p className="text-muted mb-3">Total Customers</p>
                                            <h4 className="mt-1">1,02,890</h4>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="text-end">
                                            <p className="mb-0 text-success">+40%</p>
                                            <span className="text-muted op-7 fs-11">this month</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between">
                                <div>
                                    <span className="avatar bg-secondary-transparent svg-secondary">
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none" /><path d="M13 17c-1.1 0-2-.9-2-2V9c0-1.1.9-2 2-2h6V5H5v14h14v-2h-6z" opacity=".3" /><path d="M21 7.28V5c0-1.1-.9-2-2-2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-2.28c.59-.35 1-.98 1-1.72V9c0-.74-.41-1.38-1-1.72zM20 9v6h-7V9h7zM5 19V5h14v2h-6c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h6v2H5z" /><circle cx="16" cy="12" r="1.5" /></svg>
                                    </span>
                                </div>
                                <div className="flex-fill ms-3 d-flex align-items-start justify-content-between">
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                        <div>
                                            <p className="text-muted mb-3">Total Revenue</p>
                                            <h4 className="mt-1">$56,562</h4>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between mt-1">
                                        <div className="text-end">
                                            <p className="mb-0 text-success">+25%</p>
                                            <span className="text-muted op-7 fs-11">this month</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between">
                                <div>
                                    <span className="avatar bg-danger-transparent svg-danger">
                                        <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><g><rect fill="none" height="24" width="24" /></g><g><g><g><path d="M7.5,4C5.57,4,4,5.57,4,7.5S5.57,11,7.5,11S11,9.43,11,7.5S9.43,4,7.5,4z M7.5,9C6.67,9,6,8.33,6,7.5S6.67,6,7.5,6 S9,6.67,9,7.5S8.33,9,7.5,9z M16.5,13c-1.93,0-3.5,1.57-3.5,3.5s1.57,3.5,3.5,3.5s3.5-1.57,3.5-3.5S18.43,13,16.5,13z M16.5,18 c-0.83,0-1.5-0.67-1.5-1.5s0.67-1.5,1.5-1.5s1.5,0.67,1.5,1.5S17.33,18,16.5,18z M5.41,20L4,18.59L18.59,4L20,5.41L5.41,20z" /></g></g></g></svg>
                                    </span>
                                </div>
                                <div className="flex-fill ms-3 d-flex align-items-start justify-content-between">
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                        <div>
                                            <p className="text-muted mb-3">Conversion Ratio</p>
                                            <h4 className="mt-1">12.08%</h4>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between mt-1">
                                        <div className="text-end">
                                            <p className="mb-0 text-danger">-12%</p>
                                            <span className="text-muted op-7 fs-11">this month</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div className="d-flex align-items-top justify-content-between">
                                <div>
                                    <span className="avatar bg-warning-transparent svg-warning">
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none" /><path d="M15 17H9v-1H5v3h14v-3h-4zM4 14h5v-3h6v3h5V9H4z" opacity=".3" /><path d="M20 7h-4V5l-2-2h-4L8 5v2H4c-1.1 0-2 .9-2 2v5c0 .75.4 1.38 1 1.73V19c0 1.11.89 2 2 2h14c1.11 0 2-.89 2-2v-3.28c.59-.35 1-.99 1-1.72V9c0-1.1-.9-2-2-2zM10 5h4v2h-4V5zm9 14H5v-3h4v1h6v-1h4v3zm-8-4v-2h2v2h-2zm9-1h-5v-3H9v3H4V9h16v5z" /></svg>
                                    </span>
                                </div>
                                <div className="flex-fill ms-3 d-flex align-items-start justify-content-between">
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                        <div>
                                            <p className="text-muted mb-3">Total Deals</p>
                                            <h4 className="mt-1">2,543</h4>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between mt-1">
                                        <div className="text-end">
                                            <p className="mb-0 text-success">+19%</p>
                                            <span className="text-muted op-7 fs-11">this month</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xxl={9} xl={8}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Revenue Analytics
                            </div>
                            <Dropdown>
                                <Dropdown.Toggle as='a' className="no-caret p-2 fs-12 text-muted" variant="" id="dropdown-basic"> View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Today</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">This Week</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Last Week</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <div className="content-wrapper">
                                <Revenue_analytics_crm />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={4}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Leads By Source
                            </div>
                            <Dropdown>
                                <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Week</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Month</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Year</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body className="p-0 overflow-hidden">
                            <div className="leads-source-chart d-flex align-items-center justify-content-center p-3 border-bottom border-block-end-dashed">
                                <Leads_bysource_crm />
                            </div>
                            <Row className="row-cols-12">
                                <div className="col-6 p-0">
                                    <div className="ps-4 py-3 pe-3 d-flex align-items-center flex-wrap justify-content-center gap-3">
                                        <div>
                                            <span className="avatar bg-primary-transparent svg-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none" /><path d="M7 4h9v14H7z" opacity=".3" /><path d="M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z" /></svg>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-muted fs-12 mb-1 d-inline-block">Mobile
                                            </span>
                                            <div><span className="fs-16">1,624</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 p-0">
                                    <div className="p-3 d-flex align-items-center flex-wrap justify-content-center gap-3">
                                        <div>
                                            <span className="avatar bg-secondary-transparent svg-secondary">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none" /><path d="M3 4h18v12H3z" opacity=".3" /><path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z" /></svg>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-muted fs-12 mb-1 d-inline-block">Desktop
                                            </span>
                                            <div><span className="fs-16">1,267</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 p-0">
                                    <div className="p-3 d-flex align-items-center flex-wrap justify-content-center gap-3">
                                        <div>
                                            <span className="avatar bg-success-transparent svg-success">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none" /><path d="M4 5h16v11H4z" opacity=".3" /><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2h-4zM4 5h16v11H4V5zm8 14c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" /></svg>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-muted fs-12 mb-1 d-inline-block">Laptop
                                            </span>
                                            <div><span className="fs-16">1,153</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 p-0">
                                    <div className="p-3 d-flex align-items-center flex-wrap justify-content-center gap-3">
                                        <div>
                                            <span className="avatar bg-danger-transparent svg-danger">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0zm0 0h24v24H0V0z" fill="none" /><path d="M4.75 3h14.5v16H4.75z" opacity=".3" /><path d="M18 0H6C4.34 0 3 1.34 3 3v18c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V3c0-1.66-1.34-3-3-3zm-4 22h-4v-1h4v1zm5.25-3H4.75V3h14.5v16z" /></svg>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-muted fs-12 mb-1 d-inline-block">Tablet
                                            </span>
                                            <div><span className="fs-16">679</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xxl={3}>
                    <Card className="custom-card customers-by-countries">
                        <Card.Header>
                            <div className="card-title">
                                Customers By Countries
                            </div>
                        </Card.Header>
                        <Card.Body>
                            {/* <WorldMap tooltip='on' landColor='var(--primary06)' hoverColor='var(--primary03)' landBorder='var(--primary-color)' tooltipBgColor='var(--custom-black)' tooltipTextColor='var(--custom-white)' onCountryClick={() => { }} /> */}
                            <WorldMap tooltip='on' landColor='var(--primary06)' hoverColor='var(--primary03)' landBorder='var(--primary-color)' tooltipBgColor='#1a1c1e' tooltipTextColor='#fff' onCountryClick={() => { }} />
                            <Row className="row-cols-12">
                                <div className="col-6 p-0">
                                    <div className="ps-4 py-3 pe-3 d-flex align-items-center justify-content-center gap-3">
                                        <div className="d-flex align-items-center">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('india')} alt="" className="rounded-1" />
                                            </span>India - 20,134
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 p-0">
                                    <div className="p-3 d-flex align-items-center justify-content-center gap-3">
                                        <div className="d-flex align-items-center">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('canada')} alt="" className="rounded-1" />
                                            </span>Canada - 16,382
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 p-0">
                                    <div className="p-3 d-flex align-items-center justify-content-center gap-3">
                                        <div className="d-flex align-items-center">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('usa')} alt="" className="rounded-1" />
                                            </span>Usa - 13,293
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6 p-0">
                                    <div className="p-3 d-flex align-items-center justify-content-center gap-3">
                                        <div className="d-flex align-items-center">
                                            <span className="avatar avatar-xs me-2">
                                                <img src={ALLImages('singapore')} alt="" className="rounded-1" />
                                            </span>Singapore - 12,635
                                        </div>
                                    </div>
                                </div>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Recent Activity
                            </div>
                            <Dropdown>
                                <Dropdown.Toggle as='a' className="no-caret p-2 fs-12 text-muted" variant="" id="dropdown-basic"> View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Today</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">This Week</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Last Week</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <div>
                                <ul className="list-unstyled mb-0 crm-recent-activity">
                                    <li className="crm-recent-activity-content">
                                        <div className="d-flex align-items-top">
                                            <div className="me-3">
                                                <span className="avatar avatar-sm">
                                                    <img src={ALLImages('face1')} alt="" />
                                                </span>
                                            </div>
                                            <div className="crm-timeline-content">
                                                <span>Update of calendar events &amp;</span><span><Link to="#" className="text-primary"> Added new events in next week.</Link></span>
                                            </div>
                                            <div className="flex-fill text-end">
                                                <span className="d-block text-muted fs-11 op-7">4:45PM</span>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="crm-recent-activity-content">
                                        <div className="d-flex align-items-top">
                                            <div className="me-3">
                                                <span className="avatar avatar-sm bg-success">
                                                    SW
                                                </span>
                                            </div>
                                            <div className="crm-timeline-content">
                                                <span>New theme for <span className="text-secondary">Spruko Website</span> completed</span>
                                                <span className="d-block fs-12 text-muted">Lorem ipsum, dolor sit amet.</span>
                                            </div>
                                            <div className="flex-fill text-end">
                                                <span className="d-block text-muted fs-11 op-7">3 hrs</span>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="crm-recent-activity-content">
                                        <div className="d-flex align-items-top">
                                            <div className="me-3">
                                                <span className="avatar avatar-sm">
                                                    <img src={ALLImages("face13")} alt="" />
                                                </span>
                                            </div>
                                            <div className="crm-timeline-content">
                                                <span>Created a <span className="text-success">New Task</span> today <span className="avatar avatar-xs bg-purple-transparent avatar-rounded ms-1"><i className="ri-add-fill text-purple fs-12"></i></span></span>
                                            </div>
                                            <div className="flex-fill text-end">
                                                <span className="d-block text-muted fs-11 op-7">22 hrs</span>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="crm-recent-activity-content">
                                        <div className="d-flex align-items-top">
                                            <div className="me-3">
                                                <span className="avatar avatar-sm">
                                                    <img src={ALLImages('face3')} alt="" />
                                                </span>
                                            </div>
                                            <div className="crm-timeline-content">
                                                <span>New member <Badge bg="pink-transparent">@andreas gurrero</Badge> added today to AI Summit.</span>
                                            </div>
                                            <div className="flex-fill text-end">
                                                <span className="d-block text-muted fs-11 op-7">Today</span>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="crm-recent-activity-content">
                                        <div className="d-flex align-items-top">
                                            <div className="me-3">
                                                <span className="avatar avatar-sm">
                                                    <img src={ALLImages('face9')} alt="" />
                                                </span>
                                            </div>
                                            <div className="crm-timeline-content">
                                                <span>32 New people joined summit.</span>
                                            </div>
                                            <div className="flex-fill text-end">
                                                <span className="d-block text-muted fs-11 op-7">22 hrs</span>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="crm-recent-activity-content">
                                        <div className="d-flex align-items-top">
                                            <div className="me-3">
                                                <span className="avatar avatar-sm bg-danger">
                                                    NT
                                                </span>
                                            </div>
                                            <div className="crm-timeline-content">
                                                <span>Neon Tarly added <span className="text-info">Robert Bright</span> to AI summit project.</span>
                                            </div>
                                            <div className="flex-fill text-end">
                                                <span className="d-block text-muted fs-11 op-7">12 hrs</span>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="crm-recent-activity-content">
                                        <div className="d-flex align-items-top">
                                            <div className="me-3">
                                                <span className="avatar avatar-sm">
                                                    <img src={ALLImages('face4')} alt="" />
                                                </span>
                                            </div>
                                            <div className="crm-timeline-content">
                                                <span>Replied to new support request <i className="ri-checkbox-circle-line text-success fs-16 align-middle"></i></span>
                                            </div>
                                            <div className="flex-fill text-end">
                                                <span className="d-block text-muted fs-11 op-7">4 hrs</span>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3}>
                    <Card className="custom-card ecommerce_sale">
                        <Card.Header>
                            <div className="card-title">Total Deals</div>
                        </Card.Header>
                        <Card.Body className="pt-0">
                            <Total_deals_crm />
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">Top Leads</div>

                            <Dropdown>
                                <Dropdown.Toggle as='a' variant="" id="dropdown-basic" className="no-caret btn btn-icon btn-sm btn-light"> <i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Week</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Month</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Year</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <ul className="list-unstyled crm-top-deals mb-0">
                                <li>
                                    <div className="d-flex align-items-center flex-wrap">
                                        <div className="me-2 lh-1">
                                            <span className="avatar avatar-rounded">
                                                <img src={ALLImages('face10')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="fs-14 d-block mb-1">Michael Jordan</span>
                                            <span className="text-muted fs-12">michael.jordan@example.com</span>
                                        </div>
                                        <div>
                                            <Badge bg="warning-transparent">Warm Leads</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center flex-wrap">
                                        <div className="me-2 lh-1">
                                            <span className="avatar avatar-rounded bg-warning-transparent">
                                                <img src={ALLImages('face6')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="fs-14 d-block mb-1">Emigo Kiaren</span>
                                            <span className="text-muted fs-12">emigo.kiaren@gmail.com</span>
                                        </div>
                                        <div>
                                            <Badge bg="info-transparent">Hot Leads</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center flex-wrap">
                                        <div className="me-2 lh-1">
                                            <span className="avatar avatar-rounded">
                                                <img src={ALLImages('face12')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="fs-14 d-block mb-1">Randy Origoan</span>
                                            <span className="text-muted fs-12">randy.origoan@gmail.com</span>
                                        </div>
                                        <div>
                                            <Badge bg="success-transparent">Cold Leads</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center flex-wrap">
                                        <div className="me-2 lh-1">
                                            <span className="avatar avatar-rounded bg-success-transparent">
                                                GP
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="fs-14 d-block mb-1">George Pieterson</span>
                                            <span className="text-muted fs-12">george.pieterson@gmail.com</span>
                                        </div>
                                        <div>
                                            <Badge bg="danger-transparent">Lost Leads</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center flex-wrap">
                                        <div className="me-2 lh-1">
                                            <span className="avatar avatar-rounded bg-primary-transparent">
                                                <img src={ALLImages('face5')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="fs-14 d-block mb-1">Kiara Advain</span>
                                            <span className="text-muted fs-12">kiaraadvain214@gmail.com</span>
                                        </div>
                                        <div>
                                            <Badge bg="secondary-transparent">New Leads</Badge>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex align-items-center flex-wrap">
                                        <div className="me-2 lh-1">
                                            <span className="avatar avatar-rounded bg-primary-transparent">
                                                <img src={ALLImages('face14')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="fs-14 d-block mb-1">Jason Momoa</span>
                                            <span className="text-muted fs-12">jsonmomoa2132@gmail.com</span>
                                        </div>
                                        <div>
                                            <Badge bg="success-transparent">Cold Leads</Badge>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Deals Statistics
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <div>
                                    <Form.Control size="sm" type="text" placeholder="Search Here" aria-label=".form-control-sm example" />
                                </div>

                                <Dropdown>
                                    <Dropdown.Toggle as='a' variant="success" className="no-caret btn btn-primary btn-sm btn-wave waves-effect waves-light" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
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
                                <table className="table text-nowrap table-hover">
                                    <thead>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel1" value="" aria-label="..." /></th>
                                            <th scope="col">Lead Name</th>
                                            <th scope="col">Category</th>
                                            <th scope="col">Email ID</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Phone</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel2" value="" aria-label="..." /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face4')} alt="img" />
                                                    </span>Mayor Kelly
                                                </div>
                                            </td>
                                            <td>Manufacture</td>
                                            <td>mayorkelly@gmail.com</td>
                                            <td>
                                                <Badge bg="info-transparent">Hot Leads</Badge>
                                            </td>
                                            <td>(555)-43556</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel13" value="" aria-label="..." defaultChecked /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face15')} alt="img" />
                                                    </span>Andrew Garfield
                                                </div>
                                            </td>
                                            <td>Development</td>
                                            <td>andrewgarfield@gmail.com</td>
                                            <td>
                                                <Badge bg="primary-transparent">New Lead</Badge>
                                            </td>
                                            <td>(555)-23526</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel4" value="" aria-label="..." /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face11')} alt="img" />
                                                    </span>Simon Cowel
                                                </div>
                                            </td>
                                            <td>Service</td>
                                            <td>simoncowel234@gmail.com</td>
                                            <td>
                                                <Badge bg="danger-transparent">Lost Lead</Badge>
                                            </td>
                                            <td>(555)-25262</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel5" value="" aria-label="..." defaultChecked /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face8')} alt="img" />
                                                    </span>Mirinda Hers
                                                </div>
                                            </td>
                                            <td>Marketing</td>
                                            <td>mirindahers@gmail.com</td>
                                            <td>
                                                <Badge bg="warning-transparent">Warm Lead</Badge>
                                            </td>
                                            <td>(555)-66955</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabel3" value="" aria-label="..." defaultChecked /></th>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-sm me-2 avatar-rounded">
                                                        <img src={ALLImages('face9')} alt="img" />
                                                    </span>Jacob Smith
                                                </div>
                                            </td>
                                            <td>Social Plataform</td>
                                            <td>jacobsmith@gmail.com</td>
                                            <td>
                                                <Badge bg="success-transparent">Cold Lead</Badge>
                                            </td>
                                            <td>(555)-14692</td>
                                            <td>
                                                <div className="hstack gap-2 fs-15">
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-success-light rounded-circle"><i className="ri-phone-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-light rounded-circle"><i className="ri-edit-line"></i></Link>
                                                    <Link aria-label="anchor" to="#" className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-danger-light rounded-circle"><i className="ri-delete-bin-line"></i></Link>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <div className="d-flex align-items-center">
                                <div>
                                    Showing 5 Entries <i className="bi bi-arrow-right ms-2"></i>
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

export default Crm;