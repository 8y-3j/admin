import { Fragment, useEffect, useState } from 'react';
import { Col, Form, InputGroup, Row } from 'react-bootstrap';
import ALLImages from '../../common/arreydata/Imagedata';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import { ThemeChanger } from '../../common/redux/Action';
import store from '../../common/redux/Store';


const Comingsoon = () => {
    const [timeRemaining, setTimeRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(updateTimer, 1000);
        return () => clearInterval(timer);
    }, []);

    const updateTimer = () => {
        const future = new Date("Dec 19, 2024 11:30:00").getTime();
        const now = new Date().getTime();
        const diff = future - now;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeRemaining({ days, hours, minutes, seconds });
    };
    const theme = store.getState();
    return (
        <Fragment>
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
                    <body className="coming-soon-main"></body>
                </Helmet>
            
            <Row className="row authentication coming-soon justify-content-center g-0 my-auto">
                <Col xxl={8} xl={8} lg={8} className="col-12 my-auto">
                    <div className="authentication-cover">
                        <div className="aunthentication-cover-content text-center">
                            <div className="row justify-content-center align-items-center mx-0 g-0">
                                <Col xxl={6} xl={8} lg={8} md={12} sm={12} className="col-12 mb-md-0 mb-5">
                                    <div className="mb-2">
                                        <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`}>
                                            <img src={ALLImages('logo5')} alt="" className="authentication-brand" />
                                        </Link>
                                    </div>
                                    <p className="fs-12 mb-1 text-muted">STAY TUNED</p>
                                    <h1 className="mb-3">Coming Soon</h1>
                                    <p className="mb-4">Our website is presently under construction. Please provide your email address to receive the latest updates and notifications regarding our website.</p>
                                    <InputGroup className="mb-5">
                                        <Form.Control type="email" size='lg' className="border border-primary" placeholder="info@gmail.com" aria-label="info@gmail.com" aria-describedby="button-addon2" />
                                        <button className="btn btn-primary btn-lg" type="button" id="button-addon2">Subscribe</button>
                                    </InputGroup>
                                    <div className="d-flex gap-3 flex-wrap mt-4 mb-5 gy-xxl-0 gy-3 justify-content-center" id="timer">
                                        <div>
                                            <p className="mb-1 fs-12">DAYS</p>
                                            <h4 className="mb-0 avatar d-block avatar-rounded bg-primary-transparent avatar-xxl mt-2">{timeRemaining.days}</h4>
                                        </div>
                                        <div>
                                            <p className="mb-1 fs-12">HOURS</p>
                                            <h4 className="avatar d-block avatar-rounded bg-primary-transparent avatar-xxl mb-0 mt-2">{timeRemaining.hours}</h4>
                                        </div>
                                        <div>
                                            <p className="mb-1 fs-12">MINUTES</p>
                                            <h4 className="mb-0 avatar d-block avatar-rounded bg-primary-transparent avatar-xxl mt-2">{timeRemaining.minutes}</h4>
                                        </div>
                                        <div>
                                            <p className="mb-1 fs-12">SECONDS</p>
                                            <h4 className="mb-0 avatar d-block avatar-rounded bg-primary-transparent avatar-xxl mt-2">{timeRemaining.seconds}</h4>
                                        </div>
                                    </div>
                                </Col>
                            </div>
                        </div>
                    </div>
                </Col>

            </Row>
            <footer className="footer mt-auto py-3 ps-0 text-default text-center authentication-footer position-absolute bottom-0 w-100">
                <div className="d-flex align-items-center justify-content-sm-between justify-content-center px-4 flex-wrap gap-3">
                    <span className="text-muted"> Copyright © <span id="year">{new Date().getFullYear()}</span> <Link to="#" className="text-dark">Udon</Link>&nbsp;.Designed with&nbsp;
                        <span className="bi bi-heart-fill text-danger"></span> by <Link to="#"> <span className="text-primary text-decoration-underline">Spruko</span> </Link> All rights reserved </span>
                    <div className="btn-list">
                        <button className="btn btn-icon btn-sm btn-primary-ghost btn-wave">
                            <i className="ri-facebook-line fw-bold"></i>
                        </button>
                        <button className="btn btn-icon btn-sm btn-secondary-ghost btn-wave">
                            <i className="ri-twitter-x-line fw-bold"></i>
                        </button>
                        <button className="btn btn-icon btn-sm btn-warning-ghost btn-wave">
                            <i className="ri-instagram-line fw-bold"></i>
                        </button>
                        <button className="btn btn-icon btn-sm btn-success-ghost btn-wave">
                            <i className="ri-github-line fw-bold"></i>
                        </button>
                        <button className="btn btn-icon btn-sm btn-danger-ghost btn-wave">
                            <i className="ri-youtube-line fw-bold"></i>
                        </button>
                    </div>
                </div>
            </footer>
        </Fragment>
    );
};

const mapStateToProps = (state) => ({
    local_varaiable: state
  });

export default connect(mapStateToProps, { ThemeChanger })(Comingsoon);