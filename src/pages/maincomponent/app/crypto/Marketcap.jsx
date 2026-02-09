import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, ListGroup, Pagination, ProgressBar, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { Bitcoin_chart, Btc_chart, Dashcoin_chart, Eth_chart, Etherium_chart } from '../../../common/reusedcomponent/Chartfunctionality';
import { Link } from 'react-router-dom';
import { Marketcap_Data } from '../../../common/arreydata/Commondata';

const Marketcap = () => {
    return (
        <Fragment>
            <Pageheader homepage='Marketcap' activepage='Crypto' page='Marketcap' />
            <Row>
                <Col xxl={3} xl={6} lg={12}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center mb-4">
                                <div className="d-flex align-items-center">
                                    <div className="me-2">
                                        <span className="avatar avatar-md avatar-rounded bg-light p-2">
                                            <img src={ALLImages('bitcoinsvg')} alt="" />
                                        </span>
                                    </div>
                                    <div className="mb-0 fw-medium">
                                        Bitcoin - BTC
                                    </div>
                                </div>
                                <div className="ms-auto">
                                    <Bitcoin_chart />
                                </div>
                            </div>
                            <div className="d-flex align-items-end">
                                <div>
                                    <p className="mb-1">BTC / USD</p>
                                    <p className="fs-20 mb-0 fw-medium lh-1 text-primary">$35,876.29</p>
                                </div>
                                <div className="ms-auto text-end">
                                    <p className="mb-0">$0.04</p>
                                    <p className="mb-0 text-muted"><span className="text-muted">Vol:</span>(+2.33%)</p>
                                </div>
                            </div>
                        </Card.Body>
                        <div className="card-footer p-0">
                            <div className="list-group border-0">
                                <Link to="#" className="list-group-item flex-column align-items-start border-top-0 border-start-0 border-end-0 border-bottom py-3">
                                    <div className="d-flex w-100 justify-content-between align-items-center">
                                        <p className="tx-14 mb-0 font-weight-semibold text-dark">Price Change <span className="badge bg-primary-transparent ms-3 text-primary">Increased</span></p>
                                        <p className="text-success mb-0 font-weight-normal tx-13">
                                            <span className="numberfont">+280.30(0.96%)</span> <i className="fa fa-arrow-up"></i> today
                                        </p>
                                    </div>
                                </Link>
                                <Link to="#" className="list-group-item flex-column align-items-start border-top-0 border-start-0 border-end-0 border-bottom py-3">
                                    <div className="d-flex w-100 justify-content-between align-items-center">
                                        <p className="tx-14 mb-0 font-weight-semibold text-dark">Market Rank<span className="badge bg-secondary-transparent ms-3">3 Years</span></p>
                                        <p className="text-dark mb-0 tx-15">
                                            <span className="numberfont">#1</span>
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xxl={3} xl={6} lg={12}>
                    <Card className="custom-card ">
                        <Card.Body>
                            <div className="d-flex align-items-center mb-4">
                                <div className="d-flex align-items-center">
                                    <div className="me-2">
                                        <span className="avatar avatar-md avatar-rounded bg-light p-2">
                                            <img src={ALLImages('svg2')} alt="" />
                                        </span>
                                    </div>
                                    <div className="mb-0 fw-medium">
                                        Etherium - ETH
                                    </div>
                                </div>
                                <div className="ms-auto">
                                    <Etherium_chart />
                                </div>
                            </div>
                            <div className="d-flex align-items-end">
                                <div>
                                    <p className="mb-1">ETH / USD</p>
                                    <p className="fs-20 mb-0 fw-medium lh-1 text-primary">$31,244.12</p>
                                </div>
                                <div className="ms-auto text-end">
                                    <p className="mb-0">$2.57</p>
                                    <p className="mb-0 text-muted"><span className="text-muted">Vol:</span>(+13.45%)</p>
                                </div>
                            </div>
                        </Card.Body>
                        <div className="card-footer p-0">
                            <div className="list-group border-0">
                                <Link to="#" className="list-group-item flex-column align-items-start border-top-0 border-start-0 border-end-0 border-bottom py-3">
                                    <div className="d-flex w-100 justify-content-between align-items-center">
                                        <p className="tx-14 mb-0 font-weight-semibold text-dark">Price Change <span className="badge bg-primary-transparent ms-3 text-primary">Increased</span></p>
                                        <p className="text-success mb-0 font-weight-normal tx-13">
                                            <span className="numberfont">+2,044.24(1.32%)</span> <i className="fa fa-arrow-up"></i> today
                                        </p>
                                    </div>
                                </Link>
                                <Link to="#" className="list-group-item flex-column align-items-start border-top-0 border-start-0 border-end-0 border-bottom py-3">
                                    <div className="d-flex w-100 justify-content-between align-items-center">
                                        <p className="tx-14 mb-0 font-weight-semibold text-dark">Market Rank</p>
                                        <p className="text-dark mb-0 tx-15">
                                            <span className="numberfont">#2</span>
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xxl={3} xl={6} lg={12}>
                    <Card className="custom-card">
                        <Card.Body>
                            <div className="d-flex align-items-center mb-4">
                                <div className="d-flex align-items-center">
                                    <div className="me-2">
                                        <span className="avatar avatar-md avatar-rounded bg-light p-2">
                                            <img src={ALLImages('dashsvg')} alt="" />
                                        </span>
                                    </div>
                                    <div className="mb-0 fw-medium">
                                        Dash - DASH
                                    </div>
                                </div>
                                <div className="ms-auto">
                                    <Dashcoin_chart />
                                </div>
                            </div>
                            <div className="d-flex align-items-end">
                                <div>
                                    <p className="mb-1">DASH / USD</p>
                                    <p className="fs-20 mb-0 fw-medium lh-1 text-primary">$26,345.000</p>
                                </div>
                                <div className="ms-auto text-end">
                                    <p className="mb-0">$12.32</p>
                                    <p className="mb-0 text-muted"><span className="text-muted">Vol:</span>(+112.95%)</p>
                                </div>
                            </div>
                        </Card.Body>
                        <div className="card-footer p-0">
                            <div className="list-group border-0">
                                <Link to="#" className="list-group-item flex-column align-items-start border-top-0 border-start-0 border-end-0 border-bottom py-3">
                                    <div className="d-flex w-100 justify-content-between align-items-center">
                                        <p className="tx-14 mb-0 font-weight-semibold text-dark">Price Change <span className="badge bg-primary-transparent ms-3 text-primary">Increased</span></p>
                                        <p className="text-success mb-0 font-weight-normal tx-13">
                                            <span className="numberfont">+40.17 (1.52%)</span> <i className="fa fa-arrow-up"></i> today
                                        </p>
                                    </div>
                                </Link>
                                <Link to="#" className="list-group-item flex-column align-items-start border-top-0 border-start-0 border-end-0 border-bottom py-3">
                                    <div className="d-flex w-100 justify-content-between align-items-center">
                                        <p className="tx-14 mb-0 font-weight-semibold text-dark">Market Rank</p>
                                        <p className="text-dark mb-0 tx-15">
                                            <span className="numberfont">#105</span>
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xxl={3} xl={6} lg={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                My Top Currencies
                            </div>
                            <div>
                                <Link to="#" className="fw-medium text-success fs-13 text-decoration-underline">View All</Link>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">

                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                        <div className="d-flex align-items-center gap-2">
                                            <div>
                                                <span className="avatar avatar-sm p-1 bg-light">
                                                    <img src={ALLImages('bitcoinsvg')} alt="" />
                                                </span>
                                            </div>
                                            <div>
                                                <span className="d-block fw-medium">Bitcoin</span>
                                                <span className="d-block text-muted fs-12 fw-normal">$29,948.80</span>
                                            </div>
                                        </div>
                                        <div>
                                            <span className="fs-12 text-muted">Max Limit</span>
                                            <span className="fw-medium d-block">50 BTC</span>
                                        </div>
                                        <div>
                                            <span className="fs-12 text-muted">My Volume</span>
                                            <span className="fw-medium d-block">31.2450 BTC</span>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                        <div className="d-flex align-items-center gap-2">
                                            <div>
                                                <span className="avatar avatar-sm p-1 bg-light">
                                                    <img src={ALLImages('litecoinsvg')} alt="" />
                                                </span>
                                            </div>
                                            <div>
                                                <span className="d-block fw-medium">Litecon</span>
                                                <span className="d-block text-muted fs-12 fw-normal">$9332.98</span>
                                            </div>
                                        </div>
                                        <div>
                                            <span className="fs-12 text-muted">Max Limit</span>
                                            <span className="fw-medium d-block">200 LTC</span>
                                        </div>
                                        <div className="text-end">
                                            <span className="fs-12 text-muted">My Volume</span>
                                            <span className="fw-medium d-block">38.0023 LTC</span>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                        <div className="d-flex align-items-center gap-2">
                                            <div>
                                                <span className="avatar avatar-sm p-1 bg-light">
                                                    <img src={ALLImages('svg2')} alt="" />
                                                </span>
                                            </div>
                                            <div>
                                                <span className="d-block fw-medium">Etherium</span>
                                                <span className="d-block text-muted fs-12 fw-normal">$1,895.96</span>
                                            </div>
                                        </div>
                                        <div>
                                            <span className="fs-12 text-muted">Max Limit</span>
                                            <span className="fw-medium d-block">100 ETH</span>
                                        </div>
                                        <div>
                                            <span className="fs-12 text-muted">My Volume</span>
                                            <span className="fw-medium d-block">69.2412 BTC</span>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Crypto MarketCap
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <div>
                                    <input className="form-control form-control-sm" type="text" placeholder="Search Here" aria-label=".form-control-sm example" />
                                </div>
                                <Dropdown>
                                    <Dropdown.Toggle variant="" className="no-caret btn btn-primary btn-sm btn-wave waves-effect waves-light" id="dropdown-basic">
                                        Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i>
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">Market Cap</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">Price</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">Trading Volume</Dropdown.Item>
                                        <Dropdown.Item href="#/action-4">Price Change (24h)</Dropdown.Item>
                                        <Dropdown.Item href="#/action-5">Rank</Dropdown.Item>
                                        <Dropdown.Item href="#/action-6">A - Z</Dropdown.Item>
                                        <Dropdown.Item href="#/action-7">All-Time High (ATH)</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                                <div>
                                    <button className="btn btn-secondary btn-sm btn-wave waves-effect waves-light">View All</button>
                                </div>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th scope="col" className="fw-medium">#</th>
                                            <th scope="col">Crypto Name</th>
                                            <th scope="col">MarketCap</th>
                                            <th scope="col">Price<span className="text-muted ms-1">(USD)</span></th>
                                            <th scope="col">1h Change</th>
                                            <th scope="col">24h Change</th>
                                            <th scope="col">Volume (24h)</th>
                                            <th scope="col">Circulating Supply</th>
                                            <th scope="col">last 1Week</th>
                                            <th scope="col">Trade</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Marketcap_Data.map((coin) => (
                                            <tr key={coin.id}>
                                                <td className="text-center">
                                                    <Link to="#"><i className="ri-star-line fs-16 text-muted"></i></Link>
                                                </td>
                                                <td>{coin.id}</td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="lh-1">
                                                            <span className="avatar avatar-xs avatar-rounded">
                                                                <img src={coin.avatar} alt="" />
                                                            </span>
                                                        </div>
                                                        <div className="fw-medium"><Link to="#">{coin.name}</Link></div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className="fw-medium">{coin.marketCap}</span>
                                                </td>
                                                <td>
                                                    <span className="fw-medium">
                                                        <Link to="#">{coin.price}</Link>
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`text-${coin.id == 3 || coin.id == 4 || coin.id == 6 ? 'success' : 'danger'} fw-medium`}>
                                                        <i className={`ti ti-arrow-narrow-${coin.id == 1 || coin.id == 2 ? 'down' : 'up'} fs-15 fw-medium`}></i>
                                                        {coin.change24h}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`text-${coin.id == 1 || coin.id == 4 || coin.id == 5 || coin.id == 6 ? 'success' : 'danger'} fw-medium`}>
                                                        <i className={`ti ti-arrow-narrow-${coin.id == 1 ? 'up' : 'down'} fs-15 fw-medium`}></i>
                                                        {coin.change7d}
                                                    </span>
                                                </td>
                                                <td>
                                                    <Link to="#">
                                                        <span className="d-block fw-medium">{coin.marketCapUSD}</span>
                                                    </Link>
                                                </td>
                                                <td>
                                                    <Link to="#">
                                                        <span className="fw-medium d-block mb-2">
                                                            {coin.circulatingSupply}
                                                        </span>
                                                        {coin.id === 2 || coin.id === 9 || coin.id === 10 ? null :
                                                            (coin.id === 3 || coin.id === 5 ?
                                                                <div className="progress-stacked progress-xs w-75">
                                                            <div className="progress-bar bg-success op-5" role="progressbar" style={{width: '100%'}} aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}></div>
                                                        </div>
                                                                :
                                                                <ProgressBar className='progress-xs w-75'>
                                                                    {coin.progressvalue.map((value, index) => (
                                                                        <ProgressBar key={index} striped={index === 0} variant={index === 0 ? 'success' : 'danger'} now={parseInt(value) || 0} />
                                                                    ))}
                                                                </ProgressBar>
                                                            )
                                                        }
                                                    </Link>
                                                </td>
                                                <td>
                                                    {coin.id == 1 || coin.id == 5 || coin.id == 8 || coin.id == 9 ? <Btc_chart /> : <Eth_chart />}
                                                </td>
                                                <td>
                                                    <button className="btn btn-success-light btn-sm">Trade</button>
                                                </td>
                                            </tr>
                                        ))}

                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <nav aria-label="Page navigation">
                                <Pagination className="mb-0 float-end">
                                    <Pagination.Item disabled>Prev</Pagination.Item>
                                    <Pagination.Item active>{1}</Pagination.Item>
                                    <Pagination.Item>{2}</Pagination.Item>
                                    <Pagination.Item>{3}</Pagination.Item>
                                    <Pagination.Item>Next</Pagination.Item>
                                </Pagination>
                            </nav>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Marketcap;