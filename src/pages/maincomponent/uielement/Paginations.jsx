import { Fragment, useState } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Card, Col, Pagination, Row } from 'react-bootstrap';

const Paginations = () => {

    const [isHidden, setIsHidden] = useState([false]);
    const toggleHidden = (index) => {
        const updatedHidden = [...isHidden];
        updatedHidden[index] = !updatedHidden[index];
        setIsHidden(updatedHidden);
    };

    return (
        <Fragment>
            <Pageheader homepage='Pagination' activepage='Ui Elements' page='Pagination' />

            <Row className="row-sm">
                <Col xxl={6} xl={6}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Basic Pagination
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(0)}>Show Code<i className={`${isHidden[0] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`${isHidden[0] ? 'd-none' : ''}`}>
                            <Pagination>
                                <Pagination.Item disabled>Previous</Pagination.Item>
                                <Pagination.Item>{1}</Pagination.Item>
                                <Pagination.Item>{2}</Pagination.Item>
                                <Pagination.Item>Next</Pagination.Item>
                            </Pagination>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[0] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Pagination>
<Pagination.Item disabled>Previous</Pagination.Item>
<Pagination.Item>{1}</Pagination.Item>
<Pagination.Item>{2}</Pagination.Item>
<Pagination.Item>Next</Pagination.Item>
</Pagination>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>

                <Col xxl={6} xl={6}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Pagination With Icons
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(1)}>Show Code<i className={`${isHidden[1] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`${isHidden[1] ? 'd-none' : ''}`}>
                            <Pagination>
                                <Pagination.Item><i className="bi bi-caret-left"></i></Pagination.Item>
                                <Pagination.Item>{1}</Pagination.Item>
                                <Pagination.Item>{2}</Pagination.Item>
                                <Pagination.Item>{3}</Pagination.Item>
                                <Pagination.Item><i className="bi bi-caret-right"></i></Pagination.Item>
                            </Pagination>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[1] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Pagination>
<Pagination.Item><i className="bi bi-caret-left"></i></Pagination.Item>
<Pagination.Item>{1}</Pagination.Item>
<Pagination.Item>{2}</Pagination.Item>
<Pagination.Item>{3}</Pagination.Item>
<Pagination.Item><i className="bi bi-caret-right"></i></Pagination.Item>
</Pagination>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row className="row-sm">
                <Col xxl={12} xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Pagination Sizing
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(2)}>Show Code<i className={`${isHidden[2] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap justify-content-between gap-2 ${isHidden[2] ? 'd-none' : ''}`}>
                            <Pagination size="sm">
                                <Pagination.Item active>{1}</Pagination.Item>
                                <Pagination.Item>{2}</Pagination.Item>
                                <Pagination.Item>{3}</Pagination.Item>
                            </Pagination>
                            <Pagination>
                                <Pagination.Item active>{1}</Pagination.Item>
                                <Pagination.Item>{2}</Pagination.Item>
                                <Pagination.Item>{3}</Pagination.Item>
                            </Pagination>
                            <Pagination size="lg">
                                <Pagination.Item active>{1}</Pagination.Item>
                                <Pagination.Item>{2}</Pagination.Item>
                                <Pagination.Item>{3}</Pagination.Item>
                            </Pagination>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[2] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body className='d-flex flex-wrap justify-content-between gap-2'>
<Pagination size="sm">
<Pagination.Item active>{1}</Pagination.Item>
<Pagination.Item>{2}</Pagination.Item>
<Pagination.Item>{3}</Pagination.Item>
</Pagination>
<Pagination>
<Pagination.Item active>{1}</Pagination.Item>
<Pagination.Item>{2}</Pagination.Item>
<Pagination.Item>{3}</Pagination.Item>
</Pagination>
<Pagination size="lg">
<Pagination.Item active>{1}</Pagination.Item>
<Pagination.Item>{2}</Pagination.Item>
<Pagination.Item>{3}</Pagination.Item>
</Pagination>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row className="row-sm">
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Center & Right Aligned Pagination
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(3)}>Show Code<i className={`${isHidden[3] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`${isHidden[3] ? 'd-none' : ''}`}>
                            <Pagination className="justify-content-center">
                                <Pagination.Item disabled>Previous</Pagination.Item>
                                <Pagination.Item>{1}</Pagination.Item>
                                <Pagination.Item>{2}</Pagination.Item>
                                <Pagination.Item>{3}</Pagination.Item>
                                <Pagination.Item>Next</Pagination.Item>
                            </Pagination>
                            <Pagination className="justify-content-end mb-0">
                                <Pagination.Item disabled>Previous</Pagination.Item>
                                <Pagination.Item>{1}</Pagination.Item>
                                <Pagination.Item>{2}</Pagination.Item>
                                <Pagination.Item>{3}</Pagination.Item>
                                <Pagination.Item>Next</Pagination.Item>
                            </Pagination>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[3] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Pagination className="justify-content-center">
<Pagination.Item disabled>Previous</Pagination.Item>
<Pagination.Item>{1}</Pagination.Item>
<Pagination.Item>{2}</Pagination.Item>
<Pagination.Item>{3}</Pagination.Item>
<Pagination.Item>Next</Pagination.Item>
</Pagination>
<Pagination className="justify-content-end mb-0">
<Pagination.Item disabled>Previous</Pagination.Item>
<Pagination.Item>{1}</Pagination.Item>
<Pagination.Item>{2}</Pagination.Item>
<Pagination.Item>{3}</Pagination.Item>
<Pagination.Item>Next</Pagination.Item>
</Pagination>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Active and disabled states
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(4)}>Show Code<i className={`${isHidden[4] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap ${isHidden[4] ? 'd-none' : ''}`}>
                            <Pagination className="me-3">
                                <Pagination.Item disabled>Previous</Pagination.Item>
                                <Pagination.Item>{1}</Pagination.Item>
                                <Pagination.Item active>{2}</Pagination.Item>
                                <Pagination.Item>Next</Pagination.Item>
                            </Pagination>
                            <Pagination>
                                <Pagination.Item disabled>Previous</Pagination.Item>
                                <Pagination.Item>{1}</Pagination.Item>
                                <Pagination.Item active>{2}</Pagination.Item>
                                <Pagination.Item>Next</Pagination.Item>
                            </Pagination>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[4] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body className='d-flex flex-wrap'>
<Pagination className="me-3">
<Pagination.Item disabled>Previous</Pagination.Item>
<Pagination.Item>{1}</Pagination.Item>
<Pagination.Item active>{2}</Pagination.Item>
<Pagination.Item>Next</Pagination.Item>
</Pagination>
<Pagination>
<Pagination.Item disabled>Previous</Pagination.Item>
<Pagination.Item>{1}</Pagination.Item>
<Pagination.Item active>{2}</Pagination.Item>
<Pagination.Item>Next</Pagination.Item>
</Pagination>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row className="row-sm">
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Pagination Style-1
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(5)}>Show Code<i className={`${isHidden[5] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`${isHidden[5] ? 'd-none' : ''}`}>
                            <nav aria-label="Page navigation" className="pagination-style-1">
                                <Pagination className="mb-0 flex-wrap">
                                    <Pagination.Item disabled><i className="ri-arrow-left-s-line align-middle"></i></Pagination.Item>
                                    <Pagination.Item>{1}</Pagination.Item>
                                    <Pagination.Item active>{2}</Pagination.Item>
                                    <Pagination.Item><i className="bi bi-three-dots"></i></Pagination.Item>
                                    <Pagination.Item>{21}</Pagination.Item>
                                    <Pagination.Item><i className="ri-arrow-right-s-line align-middle"></i></Pagination.Item>
                                </Pagination>
                            </nav>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[5] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<nav aria-label="Page navigation" className="pagination-style-1">
<Pagination className="mb-0 flex-wrap">
<Pagination.Item disabled><i className="ri-arrow-left-s-line align-middle"></i></Pagination.Item>
<Pagination.Item>{1}</Pagination.Item>
<Pagination.Item active>{2}</Pagination.Item>
<Pagination.Item><i className="bi bi-three-dots"></i></Pagination.Item>
<Pagination.Item>{21}</Pagination.Item>
<Pagination.Item><i className="ri-arrow-right-s-line align-middle"></i></Pagination.Item>
</Pagination>
</nav>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>

                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Pagination Style-2
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(6)}>Show Code<i className={`${isHidden[6] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`${isHidden[6] ? 'd-none' : ''}`}>
                            <nav aria-label="Page navigation" className="pagination-style-2">
                                <Pagination className="pagination-style-2 mb-0 flex-wrap">
                                    <Pagination.Item disabled>Prev</Pagination.Item>
                                    <Pagination.Item active>{1}</Pagination.Item>
                                    <Pagination.Item>{2}</Pagination.Item>
                                    <Pagination.Item><i className="bi bi-three-dots"></i></Pagination.Item>
                                    <Pagination.Item>{17}</Pagination.Item>
                                    <Pagination.Item>next</Pagination.Item>
                                </Pagination>
                            </nav>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[6] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<nav aria-label="Page navigation" className="pagination-style-2">
<Pagination className="pagination-style-2 mb-0 flex-wrap">
<Pagination.Item disabled>Prev</Pagination.Item>
<Pagination.Item active>{1}</Pagination.Item>
<Pagination.Item>{2}</Pagination.Item>
<Pagination.Item><i className="bi bi-three-dots"></i></Pagination.Item>
<Pagination.Item>{17}</Pagination.Item>
<Pagination.Item>next</Pagination.Item>
</Pagination>
</nav>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>

                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Pagination Style-3
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(7)}>Show Code<i className={`${isHidden[7] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`${isHidden[7] ? 'd-none' : ''}`}>
                            <nav aria-label="Page navigation" className="pagination-style-3">
                                <Pagination className="pagination-style-3 mb-0 flex-wrap">
                                    <Pagination.Item disabled>Prev</Pagination.Item>
                                    <Pagination.Item active>{1}</Pagination.Item>
                                    <Pagination.Item>{2}</Pagination.Item>
                                    <Pagination.Item><i className="bi bi-three-dots"></i></Pagination.Item>
                                    <Pagination.Item>{16}</Pagination.Item>
                                    <Pagination.Item className="text-primary">next</Pagination.Item>
                                </Pagination>
                            </nav>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[7] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<nav aria-label="Page navigation" className="pagination-style-3">
<Pagination className="pagination-style-3 mb-0 flex-wrap">
    <Pagination.Item disabled>Prev</Pagination.Item>
    <Pagination.Item active>{1}</Pagination.Item>
    <Pagination.Item>{2}</Pagination.Item>
    <Pagination.Item><i className="bi bi-three-dots"></i></Pagination.Item>
    <Pagination.Item>{16}</Pagination.Item>
    <Pagination.Item className="text-primary">next</Pagination.Item>
</Pagination>
</nav>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>

                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Pagination Style-4
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(8)}>Show Code<i className={`${isHidden[8] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`${isHidden[8] ? 'd-none' : ''}`}>
                            <nav aria-label="Page navigation" className="pagination-style-4">
                                <Pagination className="pagination-style-4 mb-0 flex-wrap">
                                    <Pagination.Item disabled>Prev</Pagination.Item>
                                    <Pagination.Item active>{1}</Pagination.Item>
                                    <Pagination.Item>{2}</Pagination.Item>
                                    <Pagination.Item><i className="bi bi-three-dots"></i></Pagination.Item>
                                    <Pagination.Item>{16}</Pagination.Item>
                                    <Pagination.Item>{17}</Pagination.Item>
                                    <Pagination.Item className="text-primary">next</Pagination.Item>
                                </Pagination>
                            </nav>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[8] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<nav aria-label="Page navigation" className="pagination-style-4">
<Pagination className="pagination-style-4 mb-0 flex-wrap">
    <Pagination.Item disabled>Prev</Pagination.Item>
    <Pagination.Item active>{1}</Pagination.Item>
    <Pagination.Item>{2}</Pagination.Item>
    <Pagination.Item><i className="bi bi-three-dots"></i></Pagination.Item>
    <Pagination.Item>{16}</Pagination.Item>
    <Pagination.Item>{17}</Pagination.Item>
    <Pagination.Item className="text-primary">next</Pagination.Item>
</Pagination>
</nav>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Paginations;