import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, ListGroup, Pagination, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';


const Liveauction = () => {
    return (
        <Fragment>
            <Pageheader homepage='Live Auction' activepage='NFT' page='Live Auction' />

            <Row>
                <Col xxl={9} xl={9} lg={12}>
                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
                        <div className="nft-tag nft-tag-primary active">
                            <Link to="#" className="stretched-link"></Link>
                            <span className="nft-tag-icon"><i className="ti ti-world fs-20"></i></span>
                            <span className="nft-tag-text">All</span>
                        </div>
                        <div className="nft-tag nft-tag-secondary">
                            <Link to="#" className="stretched-link"></Link>
                            <span className="nft-tag-icon"><i className="ti ti-flame fs-20"></i></span>
                            <span className="nft-tag-text">New Trends</span>
                        </div>
                        <div className="nft-tag nft-tag-info">
                            <Link to="#" className="stretched-link"></Link>
                            <span className="nft-tag-icon"><i className="ti ti-palette fs-20"></i></span>
                            <span className="nft-tag-text">Art Work</span>
                        </div>
                        <div className="nft-tag nft-tag-success">
                            <Link to="#" className="stretched-link"></Link>
                            <span className="nft-tag-icon"><i className="ti ti-device-gamepad-2 fs-20"></i></span>
                            <span className="nft-tag-text">Games</span>
                        </div>
                        <div className="nft-tag nft-tag-danger">
                            <Link to="#" className="stretched-link"></Link>
                            <span className="nft-tag-icon"><i className="ti ti-tie fs-20"></i></span>
                            <span className="nft-tag-text">Fashion</span>
                        </div>
                        <div className="nft-tag nft-tag-warning">
                            <Link to="#" className="stretched-link"></Link>
                            <span className="nft-tag-icon"><i className="ti ti-music fs-20"></i></span>
                            <span className="nft-tag-text">Music</span>
                        </div>
                        <div className="nft-tag nft-tag-dark">
                            <Link to="#" className="stretched-link"></Link>
                            <span className="nft-tag-icon"><i className="ti ti-gift fs-20"></i></span>
                            <span className="nft-tag-text">Others</span>
                        </div>
                    </div>
                    <Row>
                        <h6 className="fw-medium mb-3">Live Auction:</h6>
                        <Col xxl={4} xl={4} lg={4} md={6} sm={12} className="col-12">
                            <Card className="custom-card overflow-hidden">
                                <img src={ALLImages('nft2')} className="card-img-top nft-image" alt="..." />
                                <Card.Body className="nft-body">
                                    <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-md">
                                                <img src={ALLImages('face10')} alt="" />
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
                                                <img src={ALLImages('svg1')} alt="" />
                                            </span>0.19ETH
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <div className="d-grid mb-4">
                                <button className="btn btn-primary btn-wave">Place Bid</button>
                            </div>
                        </Col>
                        <Col xxl={4} xl={4} lg={4} md={6} sm={12} className="col-12">
                            <Card className="custom-card overflow-hidden">
                                <img src={ALLImages('nft3')} className="card-img-top nft-image" alt="..." />
                                <Card.Body className="nft-body">
                                    <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-md">
                                                <img src={ALLImages('face5')} alt="" />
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
                                                <img src={ALLImages('svg1')} alt="" />
                                            </span>0.35ETH
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <div className="d-grid mb-4">
                                <button className="btn btn-primary btn-wave">Place Bid</button>
                            </div>
                        </Col>
                        <Col xxl={4} xl={4} lg={4} md={6} sm={12} className="col-12">
                            <Card className="custom-card overflow-hidden">
                                <img src={ALLImages('nft5')} className="card-img-top nft-image" alt="..." />
                                <Card.Body className="nft-body">
                                    <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-md">
                                                <img src={ALLImages('face7')} alt="" />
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
                                                <img src={ALLImages('svg1')} alt="" />
                                            </span>0.13ETH
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <div className="d-grid mb-4">
                                <button className="btn btn-primary btn-wave">Place Bid</button>
                            </div>
                        </Col>
                        <Col xxl={4} xl={4} lg={4} md={6} sm={12} className="col-12">
                            <Card className="custom-card overflow-hidden">
                                <img src={ALLImages('nft4')} className="card-img-top nft-image" alt="..." />
                                <Card.Body className="nft-body">
                                    <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-md">
                                                <img src={ALLImages('face10')} alt="" />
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
                                                <img src={ALLImages('svg1')} alt="" />
                                            </span>0.19ETH
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <div className="d-grid mb-4">
                                <button className="btn btn-primary btn-wave">Place Bid</button>
                            </div>
                        </Col>
                        <Col xxl={4} xl={4} lg={4} md={6} sm={12} className="col-12">
                            <Card className="custom-card overflow-hidden">
                                <img src={ALLImages('nft9')} className="card-img-top nft-image" alt="..." />
                                <Card.Body className="nft-body">
                                    <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-md">
                                                <img src={ALLImages('face5')} alt="" />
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
                                                <img src={ALLImages('svg1')} alt="" />
                                            </span>0.35ETH
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <div className="d-grid mb-4">
                                <button className="btn btn-primary btn-wave">Place Bid</button>
                            </div>
                        </Col>
                        <Col xxl={4} xl={4} lg={4} md={6} sm={12} className="col-12">
                            <Card className="custom-card overflow-hidden">
                                <img src={ALLImages('nft29')} className="card-img-top nft-image" alt="..." />
                                <Card.Body className="nft-body">
                                    <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                        <div className="me-2 lh-1">
                                            <span className="avatar avatar-rounded avatar-md">
                                                <img src={ALLImages('face7')} alt="" />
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
                                                <img src={ALLImages('svg1')} alt="" />
                                            </span>0.13ETH
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <div className="d-grid mb-4">
                                <button className="btn btn-primary btn-wave">Place Bid</button>
                            </div>
                        </Col>
                        <nav aria-label="Page navigation">
                            <Pagination className='mb-4 justify-content-end'>
                                <Pagination.Item disabled>Prev</Pagination.Item>
                                <Pagination.Item active>{1}</Pagination.Item>
                                <Pagination.Item>{2}</Pagination.Item>
                                <Pagination.Item>{3}</Pagination.Item>
                                <Pagination.Item>Next</Pagination.Item>
                            </Pagination>
                        </nav>
                    </Row>
                </Col>
                <Col xxl={3} xl={3} lg={12}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        Featured Creators
                                    </div>
                                    <div>
                                        <button className="btn btn-primary-light btn-sm btn-wave">View All</button>
                                    </div>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <ListGroup variant="flush">
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('nft2')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0 fw-medium">Joseph Smith<i className="bi bi-patch-check-fill text-success ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@josephsmith</span>
                                                    </div>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fw-medium text-success">+18.93ETH</span>
                                                    <span className="d-block text-muted fs-11">22 NFT's</span>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('nft18')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0 fw-medium">Elisha Sean<i className="bi bi-patch-check-fill text-success ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@elishasean</span>
                                                    </div>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fw-medium text-success">+12.45ETH</span>
                                                    <span className="d-block text-muted fs-11">17 NFT's</span>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('nft8')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0 fw-medium">Toni Stark<i className="bi bi-patch-check-fill text-success ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@jsontaylor</span>
                                                    </div>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fw-medium text-success">+11.25ETH</span>
                                                    <span className="d-block text-muted fs-11">15 NFT's</span>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('nft11')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0 fw-medium">Julia Camo<i className="bi bi-patch-check-fill text-success ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@juliacamo</span>
                                                    </div>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fw-medium text-success">+10.48ETH</span>
                                                    <span className="d-block text-muted fs-11">14 NFT's</span>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('nft22')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0 fw-medium">Charles Achilles<i className="bi bi-patch-check-fill text-success ms-2"></i></p>
                                                        <span className="fs-12 text-muted">@charlesachilles</span>
                                                    </div>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fw-medium text-success">+9.58ETH</span>
                                                    <span className="d-block text-muted fs-11">12 NFT's</span>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                <div className="d-flex align-items-center">
                                                    <div className="lh-1">
                                                        <span className="avatar avatar-md avatar-rounded me-2">
                                                            <img src={ALLImages('nft31')} alt="" />
                                                        </span>
                                                    </div>
                                                    <div className="align-items-center">
                                                        <p className="mb-0 fw-medium">Amanda Nanes<i className="bi bi-patch-check-fill text-success ms-2"></i></p>
                                                        <span className="fs-12 text-muted">amandananes@</span>
                                                    </div>
                                                </div>
                                                <div className="text-end">
                                                    <span className="d-block fw-medium text-success">+7.67ETH</span>
                                                    <span className="d-block text-muted fs-11">11 NFT's</span>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card overflow-hidden">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        Recent Activity
                                    </div>
                                    <Dropdown>
                                        <Dropdown.Toggle as='a' variant="" className="no-caret p-2 fs-12 text-muted" id="dropdown-basic">Today<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i></Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            <Dropdown.Item href="#/action-1">Today</Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">This Week</Dropdown.Item>
                                            <Dropdown.Item href="#/action-3">Last Week</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Card.Header>
                                <Card.Body className="p-0">
                                    <ListGroup variant="flush">
                                        <ListGroup.Item>
                                            <div className="d-flex gap-3 align-items-center flex-wrap">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-lg">
                                                        <img src={ALLImages('nft31')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <div className="mb-1"><Link to="#" className="fw-medium">DreamSpace</Link><span className="fs-12 text-muted ms-2 d-inline-block">24 mins ago</span></div>
                                                    <div className="fs-13">Purchsed from you by <Link className="text-decoration-underline" to="#">Mitchell</Link> for <span className="text-success fw-medium fs-12">0.57ETH</span>.</div>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>

                                            <div className="d-flex gap-3 align-items-center flex-wrap">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-lg">
                                                        <img src={ALLImages('nft25')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <div className="mb-1"><span className="fw-medium">DreamSpace</span><span className="fs-12 text-muted ms-2 d-inline-block">16 mins ago</span></div>
                                                    <div className="fs-13">You started following mark zensberg.</div>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex gap-3 align-items-center flex-wrap">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-lg">
                                                        <img src={ALLImages('nft21')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <div className="mb-1"><span className="fw-medium">Neo Nebulae</span><span className="fs-12 text-muted ms-2 d-inline-block">5 mins ago</span></div>
                                                    <div className="fs-13">Showed interest in purchasing <Link to="#" className="fs-12 text-warning fw-medium">NeoNebulae</Link>.</div>
                                                </div>
                                            </div>

                                        </ListGroup.Item>
                                        <ListGroup.Item>

                                            <div className="d-flex gap-3 align-items-center flex-wrap">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-lg">
                                                        <img src={ALLImages('nft26')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <div className="mb-1"><span className="fw-medium">Neo Nebulae</span><span className="fs-12 text-muted ms-2 d-inline-block">16 mins ago</span></div>
                                                    <div className="fs-13">Purchased from <Link to="#" className="text-decoration-underline">CyberCanvas</Link> for <span className="fw-medium fs-12 text-pink">1.345ETH</span>.</div>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Liveauction;