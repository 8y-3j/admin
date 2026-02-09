import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import ALLImages from '../../common/arreydata/Imagedata';
import { Badge, Button, ButtonGroup, Card, Col, Dropdown, Form, Pagination, Row } from 'react-bootstrap';
import { Alex_NFT, Alicia_NFT, Emiley_NFT, Jessica_NFT, Kiara_NFT, Statistics_NFT, Toni_NFT } from '../../common/reusedcomponent/Chartfunctionality';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';

const Nft = () => {
    return (
        <Fragment>
            <Pageheader homepage='NFT' activepage='Dashboards' page='NFT' />

            <Row>
                <Col xxl={9}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card overlay-card overflow-visible nft-banner">
                                <img src={ALLImages('nft23')} className="card-img rounded" alt="..." />
                                <div className="card-img-overlay d-flex flex-column p-0">
                                    <Card.Body className="nft-main d-flex align-items-center justify-content-between">
                                        <div>
                                            <h1 className="nft-title text-fixed-white mb-4">Discover, Sell, Collect and create your own NFT'S</h1>
                                            <div className="btn-list">
                                                <button className="btn btn-light rounded-pill btn-w-md">Discover Now</button>
                                                <button className="btn btn-white-transparent rounded-pill btn-w-md ms-1">Create</button>
                                            </div>
                                        </div>
                                        <div>
                                            <img src={ALLImages('nft24')} alt="" className="nft-main-image img-fluid d-xxl-block d-none" />
                                        </div>
                                    </Card.Body>
                                </div>
                            </Card>
                        </Col>
                        <Col xxl={12} xl={12} lg={12}>
                            <div className="mb-4 d-flex align-items-center justify-content-between">
                                <h6 className="mb-0">Top Auctions :</h6>
                                <div>
                                    <button className="btn btn-sm btn-primary-light btn-wave">View All</button>
                                </div>
                            </div>
                            <Row className="mb-4">
                                <Col xxl={4} xl={4} lg={4} md={4} sm={6} className="col-12">
                                    <Card className="custom-card overflow-hidden">
                                        <img src={ALLImages('nft2')} className="card-img-top nft-image" alt="..." />
                                        <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                            <div className="flex-fill">
                                                <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                    <i className="ri-heart-fill"></i>
                                                </button>
                                            </div>
                                            <div>
                                                <Badge className="nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.32k</Badge>
                                            </div>
                                        </div>
                                        <Card.Body className="nft-body">
                                            <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-2">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded avatar-md">
                                                        <img src={ALLImages('face10')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <p className="mb-0">Bloom NFT</p>
                                                    <p className="fs-12 op-8 mb-0">@bloom116</p>
                                                </div>
                                                <div className="mb-0 text-fixed-white nft-auction-time">
                                                    04hrs : 24m : 38s
                                                </div>
                                            </div>
                                            <p className="fs-15 mb-2 text-fixed-white">Color Abstract - NFT</p>
                                            <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                <div>
                                                    Highest Bid -
                                                </div>
                                                <div className="d-flex flex-wrap align-items-center lh-1">
                                                    <span className="avatar avatar-xs me-1">
                                                        <img src={ALLImages('svg1')} alt="" />
                                                    </span>0.19ETH
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                    <div className="d-grid">
                                        <button className="btn btn-primary btn-wave mb-md-0 mb-4">Place Bid</button>
                                    </div>
                                </Col>
                                <Col xxl={4} xl={4} lg={4} md={4} sm={6} className="col-12">
                                    <Card className="custom-card overflow-hidden">
                                        <img src={ALLImages('nft3')} className="card-img-top nft-image" alt="..." />
                                        <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                            <div className="flex-fill">
                                                <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                    <i className="ri-heart-fill"></i>
                                                </button>
                                            </div>
                                            <div>
                                                <Badge className="nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</Badge>
                                            </div>
                                        </div>
                                        <Card.Body className="nft-body">
                                            <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-2">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded avatar-md">
                                                        <img src={ALLImages('face5')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <p className="mb-0">Ergos NFT</p>
                                                    <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                </div>
                                                <div className="mb-0 text-fixed-white nft-auction-time">
                                                    04hrs : 24m : 38s
                                                </div>
                                            </div>

                                            <p className="fs-15 mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                            <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                <div>
                                                    Highest Bid -
                                                </div>
                                                <div className="d-flex flex-wrap align-items-center lh-1">
                                                    <span className="avatar avatar-xs me-1">
                                                        <img src={ALLImages('svg1')} alt="" />
                                                    </span>0.35ETH
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                    <div className="d-grid">
                                        <button className="btn btn-primary btn-wave mb-md-0 mb-4">Place Bid</button>
                                    </div>
                                </Col>
                                <Col xxl={4} xl={4} lg={4} md={4} sm={6} className="col-12">
                                    <Card className="custom-card overflow-hidden">
                                        <img src={ALLImages('nft5')} className="card-img-top nft-image" alt="..." />
                                        <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                            <div className="flex-fill">
                                                <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                    <i className="ri-heart-fill"></i>
                                                </button>
                                            </div>
                                            <div>
                                                <Badge className="nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>2.45k</Badge>
                                            </div>
                                        </div>
                                        <Card.Body className="nft-body">
                                            <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-2">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded avatar-md">
                                                        <img src={ALLImages('face7')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <p className="mb-0">Caros NFT</p>
                                                    <p className="fs-12 op-8 mb-0">@caros002</p>
                                                </div>
                                                <div className="mb-0 text-fixed-white nft-auction-time">
                                                    04hrs : 24m : 38s
                                                </div>
                                            </div>
                                            <p className="fs-15 mb-2 text-fixed-white">Space Fluid - NFT</p>
                                            <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                <div>
                                                    Highest Bid -
                                                </div>
                                                <div className="d-flex flex-wrap align-items-center lh-1">
                                                    <span className="avatar avatar-xs me-1">
                                                        <img src={ALLImages('svg1')} alt="" />
                                                    </span>0.13ETH
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                    <div className="d-grid">
                                        <button className="btn btn-primary btn-wave mb-md-0 mb-4">Place Bid</button>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                        <Col xxl={8} xl={8} lg={7} md={12} sm={12}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between flex-wrap">
                                    <div className="card-title">
                                        NFTs Statistics
                                    </div>
                                    <ButtonGroup  role="group" aria-label="Basic example">
                                        <Button variant='primary' size='sm' className="btn-wave">1D</Button>
                                        <Button variant='primary-light' size='sm' className="btn-wave">1W</Button>
                                        <Button variant='primary-light' size='sm' className="btn-wave">1M</Button>
                                        <Button variant='primary-light' size='sm' className="btn-wave">3M</Button>
                                        <Button variant='primary-light' size='sm' className="btn-wave">6M</Button>
                                        <Button variant='primary-light' size='sm' className="btn-wave">1Y</Button>
                                    </ButtonGroup>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <div className="d-flex flex-wrap p-3 border-bottom border-block-end-dashed flex-wrap gap-3">
                                        <div className="me-3">
                                            <span className="avatar avatar-md avatar-rounded p-2 bg-light">
                                                <img src={ALLImages('svg2')} alt="" />
                                            </span>
                                        </div>
                                        <div className="d-flex flex-wrap justify-content-evenly flex-fill flex-wrap gap-3">
                                            <div className="m-sm-0 m-2">
                                                <span>Symbol</span>
                                                <p className="mb-0">ETH</p>
                                            </div>
                                            <div className="m-sm-0 m-2">
                                                <span>Price Benchmark</span>
                                                <p className="mb-0">-0.39%</p>
                                            </div>
                                            <div className="m-sm-0 m-2">
                                                <span>Price (USD)</span>
                                                <p className="text-success mb-0">$1,212.67</p>
                                            </div>
                                            <div className="m-sm-0 m-2">
                                                <span>Change (24H)</span>
                                                <p className="text-danger mb-0">-0.14%</p>
                                            </div>
                                            <div className="m-sm-0 m-2">
                                                <span>Market Cap</span>
                                                <p className="mb-0">$148.20B</p>
                                            </div>
                                        </div>
                                    </div>
                                    <Statistics_NFT />
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xxl={4} xl={4} lg={5} md={12} sm={12}>
                            <div className="mb-3 d-flex align-items-center justify-content-between">
                                <h6 className="mb-0">Featured Collections :</h6>
                                <div>
                                    <button className="btn btn-sm btn-primary-light btn-wave waves-effect waves-light">View All</button>
                                </div>
                            </div>
                            <Swiper spaceBetween={30} centeredSlides={true} autoplay={{ delay: 2500, disableOnInteraction: false, }} modules={[Autoplay]} className="mySwiper pagination-dynamic text-start">
                                <SwiperSlide>
                                    <Card className="custom-card">
                                        <Card.Header>
                                            <div className="d-flex align-items-center justify-content-between flex-fill">
                                                <div>
                                                    <div className="text-muted fs-12 d-flex align-items-center">Collection Rank :
                                                        <span className="text-success fs-15 mb-0 ms-1">#1</span>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-rounded bg-light p-1 avatar-xs">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span>1.0979ETH</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card.Header>
                                        <Card.Header>
                                            <div className="d-flex align-items-center flex-fill">
                                                <div className="d-flex align-items-center flex-fill flex-fill">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-md avatar-rounded">
                                                            <img src={ALLImages('face15')} alt="" />
                                                            <Link to="#" className="badge rounded-pill bg-primary avatar-badge"><i className="ri-check-line align-mmiddle"></i></Link>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#">Simon Cowell</Link></p>
                                                        <p className="text-muted fs-12 mb-0">@simon</p>
                                                    </div>
                                                </div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </Card.Header>
                                        <Card.Body>
                                            <Row className="g-2">
                                                <div className="col-6">
                                                    <img src={ALLImages('nft6')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft7')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft8')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft9')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                            </Row>
                                        </Card.Body>
                                    </Card>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <Card className="custom-card">
                                        <Card.Header>
                                            <div className="d-flex align-items-center justify-content-between flex-fill">
                                                <div>
                                                    <div className="text-muted fs-12 d-flex align-items-center">Collection Rank :
                                                        <span className="fw-medium text-success fs-15 mb-0 ms-1">#2</span>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-rounded bg-light p-1 avatar-xs">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="fw-medium">1.0466ETH</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card.Header>
                                        <Card.Header>
                                            <div className="d-flex align-items-center flex-fill">
                                                <div className="d-flex align-items-center flex-fill">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-md avatar-rounded">
                                                            <img src={ALLImages('face5')} alt="" />
                                                            <Link to="#" className="badge rounded-pill bg-primary avatar-badge"><i className="ri-check-line align-mmiddle"></i></Link>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0 fw-medium"><Link to="#">Melissa Smith</Link></p>
                                                        <p className="text-muted fs-12 mb-0">@melissa</p>
                                                    </div>
                                                </div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </Card.Header>
                                        <Card.Body>
                                            <Row className="g-2">
                                                <div className="col-6">
                                                    <img src={ALLImages('nft11')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft12')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft13')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft14')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                            </Row>
                                        </Card.Body>
                                    </Card>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <Card className="custom-card">
                                        <Card.Header>
                                            <div className="d-flex align-items-center justify-content-between flex-fill">
                                                <div>
                                                    <div className="text-muted fs-12 d-flex align-items-center">Collection Rank :
                                                        <span className="fw-medium text-success fs-15 mb-0 ms-1">#3</span>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-rounded bg-light p-1 avatar-xs">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="fw-medium">1.0355ETH</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card.Header>
                                        <Card.Header>
                                            <div className="d-flex align-items-center flex-fill">
                                                <div className="d-flex align-items-center flex-fill">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-md avatar-rounded">
                                                            <img src={ALLImages('face10')} alt="" />
                                                            <Link to="#" className="badge rounded-pill bg-primary avatar-badge"><i className="ri-check-line align-mmiddle"></i></Link>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0 fw-medium"><Link to="#">Json Talor</Link></p>
                                                        <p className="text-muted fs-12 mb-0">@taylor</p>
                                                    </div>
                                                </div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </Card.Header>
                                        <Card.Body>
                                            <Row className="g-2">
                                                <div className="col-6">
                                                    <img src={ALLImages('nft10')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft15')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft17')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                                <div className="col-6">
                                                    <img src={ALLImages('nft16')} alt="" className="nft-featuredcollect-image" />
                                                </div>
                                            </Row>
                                        </Card.Body>
                                    </Card>
                                </SwiperSlide>
                            </Swiper>
                        </Col>
                    </Row>
                </Col>
                <Col xxl={3}>
                    <Row>
                        <Col xxl={12} md={6} xl={4}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        Trending Collectors
                                    </div>
                                    <Dropdown>
                                        <Dropdown.Toggle as='a' className="no-caret btn btn-icon btn-sm btn-light" variant="" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>

                                        <Dropdown.Menu>
                                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                            <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Card.Header>
                                <Card.Body>
                                    <ul className="list-unstyled nft-trending-collectors">
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('face4')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Amanda Nanes<i className="bi bi-check-circle-fill align-middle text-green ms-2"></i></p>
                                                        <span className="fs-12 text-muted">amandananes@</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button className="btn btn-sm btn-secondary btn-wave rounded-pill">Following</button>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('face15')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Charles Achilles<i className="bi bi-check-circle-fill align-middle text-green ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@charlesachilles</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button className="btn btn-sm btn-outline-secondary btn-wave rounded-pill">Follow</button>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('face5')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Julia Camo<i className="bi bi-check-circle-fill align-middle text-green ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@juliacamo</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button className="btn btn-sm btn-outline-secondary btn-wave rounded-pill">Follow</button>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('face12')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Toni Stark<i className="bi bi-check-circle-fill align-middle text-green ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@jsontaylor</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button className="btn btn-sm btn-outline-secondary btn-wave rounded-pill">Follow</button>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('face5')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Elisha Sean<i className="bi bi-check-circle-fill align-middle text-green ms-2"></i></p>
                                                        <span className="fs-12 text-muted">elishasean</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button className="btn btn-sm btn-outline-secondary btn-wave rounded-pill">Follow</button>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('face13')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Joseph Smith<i className="bi bi-check-circle-fill align-middle text-green ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@josephsmith</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button className="btn btn-sm btn-outline-secondary btn-wave rounded-pill">Follow</button>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('face10')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0">Sean Abott<i className="bi bi-check-circle-fill align-middle text-green ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@seanabott</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button className="btn btn-sm btn-outline-secondary btn-wave rounded-pill">Follow</button>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xxl={12} md={6} xl={4}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        Top Drops
                                    </div>
                                    <Dropdown>
                                        <Dropdown.Toggle as='a' className="no-caret p-2 fs-12 text-muted" variant="" id="dropdown-basic">View All<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

                                        <Dropdown.Menu>
                                            <Dropdown.Item href="#/action-1">Today</Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">This Week</Dropdown.Item>
                                            <Dropdown.Item href="#/action-3">Last Week</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Card.Header>
                                <Card.Body>
                                    <ul className="list-unstyled top-drops-list">
                                        <li>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('nft6')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block">Pixel Pioneers</span>
                                                    <span className="fs-12 text-muted">Sold at 1.25 BTC</span>
                                                </div>
                                                <div className="text-muted">4 hrs ago</div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('nft7')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block">Nifty Notions</span>
                                                    <span className="fs-12 text-muted">Sold at 0.64 BTC</span>
                                                </div>
                                                <div className="text-muted">2 days ago</div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('nft8')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block">NFT Nexus</span>
                                                    <span className="fs-12 text-muted">Sold at 0.51 BTC</span>
                                                </div>
                                                <div className="text-muted">12 hrs ago</div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('nft1')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block">BlockBeauty</span>
                                                    <span className="fs-12 text-muted">Sold at 0.80 BTC</span>
                                                </div>
                                                <div className="text-muted">1 hr ago</div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded">
                                                        <img src={ALLImages('nft10')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="flex-fill">
                                                    <span className="d-block">Adobeanachy</span>
                                                    <span className="fs-12 text-muted">Sold at 1.27 BTC</span>
                                                </div>
                                                <div className="text-muted">24 mins ago</div>
                                            </div>
                                        </li>
                                    </ul>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xxl={12} xl={4}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        Trending Creators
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
                                <Card.Body className="p-0" id="top-collector">
                                    <div className="table-responsive">
                                        <table className="table table-hover text-nowrap">
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-2">
                                                                <span className="avatar avatar-md p-2 avatar-rounded bg-light">
                                                                    <img src={ALLImages('face5')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="fw-medium">Alicia Smith</div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Alicia_NFT/>
                                                    </td>
                                                    <td className="text-end">
                                                        <p className="mb-0">$9,223.46</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-2">
                                                                <span className="avatar avatar-md p-2 avatar-rounded bg-light">
                                                                    <img src={ALLImages('face15')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="fw-medium">Alex Carey</div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Alex_NFT/>
                                                    </td>
                                                    <td className="text-end">
                                                        <p className="mb-0">$17,239.09</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-2">
                                                                <span className="avatar avatar-md p-2 avatar-rounded bg-light">
                                                                    <img src={ALLImages('face4')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="fw-medium">Emiley Jack</div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Emiley_NFT/>
                                                    </td>
                                                    <td className="text-end">
                                                        <p className="mb-0">$5,902.83</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-2">
                                                                <span className="avatar avatar-md p-2 avatar-rounded bg-light">
                                                                    <img src={ALLImages('face3')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="fw-medium">Jessica</div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Jessica_NFT/>
                                                    </td>
                                                    <td className="text-end">
                                                        <p className="mb-0">$3,993.09</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-2">
                                                                <span className="avatar avatar-md p-2 avatar-rounded bg-light">
                                                                    <img src={ALLImages('face11')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="fw-medium">Toni Stark</div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Toni_NFT/>
                                                    </td>
                                                    <td className="text-end">
                                                        <p className="mb-0">$12,124.34</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="border-bottom-0">
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-2">
                                                                <span className="avatar avatar-md p-2 avatar-rounded bg-light">
                                                                    <img src={ALLImages('face2')} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="fw-medium">Kiara May</div>
                                                        </div>
                                                    </td>
                                                    <td className="border-bottom-0">
                                                        <Kiara_NFT/>
                                                    </td>
                                                    <td className="border-bottom-0 text-end">
                                                        <p className="mb-0">$2,534.56</p>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Trending NFTs
                            </div>
                            <div className="d-flex">
                                <div className="me-3">
                                    <Form.Control size='sm' type="text" placeholder="Search Here" aria-label=".form-control-sm example" />
                                </div>
                                <Dropdown>
                                    <Dropdown.Toggle as='a' className="no-caret btn btn-primary btn-sm btn-wave waves-effect waves-light" variant="" aria-expanded="false" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block d-inline-block"></i></Dropdown.Toggle>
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
                                <table className="table table-hover text-nowrap nft-table">
                                    <thead>
                                        <tr>
                                            <th>Collection</th>
                                            <th>Rank</th>
                                            <th>Volume</th>
                                            <th>24h %</th>
                                            <th>7d %</th>
                                            <th>Floor Price</th>
                                            <th>Items</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-md avatar-rounded">
                                                            <img src={ALLImages('nft1')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">Starter Sense NFT</Link></p>
                                                        <Link to="#" className="fs-12 text-muted fw-normal" title="creator_name">@irukasensei229</Link>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span className="fw-medium text-primary">#1</span></td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">2.56ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="text-success"><i className="ti ti-trending-up me-1 align-middle d-inline-block"></i>15.2%</span>
                                            </td>
                                            <td><span className="text-success"><i className="ti ti-trending-up me-1 align-middle d-inline-block"></i>3.1%</span></td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">2.31ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>12.4K</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-md avatar-rounded">
                                                            <img src={ALLImages('nft2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">Lorem Kekkei</Link></p>
                                                        <Link to="#" className="fs-12 text-muted fw-normal" title="creator_name">@clansound209</Link>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span className="fw-medium text-primary">#2</span></td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">1.25ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="text-success"><i className="ti ti-trending-up me-1 align-middle d-inline-block"></i>3.7%</span>
                                            </td>
                                            <td><span className="text-danger"><i className="ti ti-trending-down me-1 align-middle d-inline-block"></i>0.5%</span></td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">0.25ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>10.1K</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-md avatar-rounded">
                                                            <img src={ALLImages('nft24')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">NFT Uchiha</Link></p>
                                                        <Link to="#" className="fs-12 text-muted fw-normal" title="creator_name">@sasukeuhi990</Link>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span className="fw-medium text-primary">#3</span></td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">2,092ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span className="text-danger"><i className="ti ti-trending-down me-1 align-middle d-inline-block"></i>23.1%</span></td>
                                            <td>
                                                <span className="text-success"><i className="ti ti-trending-up me-1 align-middle d-inline-block"></i>9.12%</span>
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name"> 2,000ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>52.7K</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-md avatar-rounded">
                                                            <img src={ALLImages('nft3')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">
                                                            Lorem Ipsum Uch</Link></p>
                                                        <Link to="#" className="fs-12 text-muted fw-normal" title="creator_name">@kakashi092</Link>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span className="fw-medium text-primary">#4</span></td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name"> 36.25ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span className="text-danger"><i className="ti ti-trending-down me-1 align-middle d-inline-block"></i>5.2%</span></td>
                                            <td>
                                                <span className="text-danger"><i className="ti ti-trending-down me-1 align-middle d-inline-block"></i>4.1%</span>
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">30.12ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>31.4K</td>
                                        </tr>
                                        <tr>
                                            <td className="border-bottom-0">
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-md avatar-rounded">
                                                            <img src={ALLImages('nft8')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">
                                                            Ivan Shomer Har</Link></p>
                                                        <Link to="#" className="fs-12 text-muted fw-normal" title="creator_name">@narutouze025</Link>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border-bottom-0"><span className="fw-medium text-primary">#5</span></td>
                                            <td className="border-bottom-0">
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">12.52ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border-bottom-0"><span className="text-success"><i className="ti ti-trending-up me-1 align-middle d-inline-block"></i>7.0%</span></td>
                                            <td className="border-bottom-0">
                                                <span className="text-success"><i className="ti ti-trending-up me-1 align-middle d-inline-block"></i>12.5%</span>
                                            </td>
                                            <td className="border-bottom-0">
                                                <div className="d-flex align-items-center">
                                                    <div className="me-2 lh-1">
                                                        <span className="avatar avatar-xs avatar-rounded">
                                                            <img src={ALLImages('svg2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0"><Link to="#" title="nft_name">12.50ETH</Link></p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border-bottom-0">121.5K</td>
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

export default Nft;