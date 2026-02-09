import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Card, Col, Dropdown, Form, Row } from 'react-bootstrap';
import { Amazon_Stock, Apple_Stock, Apple_marketcap_Stock, Microsoft_Stock, Nvidia_Stock, Portfolio_Value_Stock, Returns_rate_Stock, Total_Invested_Stock, Total_Investment_Stock } from '../../common/reusedcomponent/Chartfunctionality';
import { Link } from 'react-router-dom';

const Stock = () => {
    return (
        <Fragment>
            <Pageheader homepage='Stocks' activepage='Dashboards' page='Stocks' />

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between">
                                <Swiper className="swiper-basic"
                                    loop={true}
                                    spaceBetween={20}
                                    autoplay={{
                                        delay: 1000,
                                        disableOnInteraction: false,
                                    }}
                                    navigation={false}
                                    breakpoints={{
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
                                    }} modules={[Navigation, Autoplay, Pagination]}>
                                    <SwiperSlide>
                                        <div className="d-flex gap-2 flex-wrap align-items-center justify-content-between p-3 border rounded">
                                            <div className="d-flex flex-fill align-items-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <i className="bi bi-apple text-muted fs-18"></i>
                                                    </span>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="d-block mb-2 text-default">Apple</span>
                                                    <span className="d-block text-muted fs-12">$12,289.44</span>
                                                </div>
                                            </div>
                                            <div className="text-success fs-12 text-end">
                                                <span className="d-block">0.14%<i className="ti ti-arrow-bear-right"></i></span>
                                                <span className="d-block">+$1,780.80</span>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex gap-2 flex-wrap align-items-center justify-content-between p-3 border rounded">
                                            <div className="d-flex flex-fill align-items-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <i className="bi bi-currency-bitcoin text-warning fs-18"></i>
                                                    </span>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="d-block mb-2 text-default">Bitcoin</span>
                                                    <span className="d-block text-muted fs-12">$58,151.02</span>
                                                </div>
                                            </div>
                                            <div className="text-success fs-12 text-end">
                                                <span className="d-block">2.14%<i className="ti ti-arrow-bear-right"></i></span>
                                                <span className="d-block">+$5,745.62</span>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex gap-2 flex-wrap align-items-center justify-content-between p-3 border rounded">
                                            <div className="d-flex flex-fill align-items-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <i className="bi bi-card-list text-success fs-18"></i>
                                                    </span>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="d-block mb-2 text-default">Tesla</span>
                                                    <span className="d-block text-muted fs-12">$14,452.36</span>
                                                </div>
                                            </div>
                                            <div className="text-success fs-12 text-end">
                                                <span className="d-block">4.02%<i className="ti ti-arrow-bear-right"></i></span>
                                                <span className="d-block">+$4,125.63</span>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex gap-2 flex-wrap align-items-center justify-content-between p-3 border rounded">
                                            <div className="d-flex flex-fill align-items-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <i className="bi bi-gift text-primary fs-18"></i>
                                                    </span>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="d-block mb-2 text-default">Amazon</span>
                                                    <span className="d-block text-muted fs-12">$63,251.11</span>
                                                </div>
                                            </div>
                                            <div className="text-success fs-12 text-end">
                                                <span className="d-block">5.14%<i className="ti ti-arrow-bear-right"></i></span>
                                                <span className="d-block">+$936.30</span>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex flex-wrap align-items-center justify-content-between p-3 border rounded">
                                            <div className="d-flex flex-fill align-items-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <i className="bi bi-truck text-danger fs-18"></i>
                                                    </span>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="d-block mb-2 text-default">Aliexpress</span>
                                                    <span className="d-block text-muted fs-12">$5,401.50</span>
                                                </div>
                                            </div>
                                            <div className="text-success fs-12 text-end">
                                                <span className="d-block">3.32%<i className="ti ti-arrow-bear-right"></i></span>
                                                <span className="d-block">+$4,360.65</span>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex flex-wrap align-items-center justify-content-between p-3 border rounded">
                                            <div className="d-flex flex-fill align-items-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <i className="bi bi-phone text-secondary fs-18"></i>
                                                    </span>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="d-block mb-2 text-default">Samsung</span>
                                                    <span className="d-block text-muted fs-12">$10,732.12</span>
                                                </div>
                                            </div>
                                            <div className="text-success fs-12 text-end">
                                                <span className="d-block">1.24%<i className="ti ti-arrow-bear-right"></i></span>
                                                <span className="d-block">+$3,221.29</span>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="d-flex gap-2 flex-wrap align-items-center justify-content-between p-3 border rounded">
                                            <div className="d-flex flex-fill align-items-center">
                                                <div className="me-2">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <i className="bi bi-nvidia text-green fs-18"></i>
                                                    </span>
                                                </div>
                                                <div className="lh-1">
                                                    <span className="d-block mb-2 text-default">Nvidia</span>
                                                    <span className="d-block text-muted fs-12">$23,235.25</span>
                                                </div>
                                            </div>
                                            <div className="text-success fs-12 text-end">
                                                <span className="d-block">1.14%<i className="ti ti-arrow-bear-right"></i></span>
                                                <span className="d-block">+$5,745.62</span>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xxl={9}>
                    <Row>
                        <Col xxl={3} xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3 mb-3 flex-wrap">
                                        <div className="lh-1">
                                            <span className="avatar bg-primary-transparent">
                                                <i className="bi bi-apple fs-18"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="d-block fs-14">Apple</span>
                                            <span className="d-block text-muted fs-12">Apple Inc</span>
                                        </div>
                                        <div className="text-end">
                                            <span className="fs-12 text-muted">Apple</span>
                                            <span className="text-success fs-12 d-block">+0.28%</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                        <div>
                                            <span className="fs-11 text-muted">CURRENT VALUE</span>
                                            <span className="fs-20 d-block">$170.77</span>
                                        </div>
                                        <Apple_Stock />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xxl={3} xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3 mb-3 flex-wrap">
                                        <div className="lh-1">
                                            <span className="avatar bg-secondary-transparent">
                                                <i className="bi bi-nvidia fs-18"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="d-block fs-14">Nvidia</span>
                                            <span className="d-block text-muted fs-12">NVIDIA Corp</span>
                                        </div>
                                        <div className="text-end">
                                            <span className="fs-12 text-muted">Nvidia</span>
                                            <span className="text-danger fs-12 d-block">-0.93%</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                        <div>
                                            <span className="fs-11 text-muted">CURRENT VALUE</span>
                                            <span className="fs-20 d-block">$170.77</span>
                                        </div>
                                        <Nvidia_Stock />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xxl={3} xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3 mb-3 flex-wrap">
                                        <div className="lh-1">
                                            <span className="avatar bg-info-transparent">
                                                <i className="bi bi-amazon fs-18"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="d-block fs-14">Amazon</span>
                                            <span className="d-block text-muted fs-12">Amazon.com, Inc.</span>
                                        </div>
                                        <div className="text-end">
                                            <span className="fs-12 text-muted">Amazon</span>
                                            <span className="text-success fs-12 d-block">+0.29%</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                        <div>
                                            <span className="fs-11 text-muted">CURRENT VALUE</span>
                                            <span className="fs-20 d-block">133.09</span>
                                        </div>
                                        <Amazon_Stock />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xxl={3} xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3 mb-3 flex-wrap">
                                        <div className="lh-1">
                                            <span className="avatar bg-success-transparent">
                                                <i className="bi bi-microsoft fs-18"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <span className="d-block fs-14">Microsoft</span>
                                            <span className="d-block text-muted fs-12">Microsoft Corp</span>
                                        </div>
                                        <div className="text-end">
                                            <span className="fs-12 text-muted">Microsoft</span>
                                            <span className="text-success fs-12 d-block">+0.24%</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                                        <div>
                                            <span className="fs-11 text-muted">CURRENT VALUE</span>
                                            <span className="fs-20 d-block">$338.11</span>
                                        </div>
                                        <Microsoft_Stock />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="d-flex align-items-center gap-3">
                                        <div>
                                            <span className="avatar avatar-rounded bg-light">
                                                <i className="bi bi-apple fs-18 text-default"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <span className="d-block fs-14">AAPL</span>
                                            <span className="d-block fs-12 text-muted">Apple Inc</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center gap-2">
                                        <span className="text-muted">Year - </span>

                                        <Dropdown>
                                            <Dropdown.Toggle as='a' className="no-caret btn btn-light btn-sm border" variant="" id="dropdown-basic">2023<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#/action-1">2022</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">2021</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">2020</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <div className="d-flex flex-wrap alilgn-items-center justify-content-between p-3 bg-light">
                                        <div className="d-flex flex-fill gap-3">
                                            <div>
                                                <h5 className="text-primary">$12,390.02<span className="fs-12 ms-1 text-danger">0.14%<i className="ti ti-trending-down ms-1"></i></span></h5>
                                                <span className="d-block text-muted mb-1 fs-12"><span className="text-danger me-1">-89.75</span>. Today</span>
                                                <span className="d-block text-muted fs-11">Jun 17, 2023  11:25 AM  UTC +5:30</span>
                                            </div>
                                        </div>
                                        <div className="d-flex text-end">
                                            <div>
                                                <h6>AAPL</h6>
                                                <span className="d-block text-muted fs-11 mb-1">Apple Inc</span>
                                                <span className="d-block"><Link to="#" className="text-primary">+ Compare</Link></span>
                                            </div>
                                        </div>
                                    </div>
                                    <Apple_marketcap_Stock />
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title mb-2 mb-sm-0">
                                        Total Investments
                                    </div>
                                    <div className="btn-group" role="group" aria-label="Basic example">
                                        <button type="button" className="btn btn-primary btn-sm btn-wave waves-effect waves-light">1D</button>
                                        <button type="button" className="btn btn-primary-light btn-sm btn-wave waves-effect waves-light">1W</button>
                                        <button type="button" className="btn btn-primary-light btn-sm btn-wave waves-effect waves-light">1M</button>
                                        <button type="button" className="btn btn-primary-light btn-sm btn-wave waves-effect waves-light">3M</button>
                                        <button type="button" className="btn btn-primary-light btn-sm btn-wave waves-effect waves-light">6M</button>
                                        <button type="button" className="btn btn-primary-light btn-sm btn-wave waves-effect waves-light">1Y</button>
                                    </div>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <div className="d-flex alilgn-items-center justify-content-between gap-3 p-3 bg-light flex-wrap">
                                        <div className="d-flex flex-wrap flex-fill gap-3">
                                            <div>
                                                <span className="d-block text-muted mb-1">Invested Value</span>
                                                <span className="d-block">$1,290.94<span className="text-success ms-1 fs-12"><i className="ti ti-chevron-up"></i>1.22%</span></span>
                                                <div className="d-block text-muted fs-11 mt-3">Jun 17, 2023 11:25 AM UTC +5:30</div>
                                            </div>
                                            <div>
                                                <span className="d-block text-muted mb-1">Total Returns</span>
                                                <span className="d-block">$25,458.20<span className="text-success ms-1 fs-12"><i className="ti ti-chevron-up"></i>10.14%</span></span>
                                            </div>
                                        </div>
                                        <div className="d-flex flex-wrap gap-3 text-end">
                                            <div>
                                                <span className="d-block text-muted mb-1">Today Change</span>
                                                <span className="d-block">$112.09</span>
                                            </div>
                                            <div>
                                                <span className="d-block text-muted mb-1">Change In %</span>
                                                <span className="d-block">+0.01%<span className="text-success ms-1 fs-12"><i className="ti ti-chevron-up"></i>0.21%</span></span>
                                            </div>
                                        </div>
                                    </div>
                                    <Total_Investment_Stock />
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xxl={3}>
                    <Row>
                        <Col xxl={12} xl={6}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">My Watchlist</div>
                                    <button className="btn btn-sm btn-icon btn-light">
                                        <i className="ri-add-line"></i>
                                    </button>
                                </Card.Header>
                                <Card.Body>
                                    <ul className="list-unstyled watchlist-list">
                                        <li>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-sm bg-info-transparent">
                                                        <i className="bi bi-twitter fs-15"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block fs-14">TTR</span>
                                                    <span className="d-block text-muted fs-12">Twiter.com, Inc</span>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fs-15">$234.24</span>
                                                    <span className="text-danger fs-12">-0.28%</span>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-sm bg-dark-transparent">
                                                        <i className="bi bi-github fs-15"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block fs-14">GTHB</span>
                                                    <span className="d-block text-muted fs-12">Gituhb, Demo Inc</span>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fs-15">$345.53</span>
                                                    <span className="text-success fs-12">+0.56%</span>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-sm bg-warning-transparent">
                                                        <i className="bi bi-windows fs-15"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block fs-14">
                                                        MS</span>
                                                    <span className="d-block text-muted fs-12">Micorsoft, Inc</span>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fs-15">$1,233.67</span>
                                                    <span className="text-success fs-12">+1.98%</span>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-sm bg-danger-transparent">
                                                        <i className="bi bi-currency-bitcoin fs-15"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block fs-14">
                                                        Bitcoin</span>
                                                    <span className="d-block text-muted fs-12">Bioset Coin, Inc</span>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fs-15">$1,743.18</span>
                                                    <span className="text-success fs-12">+0.51%</span>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-sm bg-primary-transparent">
                                                        <i className="bi bi-bootstrap-fill fs-15"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block fs-14">
                                                        BS</span>
                                                    <span className="d-block text-muted fs-12">Boostrap, Inc</span>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fs-15">$162.63</span>
                                                    <span className="text-danger fs-12">-0.15%</span>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-sm bg-secondary-transparent">
                                                        <i className="bi bi-apple fs-15"></i>
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block fs-14">
                                                        AAPL</span>
                                                    <span className="d-block text-muted fs-12">Apple, Inc</span>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fs-15">$327.22</span>
                                                    <span className="text-success fs-12">+0.60%</span>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xxl={12} xl={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex gap-3 flex-wrap align-items-top justify-content-between">
                                        <div className="flex-fill d-flex align-items-top mb-4 mb-sm-0">
                                            <div className="me-3">
                                                <span className="avatar avatar-rounded bg-outline-primary">
                                                    <i className="ti ti-wallet fs-16"></i>
                                                </span>
                                            </div>
                                            <div>
                                                <span className="d-block text-muted">Total amount Invested</span>
                                                <span className="fs-16">$23,8998.99</span>
                                            </div>
                                        </div>
                                        <div>
                                            <Total_Invested_Stock />
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex gap-3 flex-wrap align-items-top justify-content-between">
                                        <div className="flex-fill d-flex align-items-top mb-4 mb-sm-0">
                                            <div className="me-3">
                                                <span className="avatar avatar-rounded bg-outline-warning">
                                                    <i className="ti ti-wallet fs-16"></i>
                                                </span>
                                            </div>
                                            <div>
                                                <span className="d-block text-muted">Portfolio Value</span>
                                                <span className="fs-16">$12,920.20<span className="text-success ms-1 fs-12 fw-normal"><i className="ti ti-arrow-narrow-up me-1"></i>0.89%</span></span>
                                            </div>
                                        </div>
                                        <div>
                                            <Portfolio_Value_Stock />
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex gap-3 flex-wrap align-items-top justify-content-between">
                                        <div className="flex-fill d-flex align-items-top mb-4 mb-sm-0">
                                            <div className="me-3">
                                                <span className="avatar avatar-rounded bg-outline-success">
                                                    <i className="ti ti-wallet fs-16"></i>
                                                </span>
                                            </div>
                                            <div>
                                                <span className="d-block text-muted">Returns Rate</span>
                                                <span className="fs-16">+12.08%<span className="text-danger ms-1 fs-12 fw-normal"><i className="ti ti-arrow-narrow-down me-1"></i>1.73%</span></span>
                                            </div>
                                        </div>
                                        <div>
                                            <Returns_rate_Stock />
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <Row>
                <Col xl={7}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Market Movers
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <div className="me-2">
                                    <Form.Control size='sm' type="text" placeholder="Search Any Stock" aria-label=".form-control-sm example" />
                                </div>
                                <Dropdown>
                                    <Dropdown.Toggle as='a' className="no-caret btn btn-primary-light btn-sm btn-wave waves-effect waves-light" variant="" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">New</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">Popular</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">Relevant</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="table-responsive">
                                <table className="table text-nowrap table-bordered border-primary">
                                    <thead>
                                        <tr>
                                            <th scope="col">Symbol</th>
                                            <th scope="col">Name</th>
                                            <th scope="col">Price</th>
                                            <th scope="col">1D Change</th>
                                            <th scope="col">1D Return %</th>
                                            <th scope="col">Volume</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <th scope="row">
                                                APPL
                                            </th>
                                            <td>
                                                App1e Inc.<span className="fw-normal text-primary fs-10 ms-1">NASDAQ</span>
                                            </td>
                                            <td>
                                                <span>$1,116.90</span>
                                            </td>
                                            <td>
                                                <span className="text-success">$28.9<i className="ti ti-arrow-bear-right"></i></span>
                                            </td>
                                            <td>
                                                <span className="text-success">6.8%</span>
                                            </td>
                                            <td>
                                                12,389.30
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">
                                                TTR
                                            </th>
                                            <td>
                                                Twiter.com Inc.<span className="fw-normal text-primary fs-10 ms-1">NYSE</span>
                                            </td>
                                            <td>
                                                <span>$993.21</span>
                                            </td>
                                            <td>
                                                <span className="text-success">$11.6<i className="ti ti-arrow-bear-right"></i></span>
                                            </td>
                                            <td>
                                                <span className="text-success">10.25%</span>
                                            </td>
                                            <td>
                                                32,125.03
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">
                                                BS
                                            </th>
                                            <td>
                                                Boostrap.com.<span className="fw-normal text-primary fs-10 ms-1">NSE</span>
                                            </td>
                                            <td>
                                                <span>$11.00</span>
                                            </td>
                                            <td>
                                                <span className="text-danger">$16.0<i className="ti ti-arrow-narrow-down"></i></span>
                                            </td>
                                            <td>
                                                <span className="text-danger">9.0%</span>
                                            </td>
                                            <td>
                                                27,911.16
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">
                                                NFLX
                                            </th>
                                            <td>
                                                Netfilx.com Inc.<span className="fw-normal text-primary fs-10 ms-1">LSE</span>
                                            </td>
                                            <td>
                                                <span>$161.72</span>
                                            </td>
                                            <td>
                                                <span className="text-danger">$9.8<i className="ti ti-arrow-narrow-down"></i></span>
                                            </td>
                                            <td>
                                                <span className="text-danger">17.8%</span>
                                            </td>
                                            <td>
                                                27,161.89
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">
                                                ION
                                            </th>
                                            <td>
                                                Ion.com Corp.<span className="fw-normal text-primary fs-10 ms-1">FSX</span>
                                            </td>
                                            <td>
                                                <span>$52.65</span>
                                            </td>
                                            <td>
                                                <span className="text-success">$14.2<i className="ti ti-arrow-bear-right"></i></span>
                                            </td>
                                            <td>
                                                <span className="text-success">30.2%</span>
                                            </td>
                                            <td>
                                                65,785.01
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={5}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Transaction History
                            </div>
                            <Dropdown>
                                <Dropdown.Toggle as='a' className="no-caret btn btn-primary-light btn-sm btn-wave waves-effect waves-light" variant="" id="dropdown-basic">All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Buy</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Sell</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <Card.Body>
                            <div className="table-responsive">
                                <table className="table text-nowrap table-bordered border-primary">
                                    <thead>
                                        <tr>
                                            <th scope="col">Symbol</th>
                                            <th scope="col">Date</th>
                                            <th scope="col">Type</th>
                                            <th scope="col">Amount</th>
                                            <th scope="col">Shares</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <th scope="row">
                                                EPA:THI
                                            </th>
                                            <td>
                                                12-06-2023
                                            </td>
                                            <td>
                                                <span className="badge bg-primary">Buy</span>
                                            </td>
                                            <td>
                                                <span className="text-danger">-$1,290</span>
                                            </td>
                                            <td>
                                                <span className="text-success">+20</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">
                                                EPA:SCB
                                            </th>
                                            <td>
                                                11-06-2023
                                            </td>
                                            <td>
                                                <span className="badge bg-primary">Buy</span>
                                            </td>
                                            <td>
                                                <span className="text-danger">-$2,150</span>
                                            </td>
                                            <td>
                                                <span className="text-success">+15</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">
                                                EPA:CGIO
                                            </th>
                                            <td>
                                                11-06-2023
                                            </td>
                                            <td>
                                                <span className="badge bg-warning">Sell</span>
                                            </td>
                                            <td>
                                                <span className="text-success">+$22,625</span>
                                            </td>
                                            <td>
                                                <span className="text-danger">-12</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">
                                                EPA:NTIX
                                            </th>
                                            <td>
                                                05-06-2023
                                            </td>
                                            <td>
                                                <span className="badge bg-primary">Buy</span>
                                            </td>
                                            <td>
                                                <span className="text-danger">-$3,680</span>
                                            </td>
                                            <td>
                                                <span className="text-success">+36</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">
                                                EPA:MOD
                                            </th>
                                            <td>
                                                20-05-2023
                                            </td>
                                            <td>
                                                <span className="badge bg-warning">Sell</span>
                                            </td>
                                            <td>
                                                <span className="text-success">+$30,750</span>
                                            </td>
                                            <td>
                                                <span className="text-danger">-25</span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Stock;