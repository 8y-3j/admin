import { Fragment, useState } from 'react';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';
import store from '../../../common/redux/Store';

const Cpbasic = () => {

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
                    <body className="authentication-background"></body>
                </Helmet>
            </HelmetProvider>
            <div className="container-lg">
                <Row className="justify-content-center authentication authentication-basic align-items-center h-100">
                    <Col xxl={4} xl={5} lg={5} md={6} sm={8} className="col-12">
                        <Card className="custom-card my-4">
                            <Card.Body className="p-5">
                                <div className="mb-3 d-flex justify-content-center">
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`}>
                                        <img src={ALLImages('logo2')} alt="logo" className="desktop-logo" />
                                        <img src={ALLImages('logo1')} alt="logo" className="desktop-dark" />
                                    </Link>
                                </div>
                                <p className="h5 mb-2 text-center">Create Password</p>
                                <p className="mb-4 text-muted fw-normal text-center">Hello Stark !</p>
                                <Row className="gy-3">
                                    <Col xl={12}>
                                        <Form.Label htmlFor="create-password" className="text-default">Password<sup>*</sup></Form.Label>
                                        <div className="position-relative authentication-input">
                                            <Form.Control type={showPassword ? 'text' : 'password'} size='lg' id="create-password" placeholder="password" />
                                            <Link to="#" className="show-password-button text-muted" onClick={togglePasswordVisibility}>{showPassword ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                    </Col>
                                    <Col xl={12} className="mb-2">
                                        <Form.Label htmlFor="create-confirmpassword" className="text-default">Confirm Password<sup>*</sup></Form.Label>
                                        <div className="position-relative authentication-input">
                                            <Form.Control type={showPassword1 ? 'text' : 'password'} size='lg' id="create-confirmpassword" placeholder="password" />
                                            <Link to="#" className="show-password-button text-muted" onClick={togglePasswordVisibility1}>{showPassword1 ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                        <div className="mt-2">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="defaultCheck1" />
                                                <label className="form-check-label text-muted fw-normal" htmlFor="defaultCheck1">Remember password ?</label>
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
                                    <button className="btn btn-lg btn-primary">Save Password</button>
                                </div>
                                <div className="text-center">
                                    <p className="text-muted mt-3 mb-0">Back to home ? <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} className="text-primary">Click Here</Link></p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </div>
        </Fragment>
    );
};

export default Cpbasic;