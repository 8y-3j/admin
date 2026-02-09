import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, ListGroup, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';

const Walletintegration = () => {
    return (
        <Fragment>
            <Pageheader homepage='Wallet Integration' activepage='NFT' page='Wallet Integration' />
            <Row>
                <Col xl={3}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header>
                            <div className="card-title">
                                Choose Network
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <ListGroup variant="flush" className='nft-list'>
                                <ListGroup.Item as="li">
                                <Link to="#" className="stretched-link"></Link>
                                    <div className="d-flex align-items-center gap-2">
                                        <div>
                                            <span className="avatar avatar-rounded avatar-sm bg-light p-1">
                                                <img src={ALLImages('nft34')} alt="" />
                                            </span>
                                        </div>
                                        <div className="fs-14 fw-medium">Etherium</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as="li">
                                <Link to="#" className="stretched-link"></Link>
                                    <div className="d-flex align-items-center gap-2">
                                        <div>
                                            <span className="avatar avatar-rounded avatar-sm bg-light p-1">
                                                <img src={ALLImages('nft35')} alt="" />
                                            </span>
                                        </div>
                                        <div className="fs-14 fw-medium">Binance</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as="li">
                                <Link to="#" className="stretched-link"></Link>
                                    <div className="d-flex align-items-center gap-2">
                                        <div>
                                            <span className="avatar avatar-rounded avatar-sm bg-light p-1">
                                                <img src={ALLImages('nft36')} alt="" />
                                            </span>
                                        </div>
                                        <div className="fs-14 fw-medium">Solana</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as="li">
                                <Link to="#" className="stretched-link"></Link>
                                    <div className="d-flex align-items-center gap-2">
                                        <div>
                                            <span className="avatar avatar-rounded avatar-sm bg-light p-1">
                                                <img src={ALLImages('nft39')} alt="" />
                                            </span>
                                        </div>
                                        <div className="fs-14 fw-medium">Tezos</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as="li">
                                <Link to="#" className="stretched-link"></Link>
                                    <div className="d-flex align-items-center gap-2">
                                        <div>
                                            <span className="avatar avatar-rounded avatar-sm bg-light p-1">
                                                <img src={ALLImages('nft37')} alt="" />
                                            </span>
                                        </div>
                                        <div className="fs-14 fw-medium">Avalanche</div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as="li">
                                <Link to="#" className="stretched-link"></Link>
                                    <div className="d-flex align-items-center gap-2">
                                        <div>
                                            <span className="avatar avatar-rounded avatar-sm bg-light p-1">
                                                <img src={ALLImages('nft38')} alt="" />
                                            </span>
                                        </div>
                                        <div className="fs-14 fw-medium">Cardano</div>
                                    </div>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={9}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Choose Wallet
                            </div>
                            <div>
                                <button className="btn btn-secondary btn-wave">Add New Wallet</button>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <Row className="justify-content-center">
                                <Col xxl={3}>
                                    <Card className="custom-card nft-wallet active">
                                        <Card.Body className="p-3">
                                            <Link to="#" className="stretched-link"></Link>
                                            <div className="d-flex align-items-center justify-content-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded p-2 bg-light">
                                                        <img src={ALLImages('nft42')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <h6 className="fw-medium mb-0">MetaMask</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col xxl={3}>
                                    <Card className="custom-card nft-wallet">
                                        <Card.Body className="p-3">
                                            <Link to="#" className="stretched-link"></Link>
                                            <div className="d-flex align-items-center justify-content-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded p-2 bg-light">
                                                        <img src={ALLImages('nft41')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <h6 className="fw-medium mb-0">Enjin Wallet</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col xxl={3}>
                                    <Card className="custom-card nft-wallet">
                                        <Card.Body className="p-3">
                                            <Link to="#" className="stretched-link"></Link>
                                            <div className="d-flex align-items-center justify-content-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded bg-light">
                                                        <img src={ALLImages('nft43')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <h6 className="fw-medium mb-0">Trust Wallet</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col xxl={3}>
                                    <Card className="custom-card nft-wallet">
                                        <Card.Body className="p-3">
                                            <Link to="#" className="stretched-link"></Link>
                                            <div className="d-flex align-items-center justify-content-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <img src={ALLImages('nft40')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <h6 className="fw-medium mb-0">Coinbase Wallet</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col xxl={3}>
                                    <Card className="custom-card nft-wallet">
                                        <Card.Body className="p-3">
                                            <Link to="#" className="stretched-link"></Link>
                                            <div className="d-flex align-items-center justify-content-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded bg-light p-2">
                                                        <img src={ALLImages('nft44')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <h6 className="fw-medium mb-0">Lido</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col xxl={3}>
                                    <Card className="custom-card nft-wallet">
                                        <Card.Body className="p-3">
                                            <Link to="#" className="stretched-link"></Link>
                                            <div className="d-flex align-items-center justify-content-center gap-3">
                                                <div className="lh-1">
                                                    <span className="avatar avatar-rounded bg-light">
                                                        <img src={ALLImages('nft27')} alt="" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <h6 className="fw-medium mb-0">Huobi Wallet</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>
                        </Card.Body>
                        <div className="card-footer">
                            <div>
                                <button className="btn btn-success float-end btn-wave">Connect</button>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Walletintegration;