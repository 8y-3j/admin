import { Fragment } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';


const Error500 = () => {
  return (
    <Fragment>
       <div className="page error-bg">
        <div className="error-page">
            <Container>
                <div className="my-auto">
                    <Row className="align-items-center justify-content-center h-100">
                        <Col xl={4}>
                            <p className="error-text mb-4 text-gradient">500</p>
                            <p className="fs-3 fw-normal mb-3 text-fixed-white">Oops you still have not found what you are looking for ?</p>
                            <p className="fs-15 text-fixed-white mb-5 op-8">The page you're looking for isn't here. It may have been moved, deleted, or never existed in the first place.</p>
                            <Link to={`${import.meta.env.BASE_URL}maincomponent/dashboards/sales/`} className="btn btn-primary-ghost"><i className="ri-arrow-left-line align-middle me-1 d-inline-block"></i>BACK TO HOME</Link>
                        </Col>
                    </Row>
                </div>
            </Container>
        </div>
    </div>
    </Fragment>
  );
};

export default Error500;