import { Fragment } from 'react';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';
import store from '../../../common/redux/Store';

const Tsvcover = () => {
    const clickEvent = (event) => {
        const { value } = event.target;
        if (value.length) {
          const nextInputId = parseInt(event.target.id) + 1;
          document.getElementById(`${nextInputId}`)?.focus();
        }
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
                                    <p className="h5 mb-2 text-center">Verify Your Account</p>
                                    <p className="mb-4 text-muted op-7 fw-normal text-center">Enter the 4 digit code sent to the registered email Id.</p>
                                    <Row className="gy-3">
                                        <Col xl={12} className="mb-2">
                                            <Row>
                                                <div className="col-3">
                                                    <Form.Control type="text" size='lg' className="text-center" id="1" maxLength={1} onChange={clickEvent}/>
                                                </div>
                                                <div className="col-3">
                                                    <Form.Control type="text" size='lg' className="text-center" id="2" maxLength={1} onChange={clickEvent}/>
                                                </div>
                                                <div className="col-3">
                                                    <Form.Control type="text" size='lg' className="text-center" id="3" maxLength={1} onChange={clickEvent}/>
                                                </div>
                                                <div className="col-3">
                                                    <Form.Control type="text" size='lg' className="text-center" id="4" maxLength={1} onChange={clickEvent}/>
                                                </div>
                                            </Row>
                                            <div className="form-check mt-2">
                                                <input className="form-check-input" type="checkbox" value="" id="defaultCheck1" />
                                                <label className="form-check-label" htmlFor="defaultCheck1">
                                                    Did not recieve a code ?<Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/email/mailapp/`} className="text-primary ms-2 d-inline-block">Resend</Link>
                                                </label>
                                            </div>
                                        </Col>
                                        <Col xl={12} className="d-grid mt-2">
                                            <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} className="btn btn-lg btn-primary">Verify</Link>
                                        </Col>
                                    </Row>
                                    <div className="text-center">
                                        <p className="fs-12 text-danger mt-3 mb-0"><sup><i className="ri-asterisk"></i></sup>Don't share the verification code with anyone !</p>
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
                                <h1 className="text-fixed-white">Two Step Verification</h1>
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

export default Tsvcover;