import { Fragment } from 'react';
import Pageheader from '../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, Nav, Row } from 'react-bootstrap';
import { BtcCoin, Budget_chart, DshCoin, EthCoin, GlmCoin, Net_profit, Orders, Report, Revenue_chart, Sales_Statistics, SessionsByDevice, Total_Revenue, Views } from '../common/reusedcomponent/Chartfunctionality';
import { WorldMap } from 'world-svg';
import ALLImages from '../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';

const Widget = () => {
  return (
    <Fragment>
      <Pageheader homepage='Widgets' activepage='Widgets' page='Widgets' />
      <Row>
        <Col xl={3}>
          <Card className="custom-card ecommerce_sale">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div className="avatar bg-primary-transparent svg-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" className="" viewBox="0 0 24 24" width="24" height="24"><path fill="none" d="M0 0h24v24H0z" /><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-3.5-6H14a.5.5 0 1 0 0-1h-4a2.5 2.5 0 1 1 0-5h1V6h2v2h2.5v2H10a.5.5 0 1 0 0 1h4a2.5 2.5 0 1 1 0 5h-1v2h-2v-2H8.5v-2z" /></svg>
                </div>
                <div>
                  <Revenue_chart />
                </div>
              </div>
              <div className="mt-3">
                <p className="text-muted mb-1">Total Balance</p>
                <h4 className="fw-medium mb-0">$3,425.00</h4>
              </div>
            </Card.Body>
          </Card>
          <Card className="custom-card ecommerce_sale">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div className="avatar bg-info-transparent svg-info">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="none" d="M0 0H24V24H0z" /><path d="M5 3v16h16v2H3V3h2zm15.293 3.293l1.414 1.414L16 13.414l-3-2.999-4.293 4.292-1.414-1.414L13 7.586l3 2.999 4.293-4.292z" /></svg>
                </div>
                <div>
                  <Net_profit />
                </div>
              </div>
              <div className="mt-3">
                <p className="text-muted mb-1">Total Spending</p>
                <h4 className="fw-medium mb-0">$2,423.00</h4>
              </div>
            </Card.Body>
          </Card>
          <Card className="custom-card ecommerce_sale">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div className="avatar bg-danger-transparent svg-danger">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="none" d="M0 0h24v24H0z" /><path d="M2 20h20v2H2v-2zm2-8h2v7H4v-7zm5 0h2v7H9v-7zm4 0h2v7h-2v-7zm5 0h2v7h-2v-7zM2 7l10-5 10 5v4H2V7zm2 1.236V9h16v-.764l-8-4-8 4zM12 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" /></svg>
                </div>
                <div>
                  <Orders />
                </div>
              </div>
              <div className="mt-3">
                <p className="text-muted mb-1">Total Saved</p>
                <h4 className="fw-medium mb-0">$5,125.00</h4>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={6}>
          <Card className="custom-card ecommerce_sale">
            <Card.Header className="justify-content-between">
              <div className="card-title">
                Sales statistics
              </div>
              <Link className="fw-medium link-primary text-decoration-underline" to="#">Advanced Report</Link>
            </Card.Header>
            <Card.Body>
              <Sales_Statistics />
            </Card.Body>
          </Card>
        </Col>
        <Col xl={3}>
          <Card className="custom-card overflow-hidden">
            <Card.Header>
              <div className="card-title">
                Budget
              </div>
            </Card.Header>
            <Card.Body className="p-0 pb-xl-5 position-relative">
              <div className="p-3 border-bottom border-block-end-dashed">
                <div className="d-flex justify-content-between">
                  <div>Profit</div>
                  <div className="fs-15">$4567.34</div>
                </div>
                <div className="d-flex justify-content-between">
                  <div className="text-muted">$1870.01 of $2,305.54</div>
                  <div className="fw-medium">Over</div>
                </div>
              </div>
              <div className="p-3 border-bottom border-block-end-dashed">
                <div className="d-flex justify-content-between">
                  <div>Profit</div>
                  <div className="fs-15">$2668.3435</div>
                </div>
                <div className="d-flex justify-content-between gap-1">
                  <div className="text-muted">$44860.00 of $12,525.10</div>
                  <div className="fw-medium">Over</div>
                </div>
              </div>
              <div className="p-3 mb-2">
                <div className="d-flex">
                  <div className="bg-primary svg-white avatar avatar-rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24"
                      height="24">
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path
                        d="M12 2a6 6 0 0 1 6 6v1h4v2h-1.167l-.757 9.083a1 1 0 0 1-.996.917H4.92a1 1 0 0 1-.996-.917L3.166 11H2V9h4V8a6 6 0 0 1 6-6zm6.826 9H5.173l.667 8h12.319l.667-8zM13 13v4h-2v-4h2zm-4 0v4H7v-4h2zm8 0v4h-2v-4h2zm-5-9a4 4 0 0 0-3.995 3.8L8 8v1h8V8a4 4 0 0 0-3.8-3.995L12 4z" />
                    </svg>
                  </div>
                  <div className="ms-3 my-auto">
                    <div className="fw-medium ">Groceries</div>
                    <p className="text-muted fs-13 ">Food & Dinning</p>
                  </div>
                  <div className="ms-auto">
                    <div className="fw-medium text-success fs-15">$2600.00</div>
                    <div className="text-muted fs-12 text-end">Available</div>
                  </div>
                </div>
                <div className="d-flex pt-2">
                  <div className="bg-secondary svg-white avatar avatar-rounded">
                    <svg xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24" width="24" height="24">
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path
                        d="M4 6.414L.757 3.172l1.415-1.415L5.414 5h15.242a1 1 0 0 1 .958 1.287l-2.4 8a1 1 0 0 1-.958.713H6v2h11v2H5a1 1 0 0 1-1-1V6.414zM6 7v6h11.512l1.8-6H6zm-.5 16a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm12 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
                    </svg>
                  </div>
                  <div className="ms-3 my-auto">
                    <div className="fw-medium ">Shoping</div>
                    <p className="text-muted fs-13 ">styles & passion</p>
                  </div>
                  <div className="ms-auto">
                    <div className="fw-medium text-success fs-15">$3650.00</div>
                    <div className="text-muted fs-12 text-end">Available</div>
                  </div>
                </div>
                <div className="d-flex pt-2">
                  <div className="svg-white bg-danger svg-white avatar avatar-rounded">
                    <svg xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24" width="24" height="24">
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path
                        d="M18.159 10A6.002 6.002 0 0 0 6.84 10H18.16zM6.583 13a6.002 6.002 0 0 0 11.08 2.057h3.304A9.003 9.003 0 0 1 8.612 20.12c-2.744 1.491-5.113 1.8-6.422.491-1.344-1.34-.628-4.851 1.313-8.373a23.624 23.624 0 0 1 2.499-3.665c.359-.433.735-.852 1.125-1.252-.275.055-1.88.851-3.412 2.714a9.004 9.004 0 0 1 9.468-7.009c3.095-1.402 5.974-1.726 7.192-.51 1.125 1.123 1.062 2.995.125 5.242-.01.021-.018.043-.027.064A8.96 8.96 0 0 1 21.5 12c0 .338-.019.672-.055 1H6.583zm1.422 6.799a9.03 9.03 0 0 1-3.972-4.742c-1.161 2.282-1.46 4.19-.469 5.18.813.812 2.438.624 4.438-.436l.003-.002zM20.172 7.292a8.19 8.19 0 0 1 .015-.034c.75-1.622.813-2.994.125-3.806-.869-.868-2.54-.75-4.522.168a9.032 9.032 0 0 1 4.382 3.672z" />
                    </svg>
                  </div>
                  <div className="ms-3 my-auto">
                    <div className="fw-medium ">Browser</div>
                    <p className="text-muted fs-13 ">Bills</p>
                  </div>
                  <div className="ms-auto">
                    <div className="fw-medium text-success fs-15">$8520.00</div>
                    <div className="text-muted fs-12 text-end">Available</div>
                  </div>
                </div>
              </div>
              <Budget_chart />
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col xxl={3} sm={6}>
          <Card className="custom-card">
            <Card.Body>
              <div className="d-flex align-items-top justify-content-between mb-4">
                <div className="flex-fill d-flex align-items-top">
                  <div className="me-2">
                    <span className="avatar avatar-md text-primary border bg-light"><i className="ti ti-users fs-18"></i></span>
                  </div>
                  <div className="flex-fill">
                    <p className="fw-medium fs-14 mb-0">Total Candidates</p>
                    <p className="mb-0 text-muted fs-12 op-7">Magna sit elitr kasd consetetur.</p>
                  </div>
                </div>
                <div>
                  <Dropdown>
                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                      <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                      <Dropdown.Item href="#/action-3">Something else Here</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="d-flex align-items-center mb-0">
                <p className="mb-0 fs-20 fw-medium">2,460</p>
                <span className="text-muted ms-2"><i className="ti ti-trending-up align-middle text-success me-1 d-inline-block"></i>2.5%</span>
              </div>
              <div className="d-flex align-items-center">
                <div className="flex-fill">
                  <div className="progress progress-xs">
                    <div className="progress-bar bg-primary" role="progressbar" style={{ width: "14%" }} aria-valuenow={15} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <div className="ms-3">
                  <span className="fs-12 text-muted">14% Target</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xxl={3} sm={6}>
          <Card className="custom-card">
            <Card.Body>
              <div className="d-flex align-items-top justify-content-between mb-4">
                <div className="flex-fill d-flex align-items-top">
                  <div className="me-2">
                    <span className="avatar avatar-md text-secondary border bg-light"><i className="ti ti-user-circle fs-18"></i></span>
                  </div>
                  <div className="flex-fill">
                    <p className="fw-medium fs-14 mb-0">Recruiters</p>
                    <p className="mb-0 text-muted fs-12 op-7">Elitr at gubergren sit sed.</p>
                  </div>
                </div>
                <div>
                  <Dropdown>
                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                      <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                      <Dropdown.Item href="#/action-3">Something else Here</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="d-flex align-items-center mb-0">
                <p className="mb-0 fs-20 fw-medium">7,539</p>
                <span className="text-muted ms-2"><i className="ti ti-trending-up align-middle text-success me-1 d-inline-block"></i>3.1%</span>
              </div>
              <div className="d-flex align-items-center">
                <div className="flex-fill">
                  <div className="progress progress-xs">
                    <div className="progress-bar bg-secondary" role="progressbar" style={{ width: "55%" }} aria-valuenow={55} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <div className="ms-3">
                  <span className="fs-12 text-muted">55% Target</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xxl={3} sm={6}>
          <Card className="custom-card">
            <Card.Body>
              <div className="d-flex align-items-top justify-content-between mb-4">
                <div className="flex-fill d-flex align-items-top">
                  <div className="me-2">
                    <span className="avatar avatar-md text-success border bg-light"><i className="ti ti-view-360 fs-18"></i></span>
                  </div>
                  <div className="flex-fill">
                    <p className="fw-medium fs-14 mb-0">Page Views</p>
                    <p className="mb-0 text-muted fs-12 op-7">Sed duo ut sanctus gubergren.</p>
                  </div>
                </div>
                <div>
                  <Dropdown>
                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                      <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                      <Dropdown.Item href="#/action-3">Something else Here</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="d-flex align-items-center mb-0">
                <p className="mb-0 fs-20 fw-medium">13,693</p>
                <span className="text-muted ms-2"><i className="ti ti-trending-up align-middle text-success me-1 d-inline-block"></i>5.4%</span>
              </div>
              <div className="d-flex align-items-center">
                <div className="flex-fill">
                  <div className="progress progress-xs">
                    <div className="progress-bar bg-success" role="progressbar" style={{ width: "24%" }} aria-valuenow={24} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <div className="ms-3">
                  <span className="fs-12 text-muted">24% Target</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xxl={3} sm={6}>
          <Card className="custom-card">
            <Card.Body>
              <div className="d-flex align-items-top justify-content-between mb-4">
                <div className="flex-fill d-flex align-items-top">
                  <div className="me-2">
                    <span className="avatar avatar-md text-indigo border bg-light"><i className="ti ti-view-360 fs-18"></i></span>
                  </div>
                  <div className="flex-fill">
                    <p className="fw-medium fs-14 mb-0">Total Subscriptions</p>
                    <p className="mb-0 text-muted fs-12 op-7">Invidunt magna voluptua.</p>
                  </div>
                </div>
                <div>
                  <Dropdown>
                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                      <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                      <Dropdown.Item href="#/action-3">Something else Here</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="d-flex align-items-center mb-0">
                <p className="mb-0 fs-20 fw-medium">1,116</p>
                <span className="text-muted ms-2"><i className="ti ti-trending-down align-middle text-danger me-1 d-inline-block"></i>3.2%</span>
              </div>
              <div className="d-flex align-items-center">
                <div className="flex-fill">
                  <div className="progress progress-xs">
                    <div className="progress-bar bg-indigo" role="progressbar" style={{ width: "67%" }} aria-valuenow={67} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <div className="ms-3">
                  <span className="fs-12 text-muted">67% Target</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col xl={9}>
          <Card className="custom-card">
            <Card.Body className="p-0">
              <Row className="g-0">
                <Col xl={3} className="border-end border-inline-end-dashed">
                  <div className="d-flex flex-wrap align-items-top p-4">
                    <div className="me-3 lh-1">
                      <span className="avatar avatar-md avatar-rounded bg-primary-transparent">
                        <i className="ti ti-package fs-18"></i>
                      </span>
                    </div>
                    <div className="flex-fill">
                      <h5 className="fw-medium mb-1">45,280</h5>
                      <p className="text-muted mb-0 fs-12">Total Products</p>
                    </div>
                    <div>
                      <span className="badge bg-success-transparent"><i className="ri-arrow-up-s-line align-middle me-1 d-inline-block"></i>1.31%</span>
                    </div>
                  </div>
                </Col>
                <Col xl={3} className="border-end border-inline-end-dashed">
                  <div className="d-flex flex-wrap align-items-top p-4">
                    <div className="me-3 lh-1">
                      <span className="avatar avatar-md avatar-rounded bg-secondary-transparent">
                        <i className="ti ti-rocket fs-18"></i>
                      </span>
                    </div>
                    <div className="flex-fill">
                      <h5 className="fw-medium mb-1">10,500</h5>
                      <p className="text-muted mb-0 fs-12">Total Sales</p>
                    </div>
                    <div>
                      <span className="badge bg-danger-transparent"><i className="ri-arrow-down-s-line align-middle me-1"></i>1.14%</span>
                    </div>
                  </div>
                </Col>
                <Col xl={3} className="border-end border-inline-end-dashed">
                  <div className="d-flex flex-wrap align-items-top p-4">
                    <div className="me-3 lh-1">
                      <span className="avatar avatar-md avatar-rounded bg-success-transparent">
                        <i className="ti ti-wallet fs-18"></i>
                      </span>
                    </div>
                    <div className="flex-fill">
                      <h5 className="fw-medium mb-1">$69,270</h5>
                      <p className="text-muted mb-0 fs-12">Income</p>
                    </div>
                    <div>
                      <span className="badge bg-success-transparent"><i className="ri-arrow-up-s-line align-middle me-1 d-inline-block"></i>2.58%</span>
                    </div>
                  </div>
                </Col>
                <Col xl={3}>
                  <div className="d-flex flex-wrap align-items-top p-4">
                    <div className="me-3 lh-1">
                      <span className="avatar avatar-md avatar-rounded bg-warning-transparent">
                        <i className="ti ti-packge-import fs-18"></i>
                      </span>
                    </div>
                    <div className="flex-fill">
                      <h5 className="fw-medium mb-1">12,088</h5>
                      <p className="text-muted mb-0 fs-12">Total Orders</p>
                    </div>
                    <div>
                      <span className="badge bg-success-transparent"><i className="ri-arrow-up-s-line align-middle me-1 d-inline-block"></i>12.05%</span>
                    </div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={3}>
          <Card className="custom-card card-bg-primary text-fixed-white">
            <Card.Body className="p-0">
              <div className="d-flex align-items-top p-4 flex-wrap">
                <div className="me-3 lh-1">
                  <span className="avatar avatar-md avatar-rounded bg-white text-primary shadow-sm">
                    <i className="ti ti-coin fs-18"></i>
                  </span>
                </div>
                <div className="flex-fill">
                  <h5 className="fw-medium mb-1 text-fixed-white">$21,520</h5>
                  <p className="op-7 mb-0 fs-12">Expenses</p>
                </div>
                <div>
                  <span className="badge bg-success"><i className="ri-arrow-up-s-line align-middle me-1 d-inline-block"></i>14.69%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col xxl={3} xl={3} lg={6} md={6}>
          <Card className="custom-card">
            <Card.Body>
              <div className="d-flex align-items-top">
                <div className="me-3">
                  <span className="avatar avatar-sm shadow-sm avatar-rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" className="svg-info" viewBox="0 0 128 128"><path d="M64 128C28.7 128 0 99.3 0 64S28.7 0 64 0s64 28.7 64 64-28.7 64-64 64z" /><path fill="#fff" d="M94.3 71.4c-.5-3.6-2.3-6.4-5.4-8.2-1.4-.8-3.1-1.4-4.7-2.1.2-.1.3-.3.4-.3 7.9-4.1 7.2-16.3 1.5-20.5-2.3-1.7-4.9-2.8-7.7-3.4-2-.4-3.9-.7-6-1.1 0-3.5.1-8.5.1-12.4H65c0 3.8-.1 8.7-.1 12.1H59c0-3.5 0-8.3.1-12.1h-7.4c0 4-.1 8.8-.1 12.3-5.1 0-10-.1-15-.1 0 2.7 0 5.3-.1 7.9h3c.9 0 1.9 0 2.8.1 2.6.2 3.9 1.6 3.9 4.2l-.3 31.9c0 2.3-1 3.3-3.3 3.3h-5c-.5 3-1 5.9-1.6 8.9 5 .1 10 .1 15 .2 0 3.8 0 8.7-.1 12.7h7.4c0-4 .1-8.7.1-12.5 2.1.1 4 .1 5.9.2 0 3.8-.1 8.4-.1 12.3h7.4c0-4 .1-8.7.1-12.4.3 0 .5-.1.6-.1 3.5-.6 7.2-.9 10.6-1.7 4.5-1.1 8.1-3.7 9.9-8.2 1.7-3.6 2-7.2 1.5-11zM59 44.3c4.6 0 9.1-.4 13.4 1.5 2.8 1.2 4.2 3.5 4 6.3-.2 2.9-1.9 5-4.8 6-4.1 1.3-8.3 1.3-12.7 1.1 0-5 .1-9.8.1-14.9zm16.2 37.1c-4.1 1.8-8.5 1.8-12.8 1.9-1.2 0-2.4-.1-3.8-.1.1-5.5.1-10.9.2-16.4 5.6 0 11.2-.4 16.5 1.9 2.7 1.2 4.3 3.3 4.3 6.4 0 3.1-1.6 5.1-4.4 6.3z" /></svg>
                  </span>
                </div>
                <div className="flex-fill">
                  <div className="d-flex flex-wrap align-items-center justify-content-between fs-14 mb-2">
                    <span className="flex-fill">Bitcoin</span>
                    <span className="ms-1 text-muted">BTC</span>
                  </div>
                  <div className="d-flex flex-wrap align-items-center justify-content-between ecommerce_sale">
                    <h5 className="fw-medium mb-0">$12,800</h5>
                    <div className="flex-fill">
                      <span className="ms-2 badge bg-success-transparent rounded-pill">+25.8%</span>
                    </div>
                    <BtcCoin />
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xxl={3} xl={3} lg={6} md={6}>
          <Card className="custom-card">
            <Card.Body>
              <div className="d-flex align-items-top">
                <div className="me-3">
                  <span className="avatar avatar-sm shadow-sm avatar-rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" className="svg-success" viewBox="0 0 128 128"><path d="M64 128C28.7 128 0 99.3 0 64S28.7 0 64 0s64 28.7 64 64-28.7 64-64 64z" /><path fill="#fff" d="M65.2 87.2v22.7l28.1-39.5zM92.3 63.1l-27.1-45v32.7zM65.2 53.3v28l26.9-15.7zM35.8 63.1l27-45v32.7zM62.8 53.3v28L35.9 65.6zM62.8 87.2v22.7L34.7 70.4z" /></svg>
                  </span>
                </div>
                <div className="flex-fill">
                  <div className="d-flex flex-wrap align-items-center justify-content-between fs-14 mb-2">
                    <span className="flex-fill">Ethereum</span>
                    <span className="ms-1 text-muted">ETH</span>
                  </div>
                  <div className="d-flex flex-wrap align-items-center justify-content-between ecommerce_sale">
                    <h5 className="fw-medium mb-0">$18,600</h5>
                    <div className="flex-fill">
                      <span className="ms-2 badge bg-success-transparent rounded-pill">+12.9%</span>
                    </div>
                    <EthCoin />
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xxl={3} xl={3} lg={6} md={6}>
          <Card className="custom-card">
            <Card.Body>
              <div className="d-flex align-items-top">
                <div className="me-3">
                  <span className="avatar avatar-sm shadow-sm avatar-rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" className="svg-danger" viewBox="0 0 128 128"><path d="M64 128C28.7 128 0 99.3 0 64S28.7 0 64 0s64 28.7 64 64-28.7 64-64 64z" /><path fill="#fff" d="M20.8 89.3c1.4-4.1 2.7-7.9 4.1-11.8.1-.4.9-.7 1.3-.7 2.3-.1 4.7 0 7 0H79c1.2 0 1.8-.4 2.1-1.5 2.5-7.5 5.2-15 7.8-22.5.1-.4.2-.8.4-1.4H33.8c1.4-4.2 2.8-8.1 4.1-12 .1-.3.7-.6 1.1-.6 1.4-.1 2.8 0 4.2 0 18.8 0 37.6.1 56.3-.1 5.6-.1 11.6 4.3 9.2 12.5-1.8 6.1-4.1 12.1-6.2 18.2-.7 2.1-1.4 4.1-2.1 6.2-2.6 7.2-7.9 11.6-15.2 13.6-.7.2-1.4.2-2.1.2H22.3c-.4-.1-.8-.1-1.5-.1z" /><path fill="#fff" d="M55.9 58.1c-1.4 4-2.8 7.7-4.2 11.4-.1.3-.7.5-1 .5H19.2c-.1 0-.3-.1-.6-.2 1.3-3.7 2.6-7.3 4-10.9.1-.3.7-.7 1-.7 10.7-.1 21.4-.1 32.3-.1z" /></svg>
                  </span>
                </div>
                <div className="flex-fill">
                  <div className="d-flex flex-wrap align-items-center justify-content-between fs-14 mb-2">
                    <span className="flex-fill">Dash</span>
                    <span className="ms-1 text-muted">DSH</span>
                  </div>
                  <div className="d-flex flex-wrap align-items-center justify-content-between ecommerce_sale">
                    <h5 className="fw-medium mb-0">$16,580</h5>
                    <div className="flex-fill">
                      <span className="ms-2 badge bg-success-transparent rounded-pill">+15.7%</span>
                    </div>
                    <DshCoin />
                  </div>
                </div>
              </div>

            </Card.Body>
          </Card>
        </Col>
        <Col xxl={3} xl={3} lg={6} md={6}>
          <Card className="custom-card">
            <Card.Body>
              <div className="d-flex align-items-top">
                <div className="me-3">
                  <span className="avatar avatar-sm shadow-sm avatar-rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" className="svg-warning" viewBox="0 0 128 128"><path d="M64 128C28.7 128 0 99.3 0 64S28.7 0 64 0s64 28.7 64 64-28.7 64-64 64z" /><path fill="#fff" d="M63.8 22.6c3.7-.1 7.2.6 10.2 2.7 1.4.9 2.4.8 3.6-.5 2.4-2.6 5-5 7.5-7.6.9-.9 1.8-1.5 2.9-.2 1.1 1.1.8 2-.2 2.9-2.6 2.6-5 5.2-7.6 7.8-1.1 1.1-1.3 1.9-.5 3.3 5.8 10.4 2.9 22.5-8.6 28.1-1.1.5-2.3.8-3.5 1-1.4.3-1.9 1-1.9 2.5.1 3 .1 6 0 8.9 0 1.6.5 2.3 2.1 2.7 6.2 1.5 10.6 5.2 13.3 10.9 2.6 5.5 1.9 15.4-3.8 21.3-4.8 4.9-13.2 6.9-19.5 4.4-7.5-3-12.1-9.6-12.2-17.5-.1-9.6 5.1-16.4 14.3-19 1.4-.4 2.2-1 2.1-2.5-.1-3.4 0-6.8-.2-10.2 0-.6-1.1-1.4-1.8-1.6-6-1.6-10.4-5.2-12.9-10.8-5.6-13 4.3-27.4 16.7-26.6zM79 92.8c0-7.9-6.9-15.1-14.5-15.1-8-.1-15.3 7-15.4 15-.1 7.9 7.3 15.6 14.9 15.5 8.1-.1 15-7.2 15-15.4zM49.3 41.1c0 8.6 6.6 15.6 14.9 15.6 7.7 0 14.8-7.1 14.8-15.1 0-7.4-5.5-15.2-14.7-15-8.4.1-14.9 6.3-15 14.5z" /></svg>
                  </span>
                </div>
                <div className="flex-fill">
                  <div className="d-flex flex-wrap align-items-center justify-content-between fs-14 mb-2">
                    <span className="flex-fill">Golem</span>
                    <span className="ms-1 text-muted">GLM</span>
                  </div>
                  <div className="d-flex flex-wrap align-items-center justify-content-between ecommerce_sale">
                    <h5 className="fw-medium mb-0">$12,545</h5>
                    <div className="flex-fill">
                      <span className="ms-2 badge bg-success-transparent rounded-pill">+12.1%</span>
                    </div>
                    <GlmCoin />
                  </div>
                </div>
              </div>

            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col xxl={2} xl={4} lg={12}>
          <Row>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex flex-wrap align-items-top justify-content-between">
                    <div className="flex-fill">
                      <p className="mb-0 text-muted">Total Candidates</p>
                      <div className="d-flex align-items-center">
                        <span className="fs-5 fw-medium">9,231</span>
                        <span className="fs-12 text-success ms-2"><i className="ti ti-trending-up me-1 d-inline-block"></i>0.5%</span>
                      </div>
                    </div>
                    <div>
                      <span className="avatar avatar-md avatar-rounded bg-primary-transparent text-primary fs-18">
                        <i className="bi bi-people-fill fs-16"></i>
                      </span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex flex-wrap align-items-top justify-content-between">
                    <div className="flex-fill">
                      <p className="mb-0 text-muted">Total Subscriptions</p>
                      <div className="d-flex align-items-center">
                        <span className="fs-5 fw-medium">3,571</span>
                        <span className="fs-12 text-success ms-2"><i className="ti ti-trending-up me-1 d-inline-block"></i>0.42%</span>
                      </div>
                    </div>
                    <div>
                      <span className="avatar avatar-md avatar-rounded bg-secondary-transparent text-secondary fs-18">
                        <i className="bi bi-person-lines-fill fs-16"></i>
                      </span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex flex-wrap align-items-top justify-content-between">
                    <div className="flex-fill">
                      <p className="mb-0 text-muted">Page Views</p>
                      <div className="d-flex align-items-center">
                        <span className="fs-5 fw-medium">1,986</span>
                        <span className="fs-12 text-success ms-2"><i className="ti ti-trending-up me-1 d-inline-block"></i>5.1%</span>
                      </div>
                    </div>
                    <div>
                      <span className="avatar avatar-md avatar-rounded bg-success-transparent text-success fs-18">
                        <i className="bi bi-eye-fill fs-16"></i>
                      </span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex flex-wrap align-items-top justify-content-between">
                    <div className="flex-fill">
                      <p className="mb-0 text-muted">New Registrations</p>
                      <div className="d-flex align-items-center">
                        <span className="fs-5 fw-medium">773</span>
                        <span className="fs-12 text-success ms-2"><i className="ti ti-trending-up me-1 d-inline-block"></i>3.5%</span>
                      </div>
                    </div>
                    <div>
                      <span className="avatar avatar-md avatar-rounded bg-info-transparent text-info fs-18">
                        <i className="bi bi-file-earmark-text-fill fs-16"></i>
                      </span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
        <Col xxl={5} xl={8} lg={12}>
          <Row>
            <Col xl={6}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex flex-wrap align-items-top mb-2">
                    <div className="flex-fill">
                      <p className="mb-0 text-muted">Total Recruiters</p>
                    </div>
                    <div className="ms-2">
                      <span className="avatar avatar-md bg-info fs-18">
                        <i className="bi bi-person-square"></i>
                      </span>
                    </div>
                  </div>
                  <span className="fs-5 fw-medium">9,231</span>
                  <span className="fs-12 text-success ms-1"><i className="ti ti-trending-up me-1 d-inline-block"></i>0.5%</span>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={6}>
              <Card className="custom-card card-bg-primary text-fixed-white">
                <Card.Body>
                  <div className="d-flex align-items-top mb-2">
                    <div className="flex-fill">
                      <p className="mb-0 op-7">Premium Recruiters</p>
                    </div>
                    <div className="ms-2">
                      <span className="avatar avatar-md bg-secondary shadow-sm fs-18">
                        <i className="bi bi-person-square"></i>
                      </span>
                    </div>
                  </div>
                  <span className="fs-5 fw-medium">9,231</span>
                  <span className="fs-12 op-7 ms-1"><i className="ti ti-trending-up me-1 d-inline-block"></i>0.5%</span>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={6}>
              <Card className="custom-card overflow-hidden">
                <Card.Body className="p-0">
                  <div className="p-3">
                    <div className="d-flex align-items-center mb-2">
                      <span className="avatar avatar-md avatar-rounded bg-secondary me-2">
                        <i className="bi bi-receipt fs-16"></i>
                      </span>
                      <p className="mb-0 flex-fill text-muted">Total Revenue</p>
                    </div>
                    <span className="fs-5 fw-medium">$12,897</span>
                    <span className="fs-12 text-success ms-1"><i className="ti ti-trending-up me-1 d-inline-block"></i>3.5%</span>
                  </div>
                  <Total_Revenue />
                </Card.Body>
              </Card>
            </Col>
            <Col xl={6}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <span className="avatar avatar-md avatar-rounded bg-success me-2">
                      <i className="bi bi-people fs-16"></i>
                    </span>
                    <p className="mb-0 flex-fill text-muted">Active Members</p>
                  </div>
                  <span className="fs-5 fw-medium">$12,897</span>
                  <span className="fs-12 text-success ms-1"><i className="ti ti-trending-up me-1 d-inline-block"></i>3.5%</span>
                  <div className="fw-normal d-flex align-items-center mb-2 mt-3">
                    <p className="mb-0 flex-fill">Active Candidates</p>
                    <span>3,274</span>
                  </div>
                  <div className="progress progress-xs mb-4">
                    <div className="progress-bar bg-success" role="progressbar" style={{ width: '25%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                  <div className="fw-normal d-flex align-items-center mb-2">
                    <p className="mb-0 flex-fill">Active Recruiters</p>
                    <span>8,726</span>
                  </div>
                  <div className="progress progress-xs mb-2">
                    <div className="progress-bar bg-success" role="progressbar" style={{ width: '75%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </Card.Body>
                <div className="card-footer text-center">
                  <div className="d-grid">
                    <Link to="#" className="text-primary">View Details <i className="ti ti-external-link"></i></Link>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </Col>
        <Col xxl={3} xl={7} lg={7}>
          <Row>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <div className="flex-fill d-flex align-items-center">
                      <div className="me-2">
                        <span className="avatar rounded-2 text-bg-primary fs-20"><i className="bi bi-people"></i></span>
                      </div>
                      <div className="flex-fill">
                        <p className="mb-0 ">Premium Recruiters</p>
                        <span className="text-success fs-12">7 New</span>
                      </div>
                    </div>
                    <div>
                      <Link to="#" className="btn btn-icon btn-primary-light rounded-pill btn-wave transform-arrow" data-bs-toggle="tooltip" aria-label="View All"><i className="bi bi-chevron-right transform-arrow"></i></Link>
                    </div>
                  </div>
                  <p className="mb-3 fs-5 fw-medium">386</p>
                  <p className="mb-2 text-muted fw-normal">Recents</p>
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="avatar-list-stacked">
                      <Link to="#" className="avatar avatar-sm rounded-circle overflow-hidden" data-bs-toggle="tooltip" aria-label="Mis x matched"><img src={ALLImages('face2')} alt="img" className="w-100" /></Link>
                      <Link to="#" className="avatar avatar-sm rounded-circle overflow-hidden" data-bs-toggle="tooltip" aria-label="Barbel Bob"><img src={ALLImages('face12')} alt="img" className="w-100" /></Link>
                      <Link to="#" className="avatar avatar-sm rounded-circle overflow-hidden" data-bs-toggle="tooltip" aria-label="Phan Rel"><img src={ALLImages('face20')} alt="img" className="w-100" /></Link>
                      <Link to="#" className="avatar avatar-sm rounded-circle overflow-hidden bg-primary text-fixed-white" data-bs-toggle="tooltip">+4</Link>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <div className="flex-fill">
                      <p className="mb-1 fs-5 fw-medium text-default">1,773</p>
                      <p className="mb-0 text-muted">Active Members</p>
                      <p className="mb-0 fs-11"><Link to="#" className="text-success text-decoration-underline">View All</Link></p>
                    </div>
                    <div className="ms-2">
                      <span className="avatar text-bg-info rounded-circle fs-20"><i className="bi bi-people-fill"></i></span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <div className="flex-fill">
                      <p className="mb-1 fs-5 fw-medium text-default">116</p>
                      <p className="mb-0 text-muted">Registrations</p>
                      <p className="mb-0 fs-11"><Link to="#" className="text-success text-decoration-underline">View All</Link></p>
                    </div>
                    <div className="ms-2">
                      <span className="avatar text-bg-success rounded-circle fs-20"><i className="bi bi-file-earmark-text"></i></span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
        <Col xxl={2} xl={5} lg={5}>
          <Row>
            <Col xl={12}>
              <Card className="custom-card card-bg-primary">
                <Card.Header className="justify-content-between border-bottom-0">
                  <div className="card-title">
                    Premium Recruiters
                  </div>
                  <div>
                    <button className="btn btn-sm btn-icon text-bg-primary transform-arrow border-0"><i className="ti ti-chevron-right"></i></button>
                  </div>
                </Card.Header>
                <Card.Body>
                  <div className="d-flex flex-wrap align-items-top">
                    <div className="flex-fill overflow-hidden">
                      <p className="mb-2 lh-1 fs-5 fw-medium">9,231</p>
                      <p className="mb-0 fs-12 text-fixed-white op-7">
                        <span><i className="bi bi-caret-up-fill"></i> 2.3%</span>
                        <span className="op-7 ms-1">From Last Month</span>
                      </p>
                    </div>
                    <div>
                      <span className="avatar avatar-sm bg-success avatar-rounded"><i className="bi bi-people-fill"></i></span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body className="p-0">
                  <div className="p-3">
                    <div className="d-flex flex-wrap mb-1">
                      <Link to="#" className="pe-2">
                        <span className="avatar border text-muted text-primary"><i className="ri-apple-fill fs-18"></i></span>
                      </Link>
                      <div className="flex-fill">
                        <div className="d-flex flex-wrap align-items-center justify-content-between mb-1">
                          <span className="fw-medium">Apple</span>
                          <span className="text-success text-end"><i className="ti ti-trending-up fs-11 me-1 d-inline-block"></i>0.14%</span>
                        </div>
                        <div className="d-flex flex-wrap align-items-center justify-content-between fs-12 mb-3">
                          <span className="text-muted">$12,289.44</span>
                          <span className="text-success text-end">+$1,780.80</span>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <Link to="#" className="flex-fill btn btn-sm btn-light me-2">Short</Link>
                      <Link to="#" className="flex-fill btn btn-sm btn-primary-light">Buy</Link>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xl={12}>
              <Card className="custom-card">
                <Card.Body className="p-0">
                  <div className="p-3">
                    <div className="d-flex flex-wrap mb-1">
                      <Link to="#" className="pe-2">
                        <span className="avatar border text-muted text-primary"><i className="ri-bit-coin-fill fs-18"></i></span>
                      </Link>
                      <div className="flex-fill">
                        <div className="d-flex flex-wrap align-items-center justify-content-between mb-1">
                          <span className="fw-medium">Bitcoin</span>
                          <span className="text-success text-end"><i className="ti ti-trending-up fs-11 me-1 d-inline-block"></i>2.14%</span>
                        </div>
                        <div className="d-flex flex-wrap align-items-center justify-content-between fs-12 mb-3">
                          <span className="text-muted">$58,151.02</span>
                          <span className="text-success text-end">+$5,745.62</span>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <Link to="#" className="flex-fill btn btn-sm btn-light me-2">Short</Link>
                      <Link to="#" className="flex-fill btn btn-sm btn-primary-light">Buy</Link>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
      <Row>
        <Col xl={2}>
          <Card className="custom-card border border-primary bg-primary-transparent">
            <Card.Body>
              <div className="text-center">
                <span className="avatar avatar-md bg-primary shadow-sm avatar-rounded mb-2">
                  <i className="ri-briefcase-2-line fs-16"></i>
                </span>
                <p className="fs-14 fw-medium mb-2">Total Sales</p>
                <div className="d-flex align-items-center justify-content-center flex-wrap">
                  <h5 className="mb-0 fw-medium">15,800</h5>
                  <span className="badge bg-success-transparent rounded-pill ms-1">+25.8%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={2}>
          <Card className="custom-card border border-secondary bg-secondary-transparent">
            <Card.Body>
              <div className="text-center">
                <span className="avatar avatar-md bg-secondary shadow-sm avatar-rounded mb-2">
                  <i className="ri-bill-line fs-16"></i>
                </span>
                <p className="fs-14 fw-medium mb-2">Total Tax</p>
                <div className="d-flex align-items-center justify-content-center flex-wrap">
                  <h5 className="mb-0 fw-medium">$12,650</h5>
                  <span className="badge bg-success-transparent rounded-pill ms-1">+12.2%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={2}>
          <Card className="custom-card border border-info bg-info-transparent">
            <Card.Body>
              <div className="text-center">
                <span className="avatar avatar-md bg-info shadow-sm avatar-rounded mb-2">
                  <i className="ri-line-chart-line fs-16"></i>
                </span>
                <p className="fs-14 fw-medium mb-2">Total Expenses</p>
                <div className="d-flex align-items-center justify-content-center flex-wrap">
                  <h5 className="mb-0 fw-medium">$7,566</h5>
                  <span className="badge bg-danger-transparent rounded-pill ms-1">-3.21%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={2}>
          <Card className="custom-card border border-warning bg-warning-transparent">
            <Card.Body>
              <div className="text-center">
                <span className="avatar avatar-md bg-warning shadow-sm avatar-rounded mb-2">
                  <i className="ri-money-dollar-box-line fs-16"></i>
                </span>
                <p className="fs-14 fw-medium mb-2">Sales Profit</p>
                <div className="d-flex align-items-center justify-content-center flex-wrap">
                  <h5 className="mb-0 fw-medium">$7,474</h5>
                  <span className="badge bg-success-transparent rounded-pill ms-1">+36.03%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={2}>
          <Card className="custom-card border border-danger bg-danger-transparent">
            <Card.Body>
              <div className="text-center">
                <span className="avatar avatar-md bg-danger shadow-sm avatar-rounded mb-2">
                  <i className="ri-profile-line fs-16"></i>
                </span>
                <p className="fs-14 fw-medium mb-2">Opex Ratio</p>
                <div className="d-flex align-items-center justify-content-center flex-wrap">
                  <h5 className="mb-0 fw-medium">32%</h5>
                  <span className="badge bg-success-transparent rounded-pill ms-1">+0.89%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={2}>
          <Card className="custom-card border border-success bg-success-transparent">
            <Card.Body>
              <div className="text-center">
                <span className="avatar avatar-md bg-success shadow-sm avatar-rounded mb-2">
                  <i className="ri-wallet-2-line fs-16"></i>
                </span>
                <p className="fs-14 fw-medium mb-2">Total Income</p>
                <div className="d-flex align-items-center justify-content-center flex-wrap">
                  <h5 className="mb-0 fw-medium">$14,800</h5>
                  <span className="badge bg-success-transparent rounded-pill ms-1">+7.45%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col xl={6}>
          <Card className="custom-card">
            <Card.Header>
              <div className="card-title">
                Users By Country
              </div>
            </Card.Header>
            <Card.Body>
              <div className="d-flex flex-wrap justify-content-between mb-4">
                <div className="me-5 d-flex align-items-center">
                  <div className="me-2">
                    <span className="avatar avatar-rounded bg-primary-transparent text-primary"><i className="ri-user-3-line fs-16"></i></span>
                  </div>
                  <div className="flex-fill">
                    <p className="fs-18 mb-0 text-primary fw-medium">25,350</p>
                    <span className="text-muted fs-12">This month</span>
                  </div>
                </div>
                <div className="me-3 d-flex align-items-center">
                  <div className="me-2">
                    <span className="avatar avatar-rounded bg-light text-default"><i className="ri-user-3-line fs-16"></i></span>
                  </div>
                  <div className="flex-fill">
                    <p className="fs-18 mb-0 fw-medium">19,200</p>
                    <span className="text-muted fs-12">Last month</span>
                  </div>
                </div>
                <div className="me-3 d-flex align-items-center">
                  <div className="me-2">
                    <span className="avatar avatar-rounded bg-success-transparent"><i className="ri-user-3-line fs-16"></i></span>
                  </div>
                  <div className="flex-fill">
                    <p className="fs-18 mb-0 text-success fw-medium">1,24,890</p>
                    <span className="text-muted fs-12">This Year</span>
                  </div>
                </div>
                <div className="me-3 d-flex align-items-center">
                  <div className="me-2">
                    <span className="avatar avatar-rounded bg-secondary-transparent"><i className="ri-user-3-line fs-16"></i></span>
                  </div>
                  <div className="flex-fill">
                    <p className="fs-18 mb-0 text-secondary fw-medium">97,799</p>
                    <span className="text-muted fs-12">Last Year</span>
                  </div>
                </div>
              </div>
              <Row className='pt-1'>
                <Col xl={6}>
                  <div className="h-100 my-auto">
                    <ul className="list-group">
                      <li className="list-group-item">
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div><i className="ri-checkbox-blank-circle-fill text-primary fs-8 me-1 align-middle d-inline-block"></i>Brazil</div>
                          <div>1,290</div>
                          <div className="text-success"><i className="ri-arrow-up-s-line align-middle me-1 d-inline-block"></i>2.90%</div>
                        </div>
                      </li>
                      <li className="list-group-item">
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div><i className="ri-checkbox-blank-circle-fill text-secondary fs-8 me-1 align-middle d-inline-block"></i>Greenland</div>
                          <div>2,596</div>
                          <div className="text-danger"><i className="ri-arrow-down-s-line align-middle me-1 d-inline-block"></i>1.1%</div>
                        </div>
                      </li>
                      <li className="list-group-item">
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div><i className="ri-checkbox-blank-circle-fill text-success fs-8 me-1 align-middle d-inline-block"></i>Russia</div>
                          <div>3,710</div>
                          <div className="text-success"><i className="ri-arrow-up-s-line align-middle me-1 d-inline-block"></i>0.8%</div>
                        </div>
                      </li>
                      <li className="list-group-item">
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div><i className="ri-checkbox-blank-circle-fill text-warning fs-8 me-1 align-middle d-inline-block"></i>Palestine</div>
                          <div>1,116</div>
                          <div className="text-danger"><i className="ri-arrow-up-s-line align-middle me-1 d-inline-block"></i>10.06%</div>
                        </div>
                      </li>
                      <li className="list-group-item">
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div><i className="ri-checkbox-blank-circle-fill text-danger fs-8 me-1 align-middle d-inline-block"></i>Canada</div>
                          <div>12,150</div>
                          <div className="text-success"><i className="ri-arrow-up-s-line align-middle me-1 d-inline-block"></i>9.05%</div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </Col>
                <Col xl={6}>
                  <WorldMap tooltip='on' landColor='#93959b' hoverColor='var(--primary-color)' landBorder='#edebeb' tooltipBgColor='#1b1c1e' tooltipTextColor='#fafbff' onCountryClick={() => { }} />
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={6}>
          <Card className="custom-card">
            <Card.Header className="justify-content-between">
              <div className="card-title">
                Recent Tasks
              </div>
              <Dropdown>
                <Dropdown.Toggle as='a' variant="" className="no-caret p-2 fs-12 text-muted" id="dropdown-basic">View All<i className="ri-arrow-down-s-line align-middle ms-1"></i></Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">Download</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Import</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Export</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Card.Header>
            <Card.Body>
              <div className="table-responsive">
                <table className="table text-nowrap table-bordered">
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>Title</th>
                      <th>Assigned To</th>
                      <th>Progress</th>
                      <th>Status</th>
                      <th>Due Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>01</td>
                      <td>Server Side Validation</td>
                      <td>
                        <div className="avatar-list-stacked">
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face2')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face8')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face2')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face10')} alt="img" />
                          </span>
                          <Link className="avatar avatar-xs bg-primary avatar-rounded text-fixed-white" to="#">
                            +2
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow={60} aria-valuemin={0} aria-valuemax={100} style={{ width: "60%" }}></div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-primary-transparent">In Progress</span>
                      </td>
                      <td>
                        17-04-2023
                      </td>
                    </tr>
                    <tr>
                      <td>02</td>
                      <td>Multipurpose Dashboard Template</td>
                      <td>
                        <div className="avatar-list-stacked">
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face6')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face8')} alt="img" />
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow={0} aria-valuemin={0} aria-valuemax={100} style={{ width: "0%" }}></div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-warning-transparent">Pending</span>
                      </td>
                      <td>
                        14-05-2023
                      </td>
                    </tr>
                    <tr>
                      <td>03</td>
                      <td>Documentation Project</td>
                      <td>
                        <div className="avatar-list-stacked">
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face4')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face15')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face11')} alt="img" />
                          </span>
                          <Link className="avatar avatar-xs bg-primary avatar-rounded text-fixed-white" to="#">
                            +1
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} style={{ width: "100%" }}></div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-success-transparent">Completed</span>
                      </td>
                      <td>
                        20-04-2023
                      </td>
                    </tr>
                    <tr>
                      <td>04</td>
                      <td>HR Management Template Design</td>
                      <td>
                        <div className="avatar-list-stacked">
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face5')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face12')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face13')} alt="img" />
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100} style={{ width: "50%" }}></div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-primary-transparent">In Progress</span>
                      </td>
                      <td>
                        29-05-2023
                      </td>
                    </tr>
                    <tr>
                      <td>05</td>
                      <td>Developing Backend</td>
                      <td>
                        <div className="avatar-list-stacked">
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face1')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face8')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face9')} alt="img" />
                          </span>
                          <Link className="avatar avatar-xs bg-primary avatar-rounded text-fixed-white" to="#">
                            +3
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100} style={{ width: "50%" }}></div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-primary-transparent">In Progress</span>
                      </td>
                      <td>
                        25-05-2023
                      </td>
                    </tr>
                    <tr>
                      <td>06</td>
                      <td>	Design New Dashboard Template</td>
                      <td>
                        <div className="avatar-list-stacked">
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face4')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face12')} alt="img" />
                          </span>
                          <span className="avatar avatar-xs avatar-rounded">
                            <img src={ALLImages('face16')} alt="img" />
                          </span>
                          <Link className="avatar avatar-xs bg-primary avatar-rounded text-fixed-white" to="#">
                            +3
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} style={{ width: "100%" }}></div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-success-transparent">Completed</span>
                      </td>
                      <td>
                        04-05-2023
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col xl={4}>
          <Card className="custom-card">
            <Card.Header>
              <div className="card-title">Recent Applicants</div>
            </Card.Header>
            <Card.Body>
              <Views />
            </Card.Body>
          </Card>
        </Col>
        <Col xl={4}>
          <Card className="custom-card">
            <Card.Header>
              <div className="card-title">Sessions By Device</div>
            </Card.Header>
            <Card.Body>
              <SessionsByDevice />
            </Card.Body>
          </Card>
        </Col>
        <Col xl={4}>
          <Card className="custom-card">
            <Card.Header>
              <div className="card-title">Target Report</div>
              <div className="ms-auto">

                <Dropdown>
                  <Dropdown.Toggle as='a' variant="" className="btn btn-sm btn-primary-light" id="dropdown-basic">Details</Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                    <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                    <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </Card.Header>
            <Card.Body className="pb-3">
              <div className="mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="float-end text-primary" fill="currentColor" width="36px" height="36px" viewBox="0 0 24 24"><path fill="currentColor" d="M11,9h4a1,1,0,0,0,0-2H13V6a1,1,0,0,0-2,0V7a3,3,0,0,0,0,6h2a1,1,0,0,1,0,2H9a1,1,0,0,0,0,2h2v1a1,1,0,0,0,2,0V17a3,3,0,0,0,0-6H11a1,1,0,0,1,0-2Zm1-8A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z" /></svg>
                <p className="text-primary fw-500 mb-2">Revenue by week</p>
                <h4 className="mb-2 fw-medium">$54,125.03</h4>
                <span className="text-danger me-1 fs-14"> - 1.3%<i className="ri-arrow-down-s-fill align-middle ms-1"></i>  </span>
                <span className="text-muted fs-12">33% of target reached</span>
              </div>
              <Report />
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col xl={4}>
          <Card className="custom-card">
            <Card.Header className="justify-content-between">
              <div className="card-title">
                Upcoming Events
              </div>
              <div>
                <button className="btn btn-sm btn-primary-light">View All</button>
              </div>
            </Card.Header>
            <Card.Body>
              <Nav justify variant="pills" className='nav-style-1 mb-4' defaultActiveKey="link-0">
                <Nav.Link className='px-2' eventKey="link-0">
                  <span className="d-block mb-1">09</span>
                  <span className="d-block mb-0 op-7 fs-12">Mon</span>
                </Nav.Link>
                <Nav.Link className='px-2' eventKey="link-1">
                  <span className="d-block mb-1">10</span>
                  <span className="d-block mb-0 op-7 fs-12">Tue</span>
                </Nav.Link>
                <Nav.Link className='px-2' eventKey="link-2">
                  <span className="d-block mb-1">11</span>
                  <span className="d-block mb-0 op-7 fs-12">Wed</span>
                </Nav.Link>
                <Nav.Link className='px-2' eventKey="link-3" >
                  <span className="d-block mb-1">12</span>
                  <span className="d-block mb-0 op-7 fs-12">Thu</span>
                </Nav.Link>
                <Nav.Link className='px-2' eventKey="link-4" >
                  <span className="d-block mb-1">13</span>
                  <span className="d-block mb-0 op-7 fs-12">Fri</span>
                </Nav.Link>
                <Nav.Link className='px-2' eventKey="link-5" >
                  <span className="d-block mb-1">14</span>
                  <span className="d-block mb-0 op-7 fs-12">Sat</span>
                </Nav.Link>
                <Nav.Link className='px-2' eventKey="link-6" >
                  <span className="d-block mb-1">15</span>
                  <span className="d-block mb-0 op-7 fs-12">Sun</span>
                </Nav.Link>
              </Nav>
              <div className="tab-content pt-3 my-3">
                <div className="tab-pane show active border-0 p-0" id="mon" role="tabpanel">
                  <ul className="list-unstyled mb-0 upcoming-events-list">
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Meeting with client</p>
                          <p className="mb-0 text-muted">Video Conference</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block "></i>9:00am - 10:00am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Lunch with team members</p>
                          <p className="mb-0 text-muted">Dolores Ait Labore Sit</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>12:00pm - 12:45am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">General board meeting</p>
                          <p className="mb-0 text-muted">Golden PArk</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>4:00pm - 5:30pm</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Create New Registration Page</p>
                          <p className="mb-0 text-muted">2UA Project</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>5:00pm - 5:45pm</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-pane border-0 p-0" id="tue" role="tabpanel">
                  <ul className="list-unstyled mb-0 upcoming-events-list">
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Meeting with client</p>
                          <p className="mb-0 text-muted">Video Conference</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>9:00am - 10:00am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Lunch with team members</p>
                          <p className="mb-0 text-muted">Dolores Ait Labore Sit</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>12:00pm - 12:45am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">General board meeting</p>
                          <p className="mb-0 text-muted">Golden PArk</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>4:00pm - 5:30pm</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Create New Registration Page</p>
                          <p className="mb-0 text-muted">2UA Project</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>5:00pm - 5:45pm</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-pane border-0 p-0" id="wed" role="tabpanel">
                  <ul className="list-unstyled mb-0 upcoming-events-list">
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Meeting with client</p>
                          <p className="mb-0 text-muted">Video Conference</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>9:00am - 10:00am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Lunch with team members</p>
                          <p className="mb-0 text-muted">Dolores Ait Labore Sit</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>12:00pm - 12:45am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">General board meeting</p>
                          <p className="mb-0 text-muted">Golden PArk</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>4:00pm - 5:30pm</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Create New Registration Page</p>
                          <p className="mb-0 text-muted">2UA Project</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>5:00pm - 5:45pm</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-pane border-0 p-0" id="thu" role="tabpanel">
                  <ul className="list-unstyled mb-0 upcoming-events-list">
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Meeting with client</p>
                          <p className="mb-0 text-muted">Video Conference</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>9:00am - 10:00am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Lunch with team members</p>
                          <p className="mb-0 text-muted">Dolores Ait Labore Sit</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>12:00pm - 12:45am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">General board meeting</p>
                          <p className="mb-0 text-muted">Golden PArk</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>4:00pm - 5:30pm</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Create New Registration Page</p>
                          <p className="mb-0 text-muted">2UA Project</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>5:00pm - 5:45pm</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-pane border-0 p-0" id="fri" role="tabpanel">
                  <ul className="list-unstyled mb-0 upcoming-events-list">
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Meeting with client</p>
                          <p className="mb-0 text-muted">Video Conference</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>9:00am - 10:00am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Lunch with team members</p>
                          <p className="mb-0 text-muted">Dolores Ait Labore Sit</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>12:00pm - 12:45am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">General board meeting</p>
                          <p className="mb-0 text-muted">Golden PArk</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>4:00pm - 5:30pm</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Create New Registration Page</p>
                          <p className="mb-0 text-muted">2UA Project</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>5:00pm - 5:45pm</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-pane border-0 p-0" id="sat" role="tabpanel">
                  <ul className="list-unstyled mb-0 upcoming-events-list">
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Meeting with client</p>
                          <p className="mb-0 text-muted">Video Conference</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>9:00am - 10:00am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Lunch with team members</p>
                          <p className="mb-0 text-muted">Dolores Ait Labore Sit</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>12:00pm - 12:45am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">General board meeting</p>
                          <p className="mb-0 text-muted">Golden PArk</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>4:00pm - 5:30pm</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Create New Registration Page</p>
                          <p className="mb-0 text-muted">2UA Project</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>5:00pm - 5:45pm</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-pane border-0 p-0" id="sun" role="tabpanel">
                  <ul className="list-unstyled mb-0 upcoming-events-list">
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Meeting with client</p>
                          <p className="mb-0 text-muted">Video Conference</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>9:00am - 10:00am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Lunch with team members</p>
                          <p className="mb-0 text-muted">Dolores Ait Labore Sit</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>12:00pm - 12:45am</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">General board meeting</p>
                          <p className="mb-0 text-muted">Golden PArk</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>4:00pm - 5:30pm</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="d-flex align-items-top justify-conent-between">
                        <div className="flex-fill">
                          <p className="mb-0 fs-14">Create New Registration Page</p>
                          <p className="mb-0 text-muted">2UA Project</p>
                        </div>
                        <div>
                          <span className="text-muted"><i className="ri-time-line align-middle me-1 d-inline-block"></i>5:00pm - 5:45pm</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={4}>
          <Card className="custom-card">
            <Card.Header className="justify-content-between">
              <div className="card-title">
                Timeline
              </div>
              <div>
                <button className="btn btn-sm btn-primary-light btn-wave">View All</button>
              </div>
            </Card.Header>
            <Card.Body>
              <ul className="list-unstyled timeline-widget mb-0 my-3">
                <li className="timeline-widget-list">
                  <div className="d-flex align-items-top">
                    <div className="me-5 text-center">
                      <span className="d-block fs-20 fw-medium">02</span>
                      <span className="d-block fs-12 text-muted">Mon</span>
                    </div>
                    <div className="d-flex flex-wrap flex-fill align-items-center justify-content-between">
                      <div>
                        <p className="mb-1 text-truncate timeline-widget-content text-wrap">You have an announcement - Ipsum Est Diam Eirmod</p>
                        <p className="mb-0 fs-12 lh-1 text-muted">10:00AM<span className="badge bg-primary-transparent ms-2">Announcement</span></p>
                      </div>
                      <Dropdown>
                        <Dropdown.Toggle as='a' variant="" className="no-caret p-2 fs-16 text-muted" id="dropdown-basic">
                          <i className="fe fe-more-vertical"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                          <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                          <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  </div>
                </li>
                <li className="timeline-widget-list">
                  <div className="d-flex align-items-top">
                    <div className="me-5 text-center">
                      <span className="d-block fs-20 fw-medium">15</span>
                      <span className="d-block fs-12 text-muted">Sun</span>
                    </div>
                    <div className="d-flex flex-wrap flex-fill align-items-center justify-content-between">
                      <div>
                        <p className="mb-1 text-truncate timeline-widget-content text-wrap">National holiday - Vero Jayanti</p>
                        <p className="mb-0 fs-12 lh-1 text-muted"><span className="badge bg-warning-transparent">Holiday</span></p>
                      </div>
                      <Dropdown>
                        <Dropdown.Toggle as='a' variant="" className="no-caret p-2 fs-16 text-muted" id="dropdown-basic">
                          <i className="fe fe-more-vertical"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                          <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                          <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  </div>
                </li>
                <li className="timeline-widget-list">
                  <div className="d-flex align-items-top">
                    <div className="me-5 text-center">
                      <span className="d-block fs-20 fw-medium">23</span>
                      <span className="d-block fs-12 text-muted">Mon</span>
                    </div>
                    <div className="d-flex flex-wrap flex-fill align-items-center justify-content-between">
                      <div>
                        <p className="mb-1 text-truncate timeline-widget-content text-wrap">John pup birthday - Team Member</p>
                        <p className="mb-4 fs-12 lh-1 text-muted">09:00AM<span className="badge bg-success-transparent ms-2">Birthday</span></p>
                        <p className="mb-1 text-truncate timeline-widget-content text-wrap">Amet sed no dolor kasd - Et Dolores Tempor Erat</p>
                        <p className="mb-0 fs-12 lh-1 text-muted">04:00PM<span className="badge bg-primary-transparent ms-2">Announcement</span></p>
                      </div>
                      <Dropdown>
                        <Dropdown.Toggle as='a' variant="" className="no-caret p-2 fs-16 text-muted" id="dropdown-basic">
                          <i className="fe fe-more-vertical"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                          <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                          <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  </div>
                </li>
                <li className="timeline-widget-list">
                  <div className="d-flex align-items-top">
                    <div className="me-5 text-center">
                      <span className="d-block fs-20 fw-medium">31</span>
                      <span className="d-block fs-12 text-muted">Tue</span>
                    </div>
                    <div className="d-flex flex-wrap flex-fill align-items-center justify-content-between">
                      <div>
                        <p className="mb-1 text-truncate timeline-widget-content text-wrap">National Holiday - Dolore Ipsum</p>
                        <p className="mb-0 fs-12 lh-1 text-muted"><span className="badge bg-warning-transparent">Holiday</span></p>
                      </div>
                      <Dropdown>
                        <Dropdown.Toggle as='a' variant="" className="no-caret p-2 fs-16 text-muted" id="dropdown-basic">
                          <i className="fe fe-more-vertical"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                          <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                          <Dropdown.Item href="#/action-3">Something else here</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  </div>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={4}>
          <Card className="custom-card">
            <Card.Header>
              <div className="card-title">
                Traffic Sources
              </div>
            </Card.Header>
            <Card.Body>
              <div className="table-responsive">
                <table className="table table-bordered table-hover text-nowrap">
                  <thead>
                    <tr>
                      <th>Browser</th>
                      <th>Sessions</th>
                      <th>Views</th>
                      <th>Traffic</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-rounded avatar-sm p-2 bg-primary me-2">
                            <i className="ri-google-fill fs-18 text-fixed-white"></i>
                          </span>
                          <div className="fw-medium">Google</div>
                        </div>
                      </td>
                      <td>
                        <span><i className="ri-arrow-up-s-fill me-1 text-success align-middle fs-18"></i>23,379</span>
                      </td>
                      <td>
                        <span>16,890</span>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar bg-primary" role="progressbar" style={{ width: "34%" }} aria-valuenow={34} aria-valuemin={0} aria-valuemax={100}>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-rounded avatar-sm p-2 bg-primary me-2">
                            <i className="ri-safari-line fs-18 text-fixed-white"></i>
                          </span>
                          <div className="fw-medium">Safari</div>
                        </div>

                      </td>
                      <td>
                        <span><i className="ri-arrow-up-s-fill me-1 text-success align-middle fs-18"></i>78,973</span>
                      </td>
                      <td>
                        <span>29,906</span>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar bg-primary" role="progressbar" style={{ width: "58%" }} aria-valuenow={58} aria-valuemin={0} aria-valuemax={100}>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-rounded avatar-sm p-2 bg-primary me-2">
                            <i className="ri-opera-fill fs-18 text-fixed-white"></i>
                          </span>
                          <div className="fw-medium">Opera</div>
                        </div>

                      </td>
                      <td>
                        <span><i className="ri-arrow-up-s-fill me-1 text-success align-middle fs-18"></i>12,457</span>
                      </td>
                      <td>
                        <span>8,674</span>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar bg-primary" role="progressbar" style={{ width: "62%" }} aria-valuenow={62} aria-valuemin={0} aria-valuemax={100}>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-rounded avatar-sm p-2 bg-primary me-2">
                            <i className="ri-edge-fill fs-18 text-fixed-white"></i>
                          </span>
                          <div className="fw-medium">Edge</div>
                        </div>

                      </td>
                      <td>
                        <span><i className="ri-arrow-up-s-fill me-1 text-success align-middle fs-18"></i>8,570</span>
                      </td>
                      <td>
                        <span>4,980</span>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar bg-primary" role="progressbar" style={{ width: "71%" }} aria-valuenow={71} aria-valuemin={0} aria-valuemax={100}>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-rounded avatar-sm p-2 bg-primary me-2">
                            <i className="ri-firefox-fill fs-18 text-fixed-white"></i>
                          </span>
                          <div className="fw-medium">Firefox</div>
                        </div>

                      </td>
                      <td>
                        <span><i className="ri-arrow-up-s-fill me-1 text-success align-middle fs-18"></i>6,135</span>
                      </td>
                      <td>
                        <span>4,436</span>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar bg-primary" role="progressbar" style={{ width: "48%" }} aria-valuenow={48} aria-valuemin={0} aria-valuemax={100}>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-rounded avatar-sm p-2 bg-primary me-2">
                            <i className="ri-ubuntu-fill fs-18 text-fixed-white"></i>
                          </span>
                          <div className="fw-medium">Ubuntu</div>
                        </div>

                      </td>
                      <td>
                        <span><i className="ri-arrow-up-s-fill me-1 text-success align-middle fs-18"></i>4,789</span>
                      </td>
                      <td>
                        <span>2,447</span>
                      </td>
                      <td>
                        <div className="progress progress-xs">
                          <div className="progress-bar bg-primary" role="progressbar" style={{ width: "28%" }} aria-valuenow={28} aria-valuemin={0} aria-valuemax={100}>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Fragment >
  );
};

export default Widget;