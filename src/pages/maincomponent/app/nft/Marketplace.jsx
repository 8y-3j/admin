import { Fragment } from 'react';
import { Card, Col, Dropdown, Nav, Pagination, Row, Tab } from 'react-bootstrap';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import ALLImages from '../../../common/arreydata/Imagedata';

const Marketplace = () => {
    return (
        <Fragment>
            <Pageheader homepage='Market Place' activepage='NFT' page='Market Place' />

            <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                <Row>
                    <Col xl={12}>
                        <Card className="custom-card">
                            <Card.Body>
                                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                    <div>
                                        <Nav as='ul' variant="pills" className="nav-tabs-header mb-0">
                                            <Nav.Item as='li'><Nav.Link eventKey="first">All</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="second">Art</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="third">Gaming</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="fourth">Domain</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="fifth">Music</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="sixth">Real Estate</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="seventh">Sports</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="eigth">Fashion</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="ninth">Avatars</Nav.Link></Nav.Item>
                                            <Nav.Item as='li'><Nav.Link eventKey="tenth">Memes</Nav.Link></Nav.Item>
                                        </Nav>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <button type="button" className="btn btn-sm btn-secondary btn-wave">Filters</button>
                                        <Dropdown>
                                            <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-sm btn-wave btn-primary waves-effect waves-light" id="dropdown-basic">Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <div className='dropdown-item' style={{ cursor: 'pointer' }}>New Collection</div>
                                                <div className='dropdown-item' style={{ cursor: 'pointer' }}>High - Low</div>
                                                <div className='dropdown-item' style={{ cursor: 'pointer' }}>Low - High</div>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <Row>
                    <Col xl={12}>
                        <Tab.Content>
                            <Tab.Pane className='p-0 border-0' eventKey="first">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft2')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.32k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face10")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Bloom NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@bloom116</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Color Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.19ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft3')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft5')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>2.45k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face7")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Caros NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@caros002</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Space Fluid - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.13ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft4')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.32k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face10")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Bloom NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@bloom116</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Color Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.19ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft9')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <p className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </p>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft29')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>2.45k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face7")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Caros NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@caros002</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Space Fluid - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.13ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft11')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft12')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>2.45k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="h-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face7")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Caros NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@caros002</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Space Fluid - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.13ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <nav aria-label="Page navigation">
                                        <Pagination className='justify-content-end mb-4'>
                                            <Pagination.Item disabled>Previous</Pagination.Item>
                                            <Pagination.Item>{1}</Pagination.Item>
                                            <Pagination.Item>{2}</Pagination.Item>
                                            <Pagination.Item>{3}</Pagination.Item>
                                            <Pagination.Item>Next</Pagination.Item>
                                        </Pagination>
                                    </nav>

                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="second">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft10')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.32k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face10")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Bloom NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@bloom116</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Color Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.19ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <p className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </p>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft14')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>2.45k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face7")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Caros NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@caros002</p>
                                                    </div>
                                                    <p className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </p>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Space Fluid - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.13ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="third">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft10')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.32k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face10")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Bloom NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@bloom116</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Color Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.19ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <p className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </p>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="fourth">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="fifth">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="sixth">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="seventh">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>

                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="eigth">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="ninth">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                            <Tab.Pane className='p-0 border-0' eventKey="tenth">
                                <Row>
                                    <Col xxl={3} xl={4} lg={4} md={6} sm={12} className="col-12">
                                        <Card className="custom-card overflow-hidden">
                                            <img src={ALLImages('nft13')} className="card-img-top nft-image" alt="..." />
                                            <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                                <div className="flex-fill">
                                                    <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                                        <i className="ri-heart-fill"></i>
                                                    </button>
                                                </div>
                                                <div>
                                                    <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>1.26k</span>
                                                </div>
                                            </div>
                                            <div className="card-body nft-body">
                                                <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-rounded avatar-md">
                                                            <img src={ALLImages("face5")} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <p className="mb-0 fw-medium">Ergos NFT</p>
                                                        <p className="fs-12 op-8 mb-0">@ergos900</p>
                                                    </div>
                                                    <div className="mb-0 text-fixed-white nft-auction-time">
                                                        04hrs : 24m : 38s
                                                    </div>
                                                </div>
                                                <p className="fs-15 fw-medium mb-2 text-fixed-white">Fluid Abstract - NFT</p>
                                                <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                                    <div className="fw-medium">
                                                        Highest Bid -
                                                    </div>
                                                    <div className="d-flex flex-wrap align-items-center lh-1">
                                                        <span className="avatar avatar-xs me-1">
                                                            <img src={ALLImages("svg1")} alt="" />
                                                        </span>0.35ETH
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                        <div className="d-grid mb-4">
                                            <button className="btn btn-primary btn-wave">Place Bid</button>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Pane>
                        </Tab.Content>
                    </Col>
                </Row>
            </Tab.Container>
        </Fragment>
    );
};

export default Marketplace;