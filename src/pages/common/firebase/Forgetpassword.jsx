import { Fragment, useState } from 'react';
import { Alert, Button, Card, Col, Form, Row } from 'react-bootstrap';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import ALLImages from '../arreydata/Imagedata';
import { auth } from './Authapi';
import { updatePassword } from 'firebase/auth';

const Forgetpassword = () => {

    const [err, setError] = useState("");
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();


       //Password type visibility function
       const [showPassword, setShowPassword] = useState(false);

       const togglePasswordVisibility = () => {
           setShowPassword(!showPassword);
       };
       const [showPassword1, setShowPassword1] = useState(false);

       const togglePasswordVisibility1 = () => {
           setShowPassword1(!showPassword1);
       };
       const [showPassword2, setShowPassword2] = useState(false);

       const togglePasswordVisibility2 = () => {
           setShowPassword2(!showPassword2);
       };

    const handleResetPassword = async () => {
        try {
            const user = auth.currentUser;
            if (!user) {
                throw new Error("User not authenticated.");
            }
    
            if (newPassword !== confirmPassword) {
                throw new Error("New password and confirm password do not match.");
            }
            
            await updatePassword(user, newPassword);
            alert('Password reset successfully.');
            RouteChange();
        } catch (error) {
            setError(error.message);
        }
    };

    const RouteChange = () => {
        let path = `${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`;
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
                                <p className="h5 mb-2 text-center">Reset Password</p>
                                <p className="mb-4 text-muted op-7 fw-normal text-center">Hello Stark !</p>
                                {err && <Alert variant='danger'>{err}</Alert>}
                                <Row className="gy-3">
                                    <Col xl={12}>
                                        <Form.Label htmlFor="reset-password" className="text-default">Current Password</Form.Label>
                                        <div className="position-relative">
                                        <Form.Control 
                                            type={showPassword ? 'text' : 'password'} 
                                            size='lg' 
                                            id="current-password" 
                                            placeholder="Enter your current password" 
                                            value={currentPassword} 
                                            onChange={(e) => setCurrentPassword(e.target.value)} 
                                        />
                                            <Link to="#" className="show-password-button text-muted" id="button-addon2" onClick={togglePasswordVisibility}>{showPassword ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                    </Col>
                                    <Col xl={12}>
                                        <Form.Label htmlFor="reset-newpassword" className="text-default">New Password</Form.Label>
                                        <div className="position-relative">
                                        <Form.Control 
                                            type={showPassword1 ? 'text' : 'password'}
                                            size='lg' 
                                            id="new-password" 
                                            placeholder="Enter your new password" 
                                            value={newPassword} 
                                            onChange={(e) => setNewPassword(e.target.value)} 
                                        />
                                            <Link to="#" className="show-password-button text-muted" id="button-addon21" onClick={togglePasswordVisibility1}>{showPassword1 ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                    </Col>
                                    <Col xl={12} className="mb-2">
                                        <Form.Label htmlFor="reset-confirmpassword" className="text-default">Confirm Password</Form.Label>
                                        <div className="position-relative">
                                        <Form.Control 
                                            type={showPassword2 ? 'text' : 'password'}
                                            size='lg' 
                                            id="confirm-password" 
                                            placeholder="Confirm your new password" 
                                            value={confirmPassword} 
                                            onChange={(e) => setConfirmPassword(e.target.value)} 
                                        />
                                            <Link to="#" className="show-password-button text-muted" id="button-addon22"onClick={togglePasswordVisibility2}>{showPassword2 ? <i className="ri-eye-line align-middle"></i> : <i className="ri-eye-off-line align-middle"></i>}</Link>
                                        </div>
                                        <div className="mt-3">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="defaultCheck1" />
                                                <label className="form-check-label text-muted fw-normal" htmlFor="defaultCheck1">
                                                    Remember password ?
                                                </label>
                                            </div>
                                        </div>
                                    </Col>
                                    <div className="text-center my-3 authentication-barrier">
                                        <span>OR</span>
                                    </div>
                                </Row>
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
                                    <Button size='lg' onClick={handleResetPassword} disabled={!currentPassword || !newPassword || !confirmPassword}>Create</Button>
                                </div>
                                <div className="text-center">
                                    <p className="text-muted mt-3">Already have an account? <Link to={`${import.meta.env.BASE_URL}common/firebase/signin`} className="text-primary">Sign In</Link></p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </div>
        </Fragment>
    );
};

export default Forgetpassword;