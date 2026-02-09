import { Fragment, useState } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Alert, Card, Col, Container, Form, Nav, OverlayTrigger, Row, Tab, Tooltip } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import ALLImages from '../arreydata/Imagedata';
import { auth } from './Authapi';

const Signin = () => {
    
    //react authentication

    const [email1, setEmail1] = useState('Adminreact@domain.com');
    const [password1, setPassword1] = useState('spruko@123');
    const [rememberMe, setRememberMe] = useState(true);
    const [error1, setError1] = useState(null);

    const handleSignIn = () => {
        if (!email1.trim()) {
            setError1('Please enter your email or username.');
            return;
        }

        if (!password1.trim()) {
            setError1('Please enter your password.');
            return;
        }

        if (!rememberMe) {
            setError1('Please check the "Remember me" box.');
            return;
        }

        if (email1 !== 'Adminreact@domain.com' || password1 !== 'spruko@123') {
            setError1('Invalid email or password.');
            return;
        }

        window.location.href = `${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`;
    };

    //firebase authentication

    const [err, setError] = useState('');
    const [loading, setLoader] = useState(false);
    const [data, setData] = useState({
        email: 'adminreact@gmail.com',
        password: '1234567890',
    });

    const { email, password } = data;

    const changeHandler = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
        setError('');
    };

    const Login = (e) => {
        e.preventDefault();
        setLoader(true);

        auth.signInWithEmailAndPassword(email, password)
            .then(_user => {
                RouteChange();
                setLoader(false);
            })
            .catch(err => {
                setError(err.message);
                setLoader(false);
            });
    };

    const navigate = useNavigate(); 

    const RouteChange = () => {
        let path = `${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`;
        navigate(path);
    };

    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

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
            <Container>
                <Row className="justify-content-center align-items-center authentication authentication-basic h-100">
                    <Col xxl={4} xl={5} lg={5} md={6} sm={8} className="col-12">
                        <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                            <Nav className='justify-content-center p-0'>
                                <OverlayTrigger overlay={<Tooltip>React</Tooltip>}><Nav.Item><Nav.Link eventKey="first"><img src={ALLImages('logo6')} alt='react' /></Nav.Link></Nav.Item></OverlayTrigger>
                                <OverlayTrigger overlay={<Tooltip>Firebase</Tooltip>}><Nav.Item><Nav.Link eventKey="second"><img src={ALLImages('logo7')} alt='Firebase' /></Nav.Link></Nav.Item></OverlayTrigger>
                            </Nav>
                            <Tab.Content>
                                <Tab.Pane eventKey="first" className='border-0 p-0'>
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
                                            {error1 && (<Alert variant="danger" onClose={() => setError1(null)} dismissible>{error1}</Alert>)}
                                            <Row className="gy-3">
                                                <Col xl={12}>
                                                    <Form.Label htmlFor="signin-username" className="text-default">User Name</Form.Label>
                                                    <Form.Control type="text" size='lg' id="signin-username" placeholder="user name" value={email1} onChange={(e) => setEmail1(e.target.value)} />
                                                </Col>
                                                <Col xl={12} className="mb-2">
                                                    <Form.Label htmlFor="signin-password" className="text-default d-block">Password<Link to={`${import.meta.env.BASE_URL}maincomponent/authentication/resetpassword/rpbasic`} className="float-end text-danger">Forget password ?</Link></Form.Label>
                                                    <div className="position-relative authentication-input">
                                                        <Form.Control type={showPassword ? 'text' : 'password'} size='lg' id="signin-password" placeholder="password" value={password1} onChange={(e) => setPassword1(e.target.value)} />
                                                        <Link to="#" className="show-password-button text-muted" id="button-addon2" onClick={togglePasswordVisibility}>{showPassword ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                                    </div>
                                                    <div className="mt-2">
                                                        <Form.Check className='text-muted fw-normal' type="checkbox" aria-label="radio 1" label='Remember password ?' defaultChecked={rememberMe} onChange={() => setRememberMe(!rememberMe)} />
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
                                                <Link to='#' className="btn btn-lg btn-primary" onClick={handleSignIn}>Sign In</Link>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-muted mt-3 mb-0">Dont have an account? <Link to={`${import.meta.env.BASE_URL}maincomponent/authentication/signup/subasic`} className="text-primary">Sign Up</Link></p>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Tab.Pane>
                                <Tab.Pane eventKey="second" className='border-0 p-0'>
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
                                            {err && <Alert variant='danger'>{err}</Alert>}
                                            <Row className="gy-3">
                                                <Col xl={12} >
                                                    <Form.Label htmlFor="signin-username" className="text-default">User Name</Form.Label>
                                                    <Form.Control type="text" size='lg' id="signin-username" placeholder="user name" name="email" onChange={changeHandler} defaultValue={email} />
                                                </Col>
                                                <Col xl={12} className="mb-2">
                                                    <Form.Label htmlFor="signin-password" className="text-default d-block">Password<Link to={`${import.meta.env.BASE_URL}common/firebase/forgetpassword`}className="float-end text-danger">Forget password ?</Link></Form.Label>
                                                    <div className="position-relative authentication-input">
                                                        <Form.Control type={showPassword ? 'text' : 'password'} size='lg' id="signin-password" placeholder="password" name="password" defaultValue={password} onChange={changeHandler} />
                                                        <Link to="#" className="show-password-button text-muted" id="button-addon2" onClick={togglePasswordVisibility}>{showPassword ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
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
                                                <Link to='#' className="btn btn-lg btn-primary" onClick={Login}>Sign In {loading ? <div className="spinner-border spinner-border-sm"></div> : ''}</Link>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-muted mt-3 mb-0">Dont have an account? <Link to={`${import.meta.env.BASE_URL}common/firebase/signup`} className="text-primary">Sign Up</Link></p>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Col>
                </Row>
            </Container>
        </Fragment>
    );
};

export default Signin;