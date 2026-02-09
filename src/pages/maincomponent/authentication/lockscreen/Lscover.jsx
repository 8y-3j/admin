import { Fragment, useState } from 'react';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';
import store from '../../../common/redux/Store';

const Lscover = () => {

    //Password type visibility function
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const theme = store.getState();

    return (
        <Fragment>
            <HelmetProvider>
                <Helmet
                    htmlAttributes={{
                        lang: "en",
                        dir: "ltr",
                        "data-nav-layout": "vertical",
                        "data-vertical-style": "overlay",
                        "data-theme-mode": theme.datathememode == 'dark' ? 'dark': 'light',
                        "data-toggled": "close"
                    }}
                >
                    <body className="bg-white"></body>
                </Helmet>
            </HelmetProvider>
            <Row className="authentication mx-0">
                <Col xxl={5} xl={5} lg={12}>
                    <Row className="justify-content-center align-items-center h-100">
                        <Col xxl={6} xl={9} lg={6} md={6} sm={8} className="col-12">
                            <Card className="custom-card shadow-none mb-0">
                                <Card.Body className="p-4">
                                    <div className="mb-3 d-flex justify-content-center">
                                        <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`}>
                                            <img src={ALLImages('logo2')} alt="logo" className="authentication-brand desktop-logo" />
                                            <img src={ALLImages('logo1')} alt="logo" className="authentication-brand desktop-dark" />
                                        </Link>
                                    </div>
                                    <p className="h5 mb-2 text-center">Lock Screen</p>
                                    <p className="mb-3 text-muted op-7 fw-normal text-center">Hello Jhon !</p>
                                    <div className="d-flex align-items-center mb-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded">
                                                <img src={ALLImages('face15')} alt="" />
                                            </span>
                                        </div>
                                        <div className="ms-3">
                                            <p className="mb-0 text-dark">starktoni@gmail.com</p>
                                        </div>
                                    </div>
                                    <Row className="gy-3">
                                        <Col xl={12} className="mb-2">
                                            <Form.Label htmlFor="lockscreen-password" className="text-default">Password</Form.Label>
                                            <div className="position-relative authentication-input">
                                            <Form.Control type={showPassword ? 'text' : 'password'} size='lg' id="create-password" placeholder="password" />
                                            <Link to="#" className="show-password-button text-muted" onClick={togglePasswordVisibility}>{showPassword ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                            <div className="mt-2">
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" value="" id="defaultCheck1" />
                                                    <label className="form-check-label text-muted fw-normal" htmlFor="defaultCheck1">
                                                        Remember password ?
                                                    </label>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xl={12} className="d-grid mt-2">
                                            <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} className="btn btn-lg btn-primary">Unlock</Link>
                                        </Col>
                                    </Row>
                                    <div className="text-center">
                                        <p className="fs-12 text-muted mt-3 mb-0">Try unlock with different methods <Link className="text-success" to="#"><u>Finger print</u></Link> / <Link className="text-success" to="#"><u>Face Id</u></Link></p>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xxl={7} xl={7} lg={7} className="d-xl-block d-none px-0">
                    <div className="authentication-cover bg-primary">
                        <div>
                            <div className="authentication-cover-image">
                                <img src={ALLImages('media67')} alt="" />
                            </div>
                            <div className="text-center mb-4">
                                <h1 className="text-fixed-white">Lock Screen</h1>
                            </div>
                            <div className="btn-list text-center">
                                <Link to="#" className="btn btn-icon authentication-cover-icon btn-wave">
                                    <i className="ri-facebook-line fw-bold"></i>
                                </Link>
                                <Link to="#" className="btn btn-icon authentication-cover-icon btn-wave">
                                    <i className="ri-twitter-x-line fw-bold"></i>
                                </Link>
                                <Link to="#" className="btn btn-icon authentication-cover-icon btn-wave">
                                    <i className="ri-instagram-line fw-bold"></i>
                                </Link>
                                <Link to="#" className="btn btn-icon authentication-cover-icon btn-wave">
                                    <i className="ri-github-line fw-bold"></i>
                                </Link>
                                <Link to="#" className="btn btn-icon authentication-cover-icon btn-wave">
                                    <i className="ri-youtube-line fw-bold"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </Col>

            </Row>
        </Fragment>
    );
};

export default Lscover;