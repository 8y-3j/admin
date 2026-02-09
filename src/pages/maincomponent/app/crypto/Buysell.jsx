import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Form, InputGroup, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { Buy_sell_statistics } from '../../../common/reusedcomponent/Chartfunctionality';
import { Link } from 'react-router-dom';
import Select from 'react-select'
import { Buysell1, Buysell2 } from '../../../common/arreydata/Select2data';


const Buysell = () => {

    const [selectedOption, setSelectedOption] = useState('flexRadioDefault1');

    const handleRadioChange = (event) => {
        setSelectedOption(event.target.id);
    };

    return (
        <Fragment>
            <Pageheader homepage='Buy & Sell' activepage='Crypto' page='Buy & Sell' />
            <Row>
                <Col xl={4}>
                    <Card className="custom-card custom_dropdown">
                        <Card.Header>
                            <div className="card-title">
                                Buy Crypto
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div>
                                <InputGroup className="mb-3 flex-nowrap">
                                    <Form.Control placeholder='Select currency' aria-label="Username" aria-describedby="basic-addon1" />
                                    <Select options={Buysell1} classNamePrefix="Select2" className='buysell' defaultValue={Buysell1[0]}/>
                                </InputGroup>

                                <InputGroup className="mb-3 flex-nowrap">
                                    <Form.Control placeholder='' aria-label="Username" aria-describedby="basic-addon1" />
                                    <Select options={Buysell2} classNamePrefix="Select2" className='buysell' defaultValue={Buysell2[0]}/>
                                </InputGroup>

                                <div>
                                    <div className="fs-14 py-2"><span className="fw-medium text-dark">Price:</span><span className="text-muted ms-2 fs-14 d-inline-block">6.003435</span><span className="text-dark fw-medium float-end">BTC</span></div>
                                    <div className="fs-14 py-2"><span className="fw-medium text-dark">Amount:</span><span className="text-muted ms-2 fs-14 d-inline-block">2,34,4543.00</span><span className="text-dark fw-medium float-end">LTC</span></div>
                                    <div className="fw-medium fs-14 py-2">Total: <span className="fs-14 d-inline-block">22.00 BTC</span></div>
                                    <div className="fs-12 text-success">Additional Charges: 0.32%(0.0001231 BTC)</div>
                                    <label className="fw-medium fs-12 mt-4 mb-3">SELECT PAYMENT METHOD :</label>
                                    <Row className="g-2">
                                        <Col xl={6}>
                                            <div className="p-2 border rounded">
                                                <div className="form-check mb-0">
                                                    <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1" checked={selectedOption === 'flexRadioDefault1'} onChange={handleRadioChange} />
                                                    <label className="form-check-label fs-12" htmlFor="flexRadioDefault1">
                                                        Credit / Debit Cards
                                                    </label>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={6}>
                                            <div className="p-2 border rounded">
                                                <div className="form-check mb-0">
                                                    <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" checked={selectedOption === 'flexRadioDefault2'} onChange={handleRadioChange} />
                                                    <label className="form-check-label fs-12" htmlFor="flexRadioDefault2">
                                                        Paypal
                                                    </label>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={12}>
                                            <div className="p-2 border rounded">
                                                <div className="form-check mb-0">
                                                    <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault3" checked={selectedOption === 'flexRadioDefault3'} onChange={handleRadioChange} />
                                                    <label className="form-check-label fs-12" htmlFor="flexRadioDefault3">
                                                        Wallet
                                                    </label>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                                <div className="d-grid mt-4 pt-1">
                                    <button type="button" className="btn btn-primary btn-wave btn-lg">BUY</button>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={4}>
                    <Card className="custom-card custom_dropdown">
                        <Card.Header>
                            <div className="card-title">
                                Sell Crypto
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="tab-pane border-0 p-0" id="sell-crypto1" role="tabpanel" aria-labelledby="sell-crypto1">

                            <InputGroup className="mb-3 flex-nowrap">
                                    <Form.Control placeholder='Select currency' aria-label="Username" aria-describedby="basic-addon1" />
                                    <Select options={Buysell1} classNamePrefix="Select2" className='buysell' defaultValue={Buysell1[0]}/>
                                </InputGroup>

                                <InputGroup className="mb-3 flex-nowrap">
                                    <Form.Control placeholder='' aria-label="Username" aria-describedby="basic-addon1" />
                                    <Select options={Buysell2} classNamePrefix="Select2" className='buysell' defaultValue={Buysell2[0]}/>
                                </InputGroup>

                                <div className="mb-3">
                                    <span className="form-label">Crypto Value :</span>
                                    <div className="position-relative">
                                        <div className="p-2 border rounded d-flex align-items-center justify-content-between gap-3 mt-1">
                                            <div className="gap-2 d-flex align-items-center">
                                                <div className="lh-1">
                                                    <span className="avatar bg-light p-2">
                                                        <img src={ALLImages('bitcoinsvg')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="fw-medium">Bitcoin - BTC</div>
                                            </div>
                                            <div className="text-end">
                                                <span className="fw-medium d-block">0.374638535 BTC</span>
                                                <span className="text-muted">$5,364.65</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <span className="form-label">Deposit To :</span>
                                    <div className="position-relative">
                                        <div className="p-2 border rounded d-flex align-items-center gap-2 mt-1">
                                            <div className="lh-1">
                                                <span className="avatar bg-light p-2">
                                                    <i className="ri-bank-line text-info fs-20"></i>
                                                </span>
                                            </div>
                                            <div>
                                                <span className="fw-medium d-block">Banking</span>
                                                <span className="text-muted">Checking ...</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="fs-14 py-2">
                                        <div className="d-inline-flex">
                                            <span className="fw-medium text-dark">Price:</span><span className="text-muted ms-2 fs-14">6.003435</span>
                                        </div>
                                        <span className="text-dark fw-medium float-end">BTC</span>
                                    </div>
                                    <div className="fs-14 py-2">
                                        <div className="d-inline-flex">
                                            <span className="fw-medium text-dark">Amount:</span><span className="text-muted ms-2 fs-14">2,34,4543.00</span>
                                        </div>
                                        <span className="text-dark fw-medium float-end">LTC</span>
                                    </div>
                                </div>
                                <div className="d-grid mt-4">
                                    <button type="button" className="btn btn-danger btn-wave btn-lg">SELL</button>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={4}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Quick Secure Transfer
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="tab-pane border-0 p-0" id="sell-crypto" role="tabpanel"
                                aria-labelledby="sell-crypto">
                                <div className="mb-3">
                                    <span className="form-label">Crypto Value :</span>
                                    <div className="position-relative">
                                        <Link to="#" className="stretched-link"></Link>
                                        <div className="p-2 border rounded d-flex align-items-center justify-content-between gap-3 mt-1">
                                            <div className="gap-2 d-flex align-items-center">
                                                <div className="lh-1">
                                                    <span className="avatar bg-light p-2">
                                                        <img src={ALLImages('bitcoinsvg')} alt="" />
                                                    </span>
                                                </div>
                                                <div className="fw-medium">Bitcoin - BTC</div>
                                            </div>
                                            <div className="text-end">
                                                <span className="fw-medium d-block">0.374638535 BTC</span>
                                                <span className="text-muted">$5,364.65</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <span className="form-label">Deposit To :</span>
                                    <div className="position-relative">
                                        <Link to="#" className="stretched-link"></Link>
                                        <div className="p-2 border rounded d-flex align-items-center gap-2 mt-1">
                                            <div className="lh-1">
                                                <span className="avatar bg-light p-2">
                                                    <i className="ri-bank-line text-info fs-20"></i>
                                                </span>
                                            </div>
                                            <div>
                                                <span className="fw-medium d-block">Banking</span>
                                                <span className="text-muted">Checking ...</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <span className="d-block fw-medium">Amount :</span>
                                    <div className="d-flex align-items-center justify-content-between text-muted">
                                        <div>Weekly Bank Limit</div>
                                        <div>$10,000 remaining</div>
                                    </div>
                                </div>
                                <InputGroup className="mb-3 flex-nowrap">
                                    <Form.Control placeholder='' aria-label="Username" aria-describedby="basic-addon1" />
                                    <Select options={Buysell2} classNamePrefix="Select2" className='buysell' defaultValue={Buysell2[0]}/>
                                </InputGroup>
                                <div>
                                    <div className="fs-14 py-2">
                                        <div className="d-inline-flex">
                                            <span className="fw-medium text-dark">Price:</span><span className="text-muted ms-2 fs-14">6.003435</span>
                                        </div>
                                        <span className="text-dark fw-medium float-end">BTC</span>
                                    </div>
                                    <div className="fs-14 py-2">
                                        <div className="d-inline-flex">
                                            <span className="fw-medium text-dark">Amount:</span><span className="text-muted ms-2 fs-14">2,34,4543.00</span>
                                        </div>
                                        <span className="text-dark fw-medium float-end">LTC</span>
                                    </div>
                                </div>
                                <div className="d-grid mt-4">
                                    <button type="button" className="btn btn-success btn-wave btn-lg">Transfer</button>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row>
                <div className="col-xl-12">
                    <Card className="custom-card overflow-hidden">
                        <div className="card-header justify-content-between">
                            <div className="card-title">
                                Buy & Sell Statistics
                            </div>
                            <div className="btn-group flex-wrap" role="group" aria-label="Basic example">
                                <button type="button" className="btn btn-primary btn-sm btn-wave">1D</button>
                                <button type="button" className="btn btn-primary-light btn-sm btn-wave">1W</button>
                                <button type="button" className="btn btn-primary-light btn-sm btn-wave">1M</button>
                                <button type="button" className="btn btn-primary-light btn-sm btn-wave">3M</button>
                                <button type="button" className="btn btn-primary-light btn-sm btn-wave">6M</button>
                                <button type="button" className="btn btn-primary-light btn-sm btn-wave">1Y</button>
                            </div>
                        </div>
                        <div className="card-body px-0 pt-0">
                            <Row>
                                <div className="col-xl-8 pe-0 border-end border-inline-end-dashed">
                                    <div className="d-flex flex-wrap align-items-center border-bottom border-block-end-dashed mb-3 p-3 gap-4 ps-5 justify-content-between">
                                        <div>
                                            <span className="d-block fs-12">Total Buy</span>
                                            <span className="d-block fw-medium fs-15 text-success">$324.25 USD</span>
                                        </div>
                                        <div>
                                            <span className="d-block fs-12">Total Sell</span>
                                            <span className="d-block fw-medium fs-15 text-danger">$4,235.25 USD</span>
                                        </div>
                                        <div>
                                            <span className="d-block fs-12">Available Balance</span>
                                            <span className="d-block fw-medium fs-15 text-primary">$22,803.92 USD</span>
                                        </div>
                                        <div>
                                            <span className="d-block fs-12">Total Crypto Asset Value</span>
                                            <span className="d-block fw-medium fs-15 text-warning">$4,56,683.00 USD</span>
                                        </div>
                                        <div></div>
                                    </div>
                                    <Buy_sell_statistics />
                                </div>
                                <Col xl={4} className="ps-xl-0">
                                    <div className="p-3">
                                        <Card className="custom-card bg-light shadow-none">
                                            <Card.Body>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div>
                                                        <span className="d-block text-muted fs-12 mb-2">BTC/USD</span>
                                                        <span className="fw-medium h6 mb-0">27.53612</span>
                                                        <span className="text-danger d-block fs-12 mt-1">-0.06%</span>
                                                    </div>
                                                    <div>
                                                        <span className="avatar avatar-xl avatar-rounded">
                                                            <img src={ALLImages('svg11')} alt="" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                        <Card className="custom-card bg-light shadow-none">
                                            <Card.Body>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div>
                                                        <span className="d-block text-muted fs-12 mb-2">ETH/USD</span>
                                                        <span className="fw-medium h6 mb-0">20.6782</span>
                                                        <span className="text-success d-block fs-12 mt-1">+2.86%</span>
                                                    </div>
                                                    <div>
                                                        <span className="avatar avatar-xl avatar-rounded">
                                                            <img src={ALLImages('svg1')} alt="" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                        <Card className="custom-card bg-light shadow-none mb-0">
                                            <Card.Body>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div>
                                                        <span className="d-block text-muted fs-12 mb-2">LTC/USD</span>
                                                        <span className="fw-medium h6 mb-0">54.2912</span>
                                                        <span className="text-success d-block fs-12 mt-1">+15.93%</span>
                                                    </div>
                                                    <div>
                                                        <span className="avatar avatar-xl avatar-rounded">
                                                            <img src={ALLImages('svg13')} alt="" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </Card>
                </div>
            </Row>
        </Fragment >
    );
};

export default Buysell;