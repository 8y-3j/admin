import { Fragment, useState } from 'react';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';
import store from '../../../common/redux/Store';

const Sibasic = () => {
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
                    <body className="authentication-background"></body>
                </Helmet>
            </HelmetProvider>
            <Container>
                <Row className="justify-content-center align-items-center authentication authentication-basic h-100">
                    <Col xxl={4} xl={5} lg={5} md={6} sm={8} className="col-12">
                        <Card className="custom-card my-4">
                            <Card.Body className="p-5">
                                <div className="mb-3 d-flex justify-content-center">
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`}>
                                        <img src={ALLImages('logo2')} alt="logo" className="desktop-logo" />
                                        <img src={ALLImages('logo1')} alt="logo" className="desktop-dark" />
                                    </Link>
                                </div>
                                <p className="h5 mb-2 text-center">Sign In</p>
                                <p className="mb-4 text-muted op-7 fw-normal text-center">Welcome back Jhon !</p>
                                <Row className="gy-3">
                                    <Col xl={12} >
                                        <Form.Label htmlFor="signin-username" className="text-default">User Name</Form.Label>
                                        <Form.Control type="text" size='lg' id="signin-username" placeholder="user name" />
                                    </Col>
                                    <Col xl={12} className="mb-2">
                                        <Form.Label htmlFor="signin-password" className="text-default d-block">Password<Link to={`${import.meta.env.BASE_URL}maincomponent/authentication/resetpassword/rpbasic`} className="float-end text-danger">Forget password ?</Link></Form.Label>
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
                                </Row>
                                <div className="text-center my-3 authentication-barrier">
                                    <span>OR</span>
                                </div>
                                <div className="d-grid mb-3">
                                    <button className="btn btn-lg btn-light-ghost border d-flex align-items-center justify-content-center">
                                        <span className="avatar avatar-xs">
                                            <img src={ALLImages('google')} alt="" />
                                        </span>
                                        <span className="lh-1 ms-2 fs-13 text-default">Signin with Google</span>
                                    </button>
                                </div>
                                <div className="d-grid mb-3">
                                    <button className="btn btn-lg btn-light-ghost border d-flex align-items-center justify-content-center">
                                        <span className="avatar avatar-xs invert-1">
                                            <img src={ALLImages('apple')} alt="" />
                                        </span>
                                        <span className="lh-1 ms-2 fs-13 text-default">Signin with Apple</span>
                                    </button>
                                </div>
                                <div className="d-grid mt-4">
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} className="btn btn-lg btn-primary">Sign In</Link>
                                </div>
                                <div className="text-center">
                                    <p className="text-muted mt-3 mb-0">Dont have an account? <Link to={`${import.meta.env.BASE_URL}maincomponent/authentication/signup/subasic`} className="text-primary">Sign Up</Link></p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </Fragment>
    );
};

export default Sibasic;