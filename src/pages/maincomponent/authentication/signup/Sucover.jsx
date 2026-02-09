import { Fragment, useState } from 'react';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';
import store from '../../../common/redux/Store';

const Sucover = () => {
    //Password type visibility function
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const [showPassword1, setShowPassword1] = useState(false);

    const togglePasswordVisibility1 = () => {
        setShowPassword1(!showPassword1);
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
                            <Card className="custom-card shadow-none my-4">
                                <Card.Body className="p-4">
                                    <div className="mb-3 d-flex justify-content-center">
                                        <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`}>
                                            <img src={ALLImages('logo2')} alt="logo" className="authentication-brand desktop-logo" />
                                            <img src={ALLImages('logo1')} alt="logo" className="authentication-brand desktop-dark" />
                                        </Link>
                                    </div>
                                    <p className="h5 mb-2 text-center">Sign Up</p>
                                    <p className="mb-4 text-muted op-7 fw-normal text-center">Welcome & Join us by creating a free account !</p>
                                    <Row className="gy-3">
                                        <Col xl={12}>
                                            <Form.Label htmlFor="signup-firstname" className="text-default">Full Name<sup>*</sup></Form.Label>
                                            <Form.Control type="text" size='lg' id="signup-firstname" placeholder="full name" />
                                        </Col>
                                        <Col xl={12}>
                                            <Form.Label htmlFor="signup-password" className="text-default">Password<sup>*</sup></Form.Label>
                                            <div className="position-relative authentication-input">
                                            <Form.Control type={showPassword ? 'text' : 'password'} size='lg' id="create-password" placeholder="password" />
                                            <Link to="#" className="show-password-button text-muted" onClick={togglePasswordVisibility}>{showPassword ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                        </Col>
                                        <Col xl={12} className="mb-2">
                                            <Form.Label htmlFor="signup-confirmpassword" className="text-default">Confirm Password<sup>*</sup></Form.Label>
                                            <div className="position-relative authentication-input">
                                            <Form.Control type={showPassword1 ? 'text' : 'password'} size='lg' id="create-confirmpassword" placeholder="Confirm password" />
                                            <Link to="#" className="show-password-button text-muted" onClick={togglePasswordVisibility1}>{showPassword1 ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                            <div className="form-check mt-3">
                                                <input className="form-check-input" type="checkbox" value="" id="defaultCheck1" />
                                                <label className="form-check-label text-muted fw-normal" htmlFor="defaultCheck1">
                                                    By creating a account you agree to our <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/termcondition/`} className="text-success"><u>Terms & Conditions</u></Link> and <a className="text-success"><u>Privacy Policy</u></a>
                                                </label>
                                            </div>
                                        </Col>
                                    </Row>
                                    <div className="text-center my-3 authentication-barrier">
                                        <span>OR</span>
                                    </div>
                                    <div className="d-grid mb-3">
                                        <button className="btn btn-lg btn-light-ghost border d-flex align-items-center justify-content-center">
                                            <span className="avatar avatar-xs">
                                                <img src={ALLImages('google')} alt="" />
                                            </span>
                                            <span className="lh-1 ms-2 fs-13 text-default">Signup with Google</span>
                                        </button>
                                    </div>
                                    <div className="d-grid mb-3">
                                        <button className="btn btn-lg btn-light-ghost border d-flex align-items-center justify-content-center">
                                            <span className="avatar avatar-xs invert-1">
                                                <img src={ALLImages('apple')} alt="" />
                                            </span>
                                            <span className="lh-1 ms-2 fs-13 text-default">Signup with Apple</span>
                                        </button>
                                    </div>
                                    <div className="d-grid mt-4">
                                        <button className="btn btn-lg btn-primary">Create Account</button>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-muted mt-3 mb-0">Already have an account? <Link to={`${import.meta.env.BASE_URL}maincomponent/authentication/signin/sibasic`} className="text-primary">Sign In</Link></p>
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
                                <h1 className="text-fixed-white">Sign Up</h1>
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

export default Sucover;