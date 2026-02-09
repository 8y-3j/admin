import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Form, InputGroup, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';

const Wallet = () => {
    return (
        <Fragment>
            <Pageheader homepage='Wallet' activepage='Crypto' page='Wallet' />
            <Row>
                <Col xl={8}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        BTC Wallet Address
                                    </div>
                                    <div>
                                        <button className="btn btn-primary-ghost btn-wave">Connect</button>
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <div className="d-flex align-items-center flex-wrap justify-content-between gap-4 mb-3">
                                        <div className="flex-fill">
                                            <Form.Label htmlFor="btc-wallet-address1">Wallet Address</Form.Label>
                                            <InputGroup>
                                                <Form.Control placeholder="Placeholder" aria-label="Placeholder" aria-describedby="basic-addon1" defaultValue='afb0dc8bc84625587b85415c86ef43ed8df' />
                                                <Button>Copy</Button>
                                            </InputGroup>
                                        </div>
                                        <div>
                                            <span className="avatar avatar-xxl border">
                                                <img src={ALLImages('media68')} className="p-1 qr-image" alt="" />
                                            </span>
                                        </div>
                                    </div>
                                    <Row className="gy-3">
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-success-transparent">
                                                            <i className="ti ti-arrow-narrow-down fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Received</span>
                                                        <span className="d-block fw-medium">6.2834 <span className="fs-12 text-muted fw-normal">BTC</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-danger-transparent">
                                                            <i className="ti ti-arrow-narrow-up fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Sent</span>
                                                        <span className="d-block fw-medium">2.7382 <span className="fs-12 text-muted fw-normal">BTC</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-secondary-transparent">
                                                            <i className="ti ti-wallet fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Wallet Balance</span>
                                                        <span className="d-block fw-medium">12.5232 <span className="fs-12 text-muted fw-normal">BTC</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        ETH Wallet Address
                                    </div>
                                    <div>
                                        <button className="btn btn-primary-ghost btn-wave">Connect</button>
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <div className="d-flex align-items-center flex-wrap justify-content-between gap-4 mb-3">
                                        <div className="flex-fill">
                                            <Form.Label htmlFor="btc-wallet-address2">Wallet Address</Form.Label>
                                            <InputGroup>
                                                <Form.Control placeholder="Placeholder" aria-label="Placeholder" aria-describedby="basic-addon1" defaultValue='afb0dc8bc84625587b85415c86ef43ed8df' />
                                                <Button>Copy</Button>
                                            </InputGroup>
                                        </div>
                                        <div>
                                            <span className="avatar avatar-xxl border">
                                                <img src={ALLImages('media68')} className="p-1 qr-image" alt="" />
                                            </span>
                                        </div>
                                    </div>
                                    <Row className="gy-3">
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-success-transparent">
                                                            <i className="ti ti-arrow-narrow-down fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Received</span>
                                                        <span className="d-block fw-medium">6.2834 <span className="fs-12 text-muted fw-normal">ETH</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-danger-transparent">
                                                            <i className="ti ti-arrow-narrow-up fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Sent</span>
                                                        <span className="d-block fw-medium">2.7382 <span className="fs-12 text-muted fw-normal">ETH</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-secondary-transparent">
                                                            <i className="ti ti-wallet fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Wallet Balance</span>
                                                        <span className="d-block fw-medium">12.5232 <span className="fs-12 text-muted fw-normal">ETH</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">
                                        LTC Wallet Address
                                    </div>
                                    <div>
                                        <button className="btn btn-primary-ghost btn-wave">Connect</button>
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <div className="d-flex align-items-center flex-wrap justify-content-between gap-4 mb-3">
                                        <div className="flex-fill">
                                            <Form.Label htmlFor="btc-wallet-address3">Wallet Address</Form.Label>
                                            <InputGroup>
                                                <Form.Control placeholder="Placeholder" aria-label="Placeholder" aria-describedby="basic-addon1" defaultValue='afb0dc8bc84625587b85415c86ef43ed8df' />
                                                <Button>Copy</Button>
                                            </InputGroup>
                                        </div>
                                        <div>
                                            <span className="avatar avatar-xxl border">
                                                <img src={ALLImages('media68')} className="p-1 qr-image" alt="" />
                                            </span>
                                        </div>
                                    </div>
                                    <Row className="gy-3">
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-success-transparent">
                                                            <i className="ti ti-arrow-narrow-down fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Received</span>
                                                        <span className="d-block fw-medium">6.2834 <span className="fs-12 text-muted fw-normal">LTC</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-danger-transparent">
                                                            <i className="ti ti-arrow-narrow-up fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Sent</span>
                                                        <span className="d-block fw-medium">2.7382 <span className="fs-12 text-muted fw-normal">LTC</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={4}>
                                            <div className="rounded p-3 bg-light">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="lh-1">
                                                        <span className="avatar bg-secondary-transparent">
                                                            <i className="ti ti-wallet fs-20"></i>
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-muted">Wallet Balance</span>
                                                        <span className="d-block fw-medium">12.5232 <span className="fs-12 text-muted fw-normal">LTC</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xl={4}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                BTC WALLET
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between gap-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-rounded">
                                            <img src={ALLImages('svg11')} alt="" />
                                        </span>
                                    </div>
                                    <div>
                                        <span className="d-block text-muted fs-12 fw-normal">Available BTC</span>
                                        <span className="fw-medium">0.05437 BTC</span>
                                    </div>
                                </div>
                                <div>
                                    <span className="fw-medium">$1646.94 USD</span>
                                    <span className="d-block text-muted fs-12 fw-normal">In USD</span>
                                </div>
                            </div>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="btn-list text-center">
                                <button className="btn btn-primary-light btn-w-lg btn-wave">Deposit</button>
                                <button className="btn btn-success-light btn-w-lg btn-wave">Withdraw</button>
                            </div>
                        </div>
                    </Card>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                ETH WALLET
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between gap-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-rounded">
                                            <img src={ALLImages('svg1')} alt="" />
                                        </span>
                                    </div>
                                    <div>
                                        <span className="d-block text-muted fs-12 fw-normal">Available ETH</span>
                                        <span className="fw-medium">2.3892 ETH</span>
                                    </div>
                                </div>
                                <div>
                                    <span className="fw-medium">$4581.24 USD</span>
                                    <span className="d-block text-muted fs-12 fw-normal">In USD</span>
                                </div>
                            </div>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="btn-list text-center">
                                <button className="btn btn-primary-light btn-w-lg btn-wave">Deposit</button>
                                <button className="btn btn-success-light btn-w-lg btn-wave">Withdraw</button>
                            </div>
                        </div>
                    </Card>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                XRP WALLET
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between gap-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-rounded">
                                            <img src={ALLImages('svg14')} alt="" />
                                        </span>
                                    </div>
                                    <div>
                                        <span className="d-block text-muted fs-12 fw-normal">Available XRP</span>
                                        <span className="fw-medium">234.943 XRP</span>
                                    </div>
                                </div>
                                <div>
                                    <span className="fw-medium">$192.29 USD</span>
                                    <span className="d-block text-muted fs-12 fw-normal">In USD</span>
                                </div>
                            </div>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="btn-list text-center">
                                <button className="btn btn-primary-light btn-w-lg btn-wave">Deposit</button>
                                <button className="btn btn-success-light btn-w-lg btn-wave">Withdraw</button>
                            </div>
                        </div>
                    </Card>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                LTC WALLET
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="d-flex align-items-center justify-content-between gap-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="lh-1">
                                        <span className="avatar avatar-rounded">
                                            <img src={ALLImages('svg13')} alt="" />
                                        </span>
                                    </div>
                                    <div>
                                        <span className="d-block text-muted fs-12 fw-normal">Available LTC</span>
                                        <span className="fw-medium">37.254 LTC</span>
                                    </div>
                                </div>
                                <div>
                                    <span className="fw-medium">$3519.01 USD</span>
                                    <span className="d-block text-muted fs-12 fw-normal">In USD</span>
                                </div>
                            </div>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="btn-list text-center">
                                <button className="btn btn-primary-light btn-w-lg btn-wave">Deposit</button>
                                <button className="btn btn-success-light btn-w-lg btn-wave">Withdraw</button>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Wallet;