import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import ALLImages from '../../common/arreydata/Imagedata';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Badge, Button, ButtonGroup, Card, Col, Dropdown, Row, Pagination } from 'react-bootstrap';
import { Ada_Marketcap_Crypto, Binance_Crypto, Bitcoin_Crypto, Bnb_Marketcap_Crypto, Btc_Marketcap_Crypto, Cardano_Crypto, Crypto_Analysis, Etherium_Change_Crypto, Etherium_Crypto, Sol_Marketcap_Crypto, Solana_Crypto, Tether_Change_Crypto, Tether_Crypto } from '../../common/reusedcomponent/Chartfunctionality';

const Crypto = () => {
    return (
        <Fragment>
            <Pageheader homepage='Crypto' activepage='Dashboards' page='Crypto' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between">
                                <Swiper  loop={true} spaceBetween={20}
                                        autoplay={{
                                            delay: 1000,
                                            disableOnInteraction: false,
                                        }} breakpoints={{
                                            500: {
                                            slidesPerView: 2,
                                            },
                                            768: {
                                            slidesPerView: 3,
                                            },
                                            1024: {
                                            slidesPerView: 3,
                                            },
                                            1200: {
                                            slidesPerView: 3,
                                            },
                                            1400: {
                                            slidesPerView: 4,
                                            },
                                            1600: {
                                            slidesPerView: 5,
                                            },
                                            1800: {
                                            slidesPerView: 6,
                                            },
                                        }}
                                        navigation={false} modules={[Autoplay, Navigation]} className="mySwiper swiper swiper-basic" >
                                    <SwiperSlide>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="lh-1">
                                                <img src={ALLImages("svg3")} alt="" className="avatar avatar-sm" />
                                            </div>
                                            <div>Bitcoin - $34,563</div>
                                            <div className="text-green">+0.57%</div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="lh-1">
                                                <img src={ALLImages("svg4")} alt="" className="avatar avatar-sm" />
                                            </div>
                                            <div>Solana - $34,563</div>
                                            <div className="text-danger">-0.045%</div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="lh-1">
                                                <img src={ALLImages("svg5")} alt="" className="avatar avatar-sm" />
                                            </div>
                                            <div>Binance - $34,563</div>
                                            <div className="text-danger">-0.12%</div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="lh-1">
                                                <img src={ALLImages("svg6")} alt="" className="avatar avatar-sm" />
                                            </div>
                                            <div>Cardano - $34,563</div>
                                            <div className="text-green">+0.23%</div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="lh-1">
                                                <img src={ALLImages("svg7")} alt="" className="avatar avatar-sm" />
                                            </div>
                                            <div>Etherium - $34,563</div>
                                            <div className="text-green">+1.78%</div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="lh-1">
                                                <img src={ALLImages("svg8")} alt="" className="avatar avatar-sm" />
                                            </div>
                                            <div>Tether - $34,563</div>
                                            <div className="text-danger">-0.27%</div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="lh-1">
                                                <img src={ALLImages("svg9")} alt="" className="avatar avatar-sm invert-1" />
                                            </div>
                                            <div>XRP - $34,563</div>
                                            <div className="text-green">+0.34%</div>
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>


            <Row>
                <Col xxl={3} xl={6} lg={6} md={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div>
                                <img src={ALLImages("svg3")} className="crypto-main-card-icon" alt="" />
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <div className="d-flex align-items-center gap-3 flex-fill">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages("svg3")} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Bitcoin - BTC</div>
                                </div>
                                <div>
                                    <Badge bg="success-transparent">0.41%</Badge>
                                </div>
                            </div>
                            <div className="h4 mb-0">
                                0.8531 BTC
                            </div>
                            <span className="d-block text-muted ">
                                29471.02 USD
                            </span>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6} lg={6} md={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div>
                                <img src={ALLImages("svg7")} className="crypto-main-card-icon" alt="" />
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <div className="d-flex align-items-center gap-3 flex-fill">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages("svg7")} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Etherium - ETH</div>
                                </div>
                                <div>
                                    <Badge bg="success-transparent">1.18%</Badge>
                                </div>
                            </div>
                            <div className="h4 mb-0">
                                3.28353 ETH
                            </div>
                            <span className="d-block text-muted ">
                                5965.91 USD
                            </span>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6} lg={6} md={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div>
                                <img src={ALLImages("svg8")} className="crypto-main-card-icon" alt="" />
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <div className="d-flex align-items-center gap-3 flex-fill">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages("svg8")} alt="" />
                                        </span>
                                    </div>
                                    <div className="fs-14">Tether - USDT</div>
                                </div>
                                <div>
                                    <Badge bg="danger-transparent">-0.05%</Badge>
                                </div>
                            </div>
                            <div className="h4 mb-0">
                                302.1442 USDT
                            </div>
                            <span className="d-block text-muted ">
                                302.1442 USD
                            </span>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={3} xl={6} lg={6} md={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body>
                            <div>
                                <img src={ALLImages("svg9")} className="crypto-main-card-icon invert-1" alt="" />
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <div className="d-flex align-items-center gap-3 flex-fill">
                                    <div className="lh-1">
                                        <span className="avatar avatar-sm avatar-rounded">
                                            <img src={ALLImages("svg9")} alt="" className="invert-1" />
                                        </span>
                                    </div>
                                    <div className="fs-14">XRP - XRP</div>
                                </div>
                                <div>
                                    <Badge bg="success-transparent">0.01%</Badge>
                                </div>
                            </div>
                            <div className="h4 mb-0">
                                2452.234 XRP
                            </div>
                            <span className="d-block text-muted">
                                1385.24 USD
                            </span>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={4}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Market Cap
                            </div>

                            <Dropdown>
                                <Dropdown.Toggle as="a" variant="" className="no-caret p-2 fs-12 text-muted" id="dropdown-basic" aria-expanded="false">Sort By <i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">This Week</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Last Week</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">This Month</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <ul className="list-unstyled crypto-marketcap-list">
                                <li>
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="lh-1">
                                                <span className="avatar avatar-rounded p-2 bg-light">
                                                    <img src={ALLImages("svg3")} alt="" />
                                                </span>
                                            </div>
                                            <div className="flex-fill">
                                                <span className="d-block fs-15">Bitcoin</span>
                                                <span className="d-block text-muted">BTC</span>
                                            </div>
                                        </div>
                                        <Btc_Marketcap_Crypto />
                                        <div className="text-end w-sm-25">
                                            <span>$1.32 Trillion</span>
                                            <span className="d-block text-success">25.02%</span>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="lh-1">
                                                <span className="avatar avatar-rounded p-2 bg-light">
                                                    <img src={ALLImages("svg7")} alt="" />
                                                </span>
                                            </div>
                                            <div className="flex-fill">
                                                <span className="d-block fs-15">Etherium</span>
                                                <span className="d-block text-muted">ETH</span>
                                            </div>
                                        </div>
                                        <Etherium_Crypto />
                                        <div className="text-end w-sm-25">
                                            <span>$216.56 Billion</span>
                                            <span className="d-block text-success">0.78%</span>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="lh-1">
                                                <span className="avatar avatar-rounded p-2 bg-light">
                                                    <img src={ALLImages("svg8")} alt="" />
                                                </span>
                                            </div>
                                            <div className="flex-fill">
                                                <span className="d-block fs-15">Tether</span>
                                                <span className="d-block text-muted">USDT</span>
                                            </div>
                                        </div>
                                        <Tether_Crypto />
                                        <div className="text-end w-sm-25">
                                            <span>$84,610,539,823</span>
                                            <span className="d-block text-success">0.01%</span>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="lh-1">
                                                <span className="avatar avatar-rounded p-2 bg-light">
                                                    <img src={ALLImages("svg4")} alt="" />
                                                </span>
                                            </div>
                                            <div className="flex-fill">
                                                <span className="d-block fs-15">Solana</span>
                                                <span className="d-block text-muted">SOL</span>
                                            </div>
                                        </div>
                                        <Sol_Marketcap_Crypto />
                                        <div className="text-end w-sm-25">
                                            <span>$15,014,256,174</span>
                                            <span className="d-block text-success">8.80%</span>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="lh-1">
                                                <span className="avatar avatar-rounded p-2 bg-light">
                                                    <img src={ALLImages("svg6")} alt="" />
                                                </span>
                                            </div>
                                            <div className="flex-fill">
                                                <span className="d-block fs-15">Cardano</span>
                                                <span className="d-block text-muted">ADA</span>
                                            </div>
                                        </div>
                                        <Ada_Marketcap_Crypto />
                                        <div className="text-end w-sm-25">
                                            <span>$10.62 Billion</span>
                                            <span className="d-block text-success">1.36%</span>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="lh-1">
                                                <span className="avatar avatar-rounded p-2 bg-light">
                                                    <img src={ALLImages("svg5")} alt="" />
                                                </span>
                                            </div>
                                            <div className="flex-fill">
                                                <span className="d-block fs-15">Binance</span>
                                                <span className="d-block text-muted">BNB</span>
                                            </div>
                                        </div>
                                        <Bnb_Marketcap_Crypto />
                                        <div className="text-end w-sm-25">
                                            <span>$34.37 Billion</span>
                                            <span className="d-block text-success">0.35%</span>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={8}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title flex-fill">
                                Crypto Analysis
                            </div>
                            <ButtonGroup role="group" aria-label="Basic example">
                                <Button size='sm' variant='primary' className="btn-wave">1D</Button>
                                <Button size='sm' variant='primary-light' className="btn-wave">1W</Button>
                                <Button size='sm' variant='primary-light' className="btn-wave">1M</Button>
                                <Button size='sm' variant='primary-light' className="btn-wave">1Y</Button>
                            </ButtonGroup>
                            <Dropdown className='ms-2 btn-group'>
                                <Dropdown.Toggle as={ButtonGroup} className="btn btn-outline-light border btn-sm" variant="" id="dropdown-basic" aria-expanded="false">
                                    <span className="avatar avatar-xs avatar-rounded me-2 align-middle"><img src={ALLImages("svg3")} alt="" /></span>Bitcoin
                                </Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1"><span className="avatar avatar-xs avatar-rounded me-2 align-middle"><img src={ALLImages("svg7")} alt="" /></span>Etherium</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2"><span className="avatar avatar-xs avatar-rounded me-2 align-middle"><img src={ALLImages("svg8")} alt="" /></span>Tether</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3"><span className="avatar avatar-xs avatar-rounded me-2 align-middle"><img src={ALLImages("svg9")} alt="" /></span>XRP</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3"><span className="avatar avatar-xs avatar-rounded me-2 align-middle"><img src={ALLImages("svg10")} alt="" /></span>TRON</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>

                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex flex-wrap p-3 border-bottom border-block-end-dashed">
                                <div className="me-3">
                                    <span className="avatar avatar-md avatar-rounded p-2 bg-light">
                                        <img src={ALLImages("svg3")} alt="" />
                                    </span>
                                </div>
                                <div className="d-flex flex-wrap justify-content-sm-evenly flex-fill">
                                    <div className="m-sm-0 m-2">
                                        <span>Symbol</span>
                                        <p className="mb-0">BTC</p>
                                    </div>
                                    <div className="m-sm-0 m-2">
                                        <span>Price Benchmark</span>
                                        <p className="mb-0">128.00%</p>
                                    </div>
                                    <div className="m-sm-0 m-2">
                                        <span>Price (USD)</span>
                                        <p className="text-success mb-0">$34,254.80</p>
                                    </div>
                                    <div className="m-sm-0 m-2">
                                        <span>Change (24H)</span>
                                        <p className="text-danger mb-0">-0.24%</p>
                                    </div>
                                    <div className="m-sm-0 m-2">
                                        <span>Market Cap</span>
                                        <p className="mb-0">$1.32T</p>
                                    </div>
                                </div>
                            </div>
                            <Crypto_Analysis />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Recent Trades
                            </div>
                            <div>
                                <Button variant='primary-light'>View All</Button>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table card-table table-vcenter text-nowrap mb-0">
                                    <tbody className="active-tab">
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded me-2">
                                                            <img src={ALLImages("svg3")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Bitcoin - <span className="text-muted">(0.0092312)</span></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="avatar avatar-sm bg-success-transparent">
                                                    <i className="ti ti-trending-up fs-18"></i>
                                                </span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-center">
                                                    <div className="d-flex align-items-center fw-medium">
                                                        <span className="avatar avatar-sm avatar-rounded">
                                                            <img src={ALLImages("face4")} alt="" />
                                                        </span>
                                                        <span className="ms-2">Emiley Jackson</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="text-muted">24,Nov 2023</span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-end">
                                                    <span className="fs-12 text-muted mb-1">Delivered Time</span>
                                                    <p className="mb-0">04:24PM - 
                                                        <span className="fs-11 text-danger mx-1 fw-medium">Sent</span></p>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded me-2">
                                                            <img src={ALLImages("svg7")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Etherium - <span className="text-muted">(0.9207702)</span></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="avatar avatar-sm bg-danger-transparent">
                                                    <i className="ti ti-trending-down fs-18"></i>
                                                </span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-center">
                                                    <div className="d-flex align-items-center fw-medium">
                                                        <span className="avatar avatar-sm avatar-rounded">
                                                            <img src={ALLImages("face15")} alt="" />
                                                        </span>
                                                        <span className="ms-2">Jackie Shraff</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="text-muted">25,Jan 2024</span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-end">
                                                    <span className="fs-12 text-muted mb-1">Received Time</span>
                                                    <p className="mb-0">11:57PM -
                                                        <span className="fs-11 text-success mx-1 fw-medium">Received</span></p>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded me-2">
                                                            <img src={ALLImages("svg8")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Tether - <span className="text-muted">(0.83092333)</span></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="avatar avatar-sm bg-success-transparent">
                                                    <i className="ti ti-trending-up fs-18"></i>
                                                </span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-center">
                                                    <div className="d-flex align-items-center fw-medium">
                                                        <span className="avatar avatar-sm avatar-rounded">
                                                            <img src={ALLImages("face11")} alt="" />
                                                        </span>
                                                        <span className="ms-2">Toni Stark</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="text-muted">16,Jan 2024</span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-end">
                                                    <span className="fs-12 text-muted mb-1">Received Time</span>
                                                    <p className="mb-0">02:28AM -
                                                        <span className="fs-11 text-success mx-1 fw-medium">Received</span></p>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded me-2">
                                                            <img src={ALLImages("svg4")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Solana - <span className="text-muted">(0.0092363)</span></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="avatar avatar-sm bg-danger-transparent">
                                                    <i className="ti ti-trending-down fs-18"></i>
                                                </span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-center">
                                                    <div className="d-flex align-items-center fw-medium">
                                                        <span className="avatar avatar-sm avatar-rounded">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                        <span className="ms-2">Jessica May</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="text-muted">31,Dec 2023</span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-end">
                                                    <span className="fs-12 text-muted mb-1">Sent Time</span>
                                                    <p className="mb-0">10:08AM -
                                                        <span className="fs-11 text-info mx-1 fw-medium">Processing</span></p>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded me-2">
                                                            <img src={ALLImages("svg6")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Cardano - <span className="text-muted">(1.00009023)</span></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="avatar avatar-sm bg-success-transparent">
                                                    <i className="ti ti-trending-up fs-18"></i>
                                                </span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-center">
                                                    <div className="d-flex align-items-center fw-medium">
                                                        <span className="avatar avatar-sm avatar-rounded">
                                                            <img src={ALLImages("face12")} alt="" />
                                                        </span>
                                                        <span className="ms-2">Lieonel Marsi</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="text-muted">18,Jan 2024</span>
                                            </td>
                                            <td>
                                                <div className="align-items-center text-end">
                                                    <span className="fs-12 text-muted mb-1">Received Time</span>
                                                    <p className="mb-0">06:05PM -
                                                        <span className="fs-11 mx-1 text-success fw-medium">Received</span></p>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border-bottom-0">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded me-2">
                                                            <img src={ALLImages("svg5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Binance - <span className="text-muted">(22.345332)</span></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border-bottom-0">
                                                <span className="avatar avatar-sm bg-danger-transparent">
                                                    <i className="ti ti-trending-down fs-18"></i>
                                                </span>
                                            </td>
                                            <td className="border-bottom-0">
                                                <div className="align-items-center text-center">
                                                    <div className="d-flex align-items-center fw-medium">
                                                        <span className="avatar avatar-sm avatar-rounded">
                                                            <img src={ALLImages("face10")} alt="" />
                                                        </span>
                                                        <span className="ms-2">Christian Ronan</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border-bottom-0">
                                                <span className="text-muted">12,Dec 2023</span>
                                            </td>
                                            <td className="border-bottom-0">
                                                <div className="align-items-center text-end">
                                                    <span className="fs-12 text-muted mb-1">Received Time</span>
                                                    <p className="mb-0">12:23PM -
                                                        <span className="fs-11 mx-1 text-danger fw-medium">Sent</span></p>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={6}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header>
                            <div className="card-title">
                                Investments
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="fs-20 me-3 lh-1">
                                                        <span className="avatar avatar-sm bg-primary-transparent svg-primary crypto-investments"><svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24"><path d="M14.075,24v-3.188c3.779-0.207,6.305-1.167,6.642-4.756c0.264-2.88-1.084-4.165-3.223-4.682l0.001-0.002c1.289-0.665,2.109-1.846,1.919-3.811c-0.249-2.688-2.438-3.589-5.339-3.84V0h-2.256v3.619c-0.586,0-1.186,0.015-1.787,0.03V0.001H7.776v3.722c-0.829,0.025-1.795,0.013-4.526,0v2.422c1.781-0.032,2.715-0.147,2.929,1.004V17.34c-0.136,0.914-0.861,0.782-2.475,0.753L3.25,20.796c4.113,0,4.526,0.015,4.526,0.015v3.188h2.256v-3.143c0.615,0.015,1.216,0.015,1.787,0.015V24H14.075z M10.077,6.306c1.274,0,5.259-0.399,5.259,2.275c0,2.555-3.985,2.26-5.259,2.26V6.306z M10.077,18.106v-4.992c1.523,0,6.188-0.428,6.188,2.496C16.265,18.431,11.6,18.106,10.077,18.106z"></path></svg></span>
                                                    </div>
                                                    <div className="mt-1">
                                                        <h6 className="mb-0 fs-12 mb-0">BTC/USD</h6>
                                                        <span className="text-success fs-11"><i className="fa fa-caret-up me-1"></i>2.04%</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <h6 className="mb-0">$15,245</h6>
                                                <small className="fs-11 text-muted">340.5 USD</small>
                                            </td>
                                            <td>
                                                <div className="mb-0 d-flex align-items-center gap-1"><span className="badge badge-sm bg-danger-transparent text-danger">USD</span><span className="rtl-rotate"> <i className="bi bi-arrow-right-short text-muted fs-16"></i> </span> <span className="badge badge-sm bg-success-transparent text-success">BTC</span></div>
                                                <small className="fs-11 text-muted">1.00 = 0.0000121</small>
                                            </td>
                                            <td>
                                                <Badge bg="success-transparent">Completed</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="fs-20 me-3 lh-1">
                                                        <span className="avatar avatar-sm bg-secondary-transparent svg-secondary crypto-investments">
                                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path d="M65.7 96.4V128l39.2-55.1zM103.4 62.7L65.7 0v45.6zM65.7 49.2v38.9l37.4-21.9zM24.7 62.7L62.4 0v45.6zM62.4 49.2v38.9L24.9 66.2zM62.3 96.4V128L23.1 72.9z"></path></svg>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h6 className="mb-0 fs-12 mb-0">ETH/USD</h6>
                                                        <span className="text-success fs-11"><i className="fa fa-caret-up me-1"></i>3.05%</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <h6 className="mb-0">$10,283</h6>
                                                <small className="fs-11 text-muted">340.5 USD</small>
                                            </td>
                                            <td>
                                                <div className="mb-0 d-flex align-items-center gap-1"><span className="badge badge-sm bg-danger-transparent text-danger">USD</span><span className="rtl-rotate"> <i className="bi bi-arrow-right-short text-muted fs-16"></i> </span> <span className="badge badge-sm bg-success-transparent text-success">ETH</span></div>
                                                <small className="fs-11 text-muted">1.00 = 0.0475</small>
                                            </td>
                                            <td>
                                                <Badge bg="danger-transparent">Cancelled</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="fs-20 me-3 lh-1">
                                                        <span className="avatar avatar-sm bg-danger-transparent svg-danger  crypto-investments">
                                                            <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 32 32" viewBox="0 0 32 32"><path d="M21.022 3.305c.481 2.917 8.449 5.085 3.016 13.286-.086.129-.294.079-.314-.075-.435-3.378-1.004-5.469-3.349-6.963-.052-.033-.112-.048-.171-.033-.869.218-3.112 1.461-4.123 2.863-.052.072-.137.107-.224.09-1.878-.37-3.788-1.111-4.744-2.376-.068-.09-.186-.123-.284-.067-1.344.768-2.697 2.537-2.82 6.577-.005.169-.232.23-.314.082C4.249 10.48 6.491 6.091 11.736 4.097c.135-.051.281.034.312.175.456 2.061 2.844 3.936 3.67 4.532.132.095.303.015.332-.145.457-2.496 2.757-4.809 4.665-5.559C20.858 3.045 20.997 3.154 21.022 3.305zM16.5 21H15v-1h1.5c.275 0 .5.224.5.5S16.775 21 16.5 21zM18 23.5c0 .276-.225.5-.5.5.146 0-2.347 0-2.5 0v-1c-.103 0 2.321 0 2.5 0C17.775 23 18 23.224 18 23.5z"></path><path d="M16,14c-4.418,0-8,3.582-8,8s3.582,8,8,8s8-3.582,8-8S20.418,14,16,14z M17.35,26H17v1.5h-1V26h-1v1.5h-1V26h-0.5
                                                                    c-0.276,0-0.5-0.224-0.5-0.5c0-0.154,0-7.246,0-7c0-0.276,0.224-0.5,0.5-0.5H14v-1.5h1V18h1v-1.5h1v1.551
                                                                    c1.45,0.296,2.406,1.837,1.829,3.34c0.767,0.485,1.258,1.37,1.159,2.364C19.857,25.058,18.66,26,17.35,26z"></path></svg>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h6 className="mb-0 fs-12 mb-0">BSD/USD</h6>
                                                        <span className="text-danger fs-11"><i className="fa fa-caret-down me-1"></i>0.45%</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <h6 className="mb-0">$568.123</h6>
                                                <small className="fs-11 text-muted">198.2 USD</small>
                                            </td>
                                            <td>
                                                <div className="mb-0 d-flex align-items-center gap-1"><span className="badge badge-sm bg-danger-transparent text-danger">USD</span><span className="rtl-rotate"> <i className="bi bi-arrow-right-short text-muted fs-16"></i> </span> <span className="badge badge-sm bg-success-transparent text-success">BSD</span></div>
                                                <small className="fs-11 text-muted">1.00 = 0.00227</small>
                                            </td>
                                            <td>
                                                <Badge bg="warning-transparent">Pending</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="fs-20 me-3 lh-1">
                                                        <span className="avatar avatar-sm bg-success-transparent svg-success crypto-investments">
                                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path d="M3 99.8C5 94 6.8 88.6 8.8 83.1c.2-.5 1.2-1 1.8-1 3.3-.1 6.6 0 9.9 0h64.6c1.7 0 2.5-.5 3-2.2 3.6-10.6 7.3-21.2 11-31.8.2-.6.3-1.1.6-2H21.4c2-5.9 3.9-11.4 5.9-16.9.2-.4 1-.8 1.5-.8 2-.1 3.9 0 5.9 0 26.5 0 53 .2 79.6-.1 7.9-.1 16.3 6 12.9 17.6-2.5 8.7-5.8 17.1-8.7 25.6-1 2.9-2 5.9-3 8.7-3.7 10.2-11.2 16.3-21.5 19.2-.9.3-1.9.3-2.9.3H5.2c-.6.1-1.3.1-2.2.1z"></path><path d="M52.6 55.6c-2 5.6-3.9 10.9-5.9 16-.1.4-.9.7-1.4.7H.8c-.2 0-.4-.1-.8-.3 1.9-5.2 3.7-10.3 5.7-15.4.2-.5 1-1 1.5-1h45.4z"></path></svg>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h6 className="mb-0 fs-12 mb-0">DASH/USD</h6>
                                                        <span className="text-success fs-11"><i className="fa fa-caret-up me-1"></i>1.05%</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <h6 className="mb-0">$10,283</h6>
                                                <small className="fs-11 text-muted">273.5 USD</small>
                                            </td>
                                            <td>
                                                <div className="mb-0 d-flex align-items-center gap-1"><span className="badge badge-sm bg-danger-transparent text-danger">USD</span><span> <i className="bi bi-arrow-right-short text-muted fs-16"></i> </span> <span className="badge badge-sm bg-success-transparent text-success">DASH</span></div>
                                                <small className="fs-11 text-muted">1.00 = 0.00005</small>
                                            </td>
                                            <td>
                                                <Badge bg="success-transparent">Completed</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="fs-20 me-3 lh-1">
                                                        <span className="avatar avatar-sm bg-warning-transparent svg-warning crypto-investments">
                                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path d="M123 26.8c0 12.5-9.3 24.6-22.9 26.2-2.4.3-4.9.3-7.3.8-7.8 1.6-11.2 11.1-6 17.1 2.1 2.5 5.1 3.4 8.3 3.7 3.3.4 6.8.5 9.9 1.6 10.1 3.4 15.9 10.7 17.6 21.2 2.3 14.2-7.3 27-20.6 30-14.5 3.3-29.5-6.5-32.1-21.1-1.2-6.4.1-12.3 3-17.9 1.2-2.4 2.2-4.7 2.1-7.5-.2-4.4-3-8-7.4-9.5-3.8-1.3-8.1-.1-10.8 3.2-1.7 2.1-3.1 4.5-4.8 6.6-6.9 8.3-15.9 11.2-26.3 8.9-10.5-2.5-17.3-9.3-19.9-19.7C2 55.6 11.4 40.6 26.4 37.8c11-2.1 20 1.5 26.8 10.5 1.4 1.9 2.7 4.1 4.4 5.7 5.5 5.5 15.4 2.8 17.3-4.7.7-2.9.1-5.7-1.3-8.4-2.5-4.8-4.3-9.9-4.1-15.4C69.9 12.8 80 1.9 92.6.2c14.2-1.8 27.3 7.5 30 21.7.2 1.6.3 3.3.4 4.9z"></path></svg>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h6 className="mb-0 fs-12 mb-0">RIPPLE/USD</h6>
                                                        <span className="text-danger fs-11"><i className="fa fa-caret-down me-1"></i>0.45%</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <h6 className="mb-0">$568.123</h6>
                                                <small className="fs-11 text-muted">198.2 USD</small>
                                            </td>
                                            <td>
                                                <div className="mb-0 d-flex align-items-center gap-1"><span className="badge badge-sm bg-danger-transparent text-danger">USD</span><span className="rtl-rotate"> <i className="bi bi-arrow-right-short text-muted fs-16"></i> </span> <span className="badge badge-sm bg-success-transparent text-success">RIPPLE</span></div>
                                                <small className="fs-11 text-muted">1.00 = 0.00142</small>
                                            </td>
                                            <td>
                                                <Badge bg="success-transparent">Completed</Badge>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border-bottom-0">
                                                <div className="d-flex align-items-center">
                                                    <div className="fs-20 me-3 lh-1">
                                                        <span className="avatar avatar-sm bg-info-transparent svg-info crypto-investments">
                                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path d="M18.629 74.359c.934 3.61 4.17 6.009 7.707 6.009.654 0 1.318-.082 1.98-.254L36 78.124V120a8 8 0 0 0 8 8h53.652c4.418 0 8.831-3.484 9.856-7.782l2.289-8.436c1.024-4.298-1.727-7.782-6.145-7.782H65V70.054l12.374-3.204a8 8 0 0 0 5.74-9.75l-1.036-8.995c-.937-3.622-4.144-6.037-7.633-6.037-.63 0-1.27.08-1.908.244L65 44.264V8c0-4.418-4.582-8-9-8H44a8 8 0 0 0-8 8v44.334l-12.667 3.28a8 8 0 0 0-5.74 9.75l1.036 8.995zm5.707-14.873L40 55.431V8c0-2.206 1.794-4 4-4h12c2.43 0 5 2.056 5 4V49.431l12.54-3.246c.298-.078.603-.117.905-.117 1.677 0 3.166 1.147 3.697 2.816l1.1 9.218a4.005 4.005 0 0 1-2.87 4.876L61 66.958V108h42.652c.887 0 1.588.269 1.974.758.379.48.481 1.204.292 2.046l-2.27 8.367-.017.06-.014.06c-.598 2.508-3.386 4.709-5.965 4.709H44c-2.206 0-4-1.794-4-4V72.956l-12.687 3.286c-.32.083-.65.126-.977.126-1.723 0-3.241-1.136-3.77-2.79l-1.1-9.216a4.005 4.005 0 0 1 2.87-4.876z"></path><circle cx="48" cy="46" r="2"></circle><circle cx="74" cy="116.083" r="2"></circle><path d="M48 118h17a2 2 0 000-4H50V84.5a2 2 0 00-4 0V116a2 2 0 002 2zM48 40a2 2 0 002-2V14h3a2 2 0 000-4h-5a2 2 0 00-2 2v26a2 2 0 002 2z"></path></svg>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h6 className="mb-0 fs-12 mb-0">LTC/USD</h6>
                                                        <span className="text-success fs-11"><i className="fa fa-caret-up me-1"></i>2.13%</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border-bottom-0">
                                                <h6 className="mb-0">$12,5817</h6>
                                                <small className="fs-11 text-muted">298.5 USD</small>
                                            </td>
                                            <td className="border-bottom-0">
                                                <div className="mb-0 d-flex align-items-center gap-1"><span className="badge badge-sm bg-danger-transparent text-danger">USD</span><span className="rtl-rotate"> <i className="bi bi-arrow-right-short text-muted fs-16"></i> </span> <span className="badge badge-sm bg-success-transparent text-success">LTC</span></div>
                                                <small className="fs-11 text-muted">1.00 = 0.0321</small>
                                            </td>
                                            <td>
                                                <Badge bg="danger-transparent">Cancelled</Badge>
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
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">Crypto Currency Prices</div>
                            <ButtonGroup className="btn-group" role="group" aria-label="Basic example">
                                <Button size='sm' variant='primary' className="btn-wave waves-effect waves-light">1D</Button>
                                <Button size='sm' variant='primary-light' className="btn-wave waves-effect waves-light">1W</Button>
                                <Button size='sm' variant='primary-light' className="btn-wave waves-effect waves-light">1M</Button>
                                <Button size='sm' variant='primary-light' className="btn-wave waves-effect waves-light">1Y</Button>
                            </ButtonGroup>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table table-hover text-nowrap nft-table">
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th>#</th>
                                            <th>Currency Name</th>
                                            <th>Price</th>
                                            <th>24h %</th>
                                            <th>7d %</th>
                                            <th>Circulating supply</th>
                                            <th>Volume</th>
                                            <th>Market Cap</th>
                                            <th>1 Week change</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="text-center">
                                                <span className="fs-15 text-muted"><i className="ri-star-line"></i></span>
                                            </td>
                                            <td>
                                                1
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages("svg3")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Bitcoin</div>
                                                </div>
                                            </td>
                                            <td>
                                                $34,283.53
                                            </td>
                                            <td>
                                                <span className="text-green">39.23%</span>
                                            </td>
                                            <td>
                                                <span className="text-green">16.78%</span>
                                            </td>
                                            <td>
                                                19,528,893 BTC
                                            </td>
                                            <td>
                                                $17,031,617,150
                                            </td>
                                            <td>
                                                $669,649,033,571
                                            </td>
                                            <td>
                                                <Bitcoin_Crypto />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-center">
                                                <span className="fs-15 text-muted"><i className="ri-star-line"></i></span>
                                            </td>
                                            <td>
                                                2
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages("svg7")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Etherium</div>
                                                </div>
                                            </td>
                                            <td>
                                                $1,800.81

                                            </td>
                                            <td>
                                                <span className="text-green">58.63%</span>
                                            </td>
                                            <td>
                                                <span className="text-green">12.43%</span>
                                            </td>
                                            <td>
                                                120,269,517 ETH
                                            </td>
                                            <td>
                                                $7,487,642,074
                                            </td>
                                            <td>
                                                $216,466,869,907
                                            </td>
                                            <td>
                                                <Etherium_Change_Crypto />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-center">
                                                <span className="fs-15 text-muted"><i className="ri-star-line"></i></span>
                                            </td>
                                            <td>
                                                3
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages("svg8")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Tether - USDT</div>
                                                </div>
                                            </td>
                                            <td>
                                                $1.00
                                            </td>
                                            <td>
                                                <span className="text-green">49.30%</span>
                                            </td>
                                            <td>
                                                <span className="text-green">25.63%</span>
                                            </td>
                                            <td>
                                                84,605,973,813 USDT
                                            </td>
                                            <td>
                                                $28,979,751,192
                                            </td>
                                            <td>
                                                $84,641,938,780
                                            </td>
                                            <td>
                                                <Tether_Change_Crypto />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-center">
                                                <span className="fs-15 text-muted"><i className="ri-star-line"></i></span>
                                            </td>
                                            <td>
                                                4
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages("svg4")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Solana - SOL</div>
                                                </div>
                                            </td>
                                            <td>
                                                $35.97
                                            </td>
                                            <td>
                                                <span className="text-green">144.58%</span>
                                            </td>
                                            <td>
                                                <span className="text-green">53.26%</span>
                                            </td>
                                            <td>
                                                419,294,203 SOL
                                            </td>
                                            <td>
                                                $1,332,401,692
                                            </td>
                                            <td>
                                                $15,083,616,607
                                            </td>
                                            <td>
                                                <Solana_Crypto />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-center">
                                                <span className="fs-15 text-muted"><i className="ri-star-line"></i></span>
                                            </td>
                                            <td>
                                                5
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages("svg6")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Cardano - ADA</div>
                                                </div>
                                            </td>
                                            <td>
                                                $0.3008
                                            </td>
                                            <td>
                                                <span className="text-green">51.15%</span>
                                            </td>
                                            <td>
                                                <span className="text-green">37.25%</span>
                                            </td>
                                            <td>
                                                35,243,310,843 ADA
                                            </td>
                                            <td>
                                                $230,065,465
                                            </td>
                                            <td>
                                                $10,600,249,889
                                            </td>
                                            <td>
                                                <Cardano_Crypto />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-center border-bottom-0">
                                                <span className="fs-15 text-muted"><i className="ri-star-line"></i></span>
                                            </td>
                                            <td className="border-bottom-0">
                                                6
                                            </td>
                                            <td className="border-bottom-0">
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-sm">
                                                            <img src={ALLImages("svg5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="fs-14">Binance - BNB</div>
                                                </div>
                                            </td>
                                            <td className="border-bottom-0">
                                                $227.36
                                            </td>
                                            <td className="border-bottom-0">
                                                <span className="text-green">25.85%</span>
                                            </td>
                                            <td className="border-bottom-0">
                                                <span className="text-green">15.57%</span>
                                            </td>
                                            <td className="border-bottom-0">
                                                151,703,773 BNB
                                            </td>
                                            <td className="border-bottom-0">
                                                $277,569,562
                                            </td>
                                            <td className="border-bottom-0">
                                                $34,488,924,548
                                            </td>
                                            <td className="border-bottom-0">
                                                <Binance_Crypto />
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer">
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

export default Crypto;