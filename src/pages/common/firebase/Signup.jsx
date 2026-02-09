import { Fragment, useState } from 'react';
import { Alert, Card, Col, Form, Row } from 'react-bootstrap';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import ALLImages from '../arreydata/Imagedata';
import { auth } from './Authapi';


const Signup = () => {
    const [visiblePassword, setVisiblePassword] = useState(false);
    const [visibleConfirmPassword, setVisibleConfirmPassword] = useState(false);
    const [err, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({ email: "",  password: "", confirmPassword: "", rememberMe: false, });

    const { email, password, confirmPassword, rememberMe } = data;

    const toggleVisibilityPassword = () => {
        setVisiblePassword(!visiblePassword);
    };

    const toggleVisibilityConfirmPassword = () => {
        setVisibleConfirmPassword(!visibleConfirmPassword);
    };

    const changeHandler = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const checkboxChangeHandler = (e) => {
        setData({ ...data, rememberMe: e.target.checked });
    };

    const Signup = (e) => {
        e.preventDefault();

        if (!email || !password || !confirmPassword) {
            setError("All fields are required");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (!rememberMe) {
            setError("Please check the 'Remember me' checkbox");
            return;
        }

        setLoading(true);

        auth.createUserWithEmailAndPassword(email, password).then(
            (_user) => {
                RouteChange();
                setLoading(false);
            }
        ).catch((err) => {
            setError(err.message);
            setLoading(false);
        });
    };

    const navigate = useNavigate();

    const RouteChange = () => {
        let path = `${import.meta.env.BASE_URL}maincomponent/dashboards/sales`;
        navigate(path);
    }
    return (
        <Fragment>
            <HelmetProvider>
                <Helmet
                    htmlAttributes={{
                        lang: "en",
                        dir: "ltr",
                        "data-nav-layout": "vertical",
                        "data-vertical-style": "overlay",
                        "data-theme-mode": "light",
                        "data-header-styles": "light",
                        "data-menu-styles": "light",
                        "data-toggled": "close"
                    }}
                >
                    <body className="authentication-background"></body>
                </Helmet>
            </HelmetProvider>

            <div className="container-lg">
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
                                <p className="h5 mb-2 text-center">Sign Up</p>
                                <p className="mb-4 text-muted op-7 fw-normal text-center">Welcome & Join us by creating a free account !</p>
                                {err && <Alert variant='danger'>{err}</Alert>}
                                <Row className="gy-3">
                                    <Col xl={12}>
                                        <Form.Label htmlFor="signup-firstname" className="text-default">Email address<sup>*</sup></Form.Label>
                                        <Form.Control type="text" size='lg' id="signup-firstname" placeholder="Email address" name="email" value={email} onChange={changeHandler} />
                                    </Col>
                                    <Col xl={12}>
                                        <Form.Label htmlFor="signup-password" className="text-default">Password<sup>*</sup></Form.Label>
                                        <div className="position-relative authentication-input">
                                            <Form.Control type={visiblePassword ? 'text' : 'password'} size='lg' id="signup-password" placeholder="password" name='password' value={password} onChange={changeHandler} required />
                                            <Link to="#" className="show-password-button text-muted" id="button-addon2" onClick={toggleVisibilityPassword}>{visiblePassword ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                    </Col>
                                    <Col xl={12} className="mb-2">
                                        <Form.Label htmlFor="signup-confirmpassword" className="text-default">Confirm Password<sup>*</sup></Form.Label>
                                        <div className="position-relative authentication-input">
                                            <Form.Control type={visibleConfirmPassword ? 'text' : 'password'} size='lg' id="signup-confirmpassword" placeholder="confirm password" name='confirmPassword' value={confirmPassword} onChange={changeHandler} required />
                                            <Link to="#" className="show-password-button text-muted" id="button-addon21" onClick={toggleVisibilityConfirmPassword}>{visibleConfirmPassword ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                        <div className="form-check mt-3">
                                            <input className="form-check-input" type="checkbox" value="" id="defaultCheck1" checked={rememberMe} onChange={checkboxChangeHandler} />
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
                                    <button className="btn btn-lg btn-primary" onClick={Signup}> {loading ? 'Signing Up...' : 'Create an Account'}</button>
                                </div>
                                <div className="text-center">
                                    <p className="text-muted mt-3 mb-0">Already have an account? <Link to={`${import.meta.env.BASE_URL}common/firebase/signin`} className="text-primary">Sign In</Link></p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </div>
        </Fragment>
    );
};

export default Signup;