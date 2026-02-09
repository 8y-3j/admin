import { Fragment, useState } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Badge, Button, Card, Col, Row } from 'react-bootstrap';
import ALLImages from '../../common/arreydata/Imagedata';

const Badges = () => {

    const [isHidden, setIsHidden] = useState([false]);
    const toggleHidden = (index) => {
        const updatedHidden = [...isHidden];
        updatedHidden[index] = !updatedHidden[index];
        setIsHidden(updatedHidden);
    };

    return (
        <Fragment>
            <Pageheader homepage='Badge' activepage='Ui Elements' page='Badge' />

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(0)}>Show Code<i className={`${isHidden[0] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[0] ? 'd-none' : ''}`}>
                            <Badge bg='primary'>Primary</Badge>
                            <Badge bg='secondary'>Secondary</Badge>
                            <Badge bg='success'>Success</Badge>
                            <Badge bg='danger'>Danger</Badge>
                            <Badge bg='warning'>Warning</Badge>
                            <Badge bg='info'>Info</Badge>
                            <Badge bg='light' className="text-dark">Light</Badge>
                            <Badge bg='dark' className="text-white">Dark</Badge>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[0] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Badge bg='primary'>Primary</Badge>
<Badge bg='secondary'>Secondary</Badge>
<Badge bg='success'>Success</Badge>
<Badge bg='danger'>Danger</Badge>
<Badge bg='warning'>Warning</Badge>
<Badge bg='info'>Info</Badge>
<Badge bg='light' className="text-dark">Light</Badge>
<Badge bg='dark' className="text-white">Dark</Badge>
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
                                Light Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(1)}>Show Code<i className={`${isHidden[1] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[1] ? 'd-none' : ''}`}>
                            <Badge bg='primary-transparent'>Primary</Badge>
                            <Badge bg='secondary-transparent'>Secondary</Badge>
                            <Badge bg='success-transparent'>Success</Badge>
                            <Badge bg='danger-transparent'>Danger</Badge>
                            <Badge bg='warning-transparent'>Warning</Badge>
                            <Badge bg='info-transparent'>Info</Badge>
                            <Badge bg='light-transparent' className='text-dark'>Light</Badge>
                            <Badge bg='dark-transparent'>Dark</Badge>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[1] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Badge bg='primary-transparent'>Primary</Badge>
<Badge bg='secondary-transparent'>Secondary</Badge>
<Badge bg='success-transparent'>Success</Badge>
<Badge bg='danger-transparent'>Danger</Badge>
<Badge bg='warning-transparent'>Warning</Badge>
<Badge bg='info-transparent'>Info</Badge>
<Badge bg='light-transparent' className='text-dark'>Light</Badge>
<Badge bg='dark-transparent'>Dark</Badge>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Pill badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(2)}>Show Code<i className={`${isHidden[2] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[2] ? 'd-none' : ''}`}>
                            <Badge className='rounded-pill' bg='primary'>Primary</Badge>
                            <Badge className='rounded-pill' bg='secondary'>Secondary</Badge>
                            <Badge className='rounded-pill' bg='success'>Success</Badge>
                            <Badge className='rounded-pill' bg='danger'>Danger</Badge>
                            <Badge className='rounded-pill' bg='warning'>Warning</Badge>
                            <Badge className='rounded-pill' bg='info'>Info</Badge>
                            <Badge bg='light' className="rounded-pill text-dark">Light</Badge>
                            <Badge bg='dark' className="rounded-pill text-white">Dark</Badge>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[2] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Badge className='rounded-pill' bg='primary'>Primary</Badge>
<Badge className='rounded-pill' bg='secondary'>Secondary</Badge>
<Badge className='rounded-pill' bg='success'>Success</Badge>
<Badge className='rounded-pill' bg='danger'>Danger</Badge>
<Badge className='rounded-pill' bg='warning'>Warning</Badge>
<Badge className='rounded-pill' bg='info'>Info</Badge>
<Badge bg='light' className="rounded-pill text-dark">Light</Badge>
<Badge bg='dark' className="rounded-pill text-white">Dark</Badge>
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
                                Light Pill Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(3)}>Show Code<i className={`${isHidden[3] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[3] ? 'd-none' : ''}`}>
                            <Badge className='rounded-pill' bg='primary-transparent'>Primary</Badge>
                            <Badge className='rounded-pill' bg='secondary-transparent'>Secondary</Badge>
                            <Badge className='rounded-pill' bg='success-transparent'>Success</Badge>
                            <Badge className='rounded-pill' bg='danger-transparent'>Danger</Badge>
                            <Badge className='rounded-pill' bg='warning-transparent'>Warning</Badge>
                            <Badge className='rounded-pill' bg='info-transparent'>Info</Badge>
                            <Badge bg='light-transparent' className="rounded-pill text-dark">Light</Badge>
                            <Badge bg='dark-transparent' className="rounded-pill">Dark</Badge>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[3] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Badge className='rounded-pill' bg='primary-transparent'>Primary</Badge>
<Badge className='rounded-pill' bg='secondary-transparent'>Secondary</Badge>
<Badge className='rounded-pill' bg='success-transparent'>Success</Badge>
<Badge className='rounded-pill' bg='danger-transparent'>Danger</Badge>
<Badge className='rounded-pill' bg='warning-transparent'>Warning</Badge>
<Badge className='rounded-pill' bg='info-transparent'>Info</Badge>
<Badge bg='light-transparent' className="rounded-pill text-dark">Light</Badge>
<Badge bg='dark-transparent' className="rounded-pill">Dark</Badge>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Gradient Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(4)}>Show Code<i className={`${isHidden[4] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[4] ? 'd-none' : ''}`}>
                            <Badge bg="primary-gradient">Primary</Badge>
                            <Badge bg="secondary-gradient">Secondary</Badge>
                            <Badge bg="success-gradient">Success</Badge>
                            <Badge bg="danger-gradient">Danger</Badge>
                            <Badge bg="warning-gradient">Warning</Badge>
                            <Badge bg="info-gradient">Info</Badge>
                            <Badge bg="orange-gradient">orange</Badge>
                            <Badge bg="purple-gradient">purple</Badge>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[4] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Badge bg="primary-gradient">Primary</Badge>
<Badge bg="secondary-gradient">Secondary</Badge>
<Badge bg="success-gradient">Success</Badge>
<Badge bg="danger-gradient">Danger</Badge>
<Badge bg="warning-gradient">Warning</Badge>
<Badge bg="info-gradient">Info</Badge>
<Badge bg="orange-gradient">orange</Badge>
<Badge bg="purple-gradient">purple</Badge>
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
                                Gradient Pill Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(5)}>Show Code<i className={`${isHidden[5] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[5] ? 'd-none' : ''}`}>
                            <Badge className='rounded-pill' bg="primary-gradient">Primary</Badge>
                            <Badge className='rounded-pill' bg="secondary-gradient">Secondary</Badge>
                            <Badge className='rounded-pill' bg="success-gradient">Success</Badge>
                            <Badge className='rounded-pill' bg="danger-gradient">Danger</Badge>
                            <Badge className='rounded-pill' bg="warning-gradient">Warning</Badge>
                            <Badge className='rounded-pill' bg="info-gradient">Info</Badge>
                            <Badge className='rounded-pill' bg="orange-gradient">orange</Badge>
                            <Badge className='rounded-pill' bg="purple-gradient">purple</Badge>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[5] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Badge className='rounded-pill' bg="primary-gradient">Primary</Badge>
<Badge className='rounded-pill' bg="secondary-gradient">Secondary</Badge>
<Badge className='rounded-pill' bg="success-gradient">Success</Badge>
<Badge className='rounded-pill' bg="danger-gradient">Danger</Badge>
<Badge className='rounded-pill' bg="warning-gradient">Warning</Badge>
<Badge className='rounded-pill' bg="info-gradient">Info</Badge>
<Badge className='rounded-pill' bg="orange-gradient">orange</Badge>
<Badge className='rounded-pill' bg="purple-gradient">purple</Badge>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Outline Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(6)}>Show Code<i className={`${isHidden[6] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[6] ? 'd-none' : ''}`}>
                            <Badge bg="outline-primary">Primary</Badge>
                            <Badge bg="outline-secondary">Secondary</Badge>
                            <Badge bg="outline-success">Success</Badge>
                            <Badge bg="outline-danger">Danger</Badge>
                            <Badge bg="outline-warning">Warning</Badge>
                            <Badge bg="outline-info">Info</Badge>
                            <Badge bg="outline-light text-dark">Light</Badge>
                            <Badge bg="outline-dark">Dark</Badge>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[6] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Badge bg="outline-primary">Primary</Badge>
<Badge bg="outline-secondary">Secondary</Badge>
<Badge bg="outline-success">Success</Badge>
<Badge bg="outline-danger">Danger</Badge>
<Badge bg="outline-warning">Warning</Badge>
<Badge bg="outline-info">Info</Badge>
<Badge bg="outline-light text-dark">Light</Badge>
<Badge bg="outline-dark">Dark</Badge>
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
                                Outline Pill Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(7)}>Show Code<i className={`${isHidden[7] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[7] ? 'd-none' : ''}`}>
                            <Badge className='rounded-pill' bg="outline-primary">Primary</Badge>
                            <Badge className='rounded-pill' bg="outline-secondary">Secondary</Badge>
                            <Badge className='rounded-pill' bg="outline-success">Success</Badge>
                            <Badge className='rounded-pill' bg="outline-danger">Danger</Badge>
                            <Badge className='rounded-pill' bg="outline-warning">Warning</Badge>
                            <Badge className='rounded-pill' bg="outline-info">Info</Badge>
                            <Badge className='rounded-pill' bg="outline-light text-dark">Light</Badge>
                            <Badge className='rounded-pill' bg="outline-dark">Dark</Badge>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[7] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
 <Card.Body>
 <Badge className='rounded-pill' bg="outline-primary">Primary</Badge>
 <Badge className='rounded-pill' bg="outline-secondary">Secondary</Badge>
 <Badge className='rounded-pill' bg="outline-success">Success</Badge>
 <Badge className='rounded-pill' bg="outline-danger">Danger</Badge>
 <Badge className='rounded-pill' bg="outline-warning">Warning</Badge>
 <Badge className='rounded-pill' bg="outline-info">Info</Badge>
 <Badge className='rounded-pill' bg="outline-light text-dark">Light</Badge>
 <Badge className='rounded-pill' bg="outline-dark">Dark</Badge>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Buttons With Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(8)}>Show Code<i className={`${isHidden[8] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[8] ? 'd-none' : ''}`}>
                            <Button variant='primary' className="my-1 me-2">
                                Notifications <Badge className='ms-2' bg="secondary">4</Badge>
                            </Button>
                            <Button variant='secondary' className="my-1 me-2">
                                Notifications <Badge className='ms-2' bg="primary">7</Badge>
                            </Button>
                            <Button variant='success' className="my-1 me-2">
                                Notifications <Badge className='ms-2' bg="danger">12</Badge>
                            </Button>
                            <Button variant='info' className="my-1 me-2">
                                Notifications <Badge className='ms-2' bg="warning">32</Badge>
                            </Button>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[8] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Button variant='primary' className="my-1 me-2">
    Notifications <Badge className='ms-2' bg="secondary">4</Badge>
</Button>
<Button variant='secondary' className="my-1 me-2">
    Notifications <Badge className='ms-2' bg="primary">7</Badge>
</Button>
<Button variant='success' className="my-1 me-2">
    Notifications <Badge className='ms-2' bg="danger">12</Badge>
</Button>
<Button variant='info' className="my-1 me-2">
    Notifications <Badge className='ms-2' bg="warning">32</Badge>
</Button>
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
                                Outline Button Badges
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(9)}>Show Code<i className={`${isHidden[9] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`d-flex flex-wrap gap-2 ${isHidden[9] ? 'd-none' : ''}`}>
                            <Button variant='outline-primary' className="my-1 me-2">
                                Notifications <span className="badge ms-2">4</span>
                            </Button>
                            <Button variant='outline-secondary' className="my-1 me-2">
                                Notifications <span className="badge ms-2">7</span>
                            </Button>
                            <Button variant='outline-success' className="my-1 me-2">
                                Notifications <span className="badge ms-2">12</span>
                            </Button>
                            <Button variant='outline-info' className="my-1 me-2">
                                Notifications <span className="badge ms-2">32</span>
                            </Button>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[9] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
<Card.Body>
<Button variant='outline-primary' className="my-1 me-2">
    Notifications <span as="span" className="badge ms-2">4</span>
</Button>
<Button variant='outline-secondary' className="my-1 me-2">
    Notifications <span as="span" className="badge ms-2">7</span>
</Button>
<Button variant='outline-success' className="my-1 me-2">
    Notifications <span as="span" className="badge ms-2">12</span>
</Button>
<Button variant='outline-info' className="my-1 me-2">
    Notifications <span as="span" className="badge ms-2">32</span>
</Button>
</Card.Body>
`}
                            </code></pre>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">Positioned Badges</div>
                                    <div className="prism-toggle">
                                        <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(10)}>Show Code<i className={`${isHidden[10] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                                    </div>
                                </Card.Header>
                                <Card.Body className={`d-flex flex-wrap gap-4 ${isHidden[10] ? 'd-none' : ''}`}>
                                    <Button variant='primary' className="position-relative">
                                        Inbox
                                        <Badge bg='danger' className="position-absolute top-0 start-100 translate-middle rounded-pill">
                                            99+
                                            <span className="visually-hidden">unread messages</span>
                                        </Badge>
                                    </Button>
                                    <Button variant='secondary' className="position-relative">
                                        Profile
                                        <Badge bg='success' className="position-absolute top-80 start-100 translate-middle p-2 border border-light rounded-circle">
                                            <span className="visually-hidden">New alerts</span>
                                        </Badge>
                                    </Button>
                                    <span className="avatar">
                                        <img src={ALLImages('face2')} alt="img" />
                                        <Badge bg='success' className="position-absolute top-0 start-100 translate-middle p-1 border border-light rounded-circle">
                                            <span className="visually-hidden">New alerts</span>
                                        </Badge>
                                    </span>
                                    <span className="avatar avatar-rounded">
                                        <img src={ALLImages('face15')} alt="img" />
                                        <Badge bg='success' className="position-absolute top-80 start-100 translate-middle p-1 border border-light rounded-circle">
                                            <span className="visually-hidden">New alerts</span>
                                        </Badge>
                                    </span>
                                    <span className="avatar avatar-rounded">
                                        <img src={ALLImages('face10')} alt="img" />
                                        <Badge bg='secondary' className="position-absolute top-0 start-100 translate-middle rounded-pill shadow-lg">1000+
                                            <span className="visually-hidden">New alerts</span>
                                        </Badge>
                                    </span>
                                </Card.Body>
                                <div className={`card-footer border-top-0 ${isHidden[10] ? '' : 'd-none'}`}>
                                    <pre><code className='language-javascript'>
                                        {`
<Card.Body className={\`d-flex flex-wrap gap-4 \${isHidden[10] ? 'd-none' : ''}\`}>
<Button variant='primary' className="position-relative">
    Inbox
    <Badge bg='danger' className="position-absolute top-0 start-100 translate-middle rounded-pill">
        99+
        <span className="visually-hidden">unread messages</span>
    </Badge>
</Button>
<Button variant='secondary' className="position-relative">
    Profile
    <Badge bg='success' className="position-absolute top-80 start-100 translate-middle p-2 border border-light rounded-circle">
        <span className="visually-hidden">New alerts</span>
    </Badge>
</Button>
<span className="avatar">
    <img src={ALLImages('face2')} alt="img" />
    <Badge bg='success' className="position-absolute top-0 start-100 translate-middle p-1 border border-light rounded-circle">
        <span className="visually-hidden">New alerts</span>
    </Badge>
</span>
<span className="avatar avatar-rounded">
    <img src={ALLImages('face15')} alt="img" />
    <Badge bg='success' className="position-absolute top-80 start-100 translate-middle p-1 border border-light rounded-circle">
        <span className="visually-hidden">New alerts</span>
    </Badge>
</span>
<span className="avatar avatar-rounded">
    <img src={ALLImages('face10')} alt="img" />
    <Badge bg='secondary' className="position-absolute top-0 start-100 translate-middle rounded-pill shadow-lg">1000+
        <span className="visually-hidden">New alerts</span>
    </Badge>
</span>
</Card.Body>
`}
                                    </code></pre>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header className="justify-content-between">
                                    <div className="card-title">Custom Badges</div>
                                    <div className="prism-toggle">
                                        <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(11)}>Show Code<i className={`${isHidden[11] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                                    </div>
                                </Card.Header>
                                <Card.Body className={`${isHidden[11] ? 'd-none' : ''}`}>
                                    <div className="d-flex align-items-center gap-5 flex-wrap">
                                        <div>
                                            <Badge bg='outline-secondary' className="custom-badge fs-15 d-inline-flex align-items-center"><i className="ti ti-flame me-1"></i>Hot</Badge>
                                        </div>
                                        <div>
                                            <span className="icon-badge">
                                                <svg className="icon" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" /></svg>
                                                <Badge bg='success' className="rounded-pill">14</Badge>
                                            </span>
                                        </div>
                                        <div>
                                            <Badge bg='light' className="border text-default custom-badge"><i className="fe fe-eye me-2 d-inline-block"></i>13.2k</Badge>
                                        </div>
                                        <div>
                                            <span className="text-badge">
                                                <span className="text fs-18">Inbox</span>
                                                <Badge bg='success' className="rounded-pill">32</Badge>
                                            </span>
                                        </div>
                                    </div>
                                </Card.Body>
                                <div className={`card-footer border-top-0 ${isHidden[11] ? '' : 'd-none'}`}>
                                    <pre><code className='language-javascript'>
                                        {`
 <Card.Body>
 <div className="d-flex align-items-center gap-5 flex-wrap">
     <div>
         <Badge bg='outline-secondary' className="custom-badge fs-15 d-inline-flex align-items-center"><i className="ti ti-flame me-1"></i>Hot</Badge>
     </div>
     <div>
         <span className="icon-badge">
             <svg className="icon" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" /></svg>
             <Badge bg='success' className="rounded-pill">14</Badge>
         </span>
     </div>
     <div>
         <Badge bg='light' className="border text-default custom-badge"><i className="fe fe-eye me-2 d-inline-block"></i>13.2k</Badge>
     </div>
     <div>
         <span className="text-badge">
             <span className="text fs-18">Inbox</span>
             <Badge bg='success' className="rounded-pill">32</Badge>
         </span>
     </div>
 </div>
</Card.Body>
`}
                                    </code></pre>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Headings
                            </div>
                            <div className="prism-toggle">
                                <button className="btn btn-sm btn-primary-light" onClick={() => toggleHidden(12)}>Show Code<i className={`${isHidden[12] ? 'ri-eye-off-line' : 'ri-eye-line'} ms-2 d-inline-block align-middle fs-14 `}></i></button>
                            </div>
                        </Card.Header>
                        <Card.Body className={`${isHidden[12] ? 'd-none' : ''}`}>
                            <h1>Example heading <Badge bg="primary">New</Badge></h1>
                            <h2>Example heading <Badge bg="primary">New</Badge></h2>
                            <h3>Example heading <Badge bg="primary">New</Badge></h3>
                            <h4>Example heading <Badge bg="primary">New</Badge></h4>
                            <h5>Example heading <Badge bg="primary">New</Badge></h5>
                            <h6>Example heading <Badge bg="primary">New</Badge></h6>
                        </Card.Body>
                        <div className={`card-footer border-top-0 ${isHidden[12] ? '' : 'd-none'}`}>
                            <pre><code className='language-javascript'>
                                {`
 <Card.Body>
 <h1>Example heading <Badge bg="primary">New</Badge></h1>
 <h2>Example heading <Badge bg="primary">New</Badge></h2>
 <h3>Example heading <Badge bg="primary">New</Badge></h3>
 <h4>Example heading <Badge bg="primary">New</Badge></h4>
 <h5>Example heading <Badge bg="primary">New</Badge></h5>
 <h6>Example heading <Badge bg="primary">New</Badge></h6>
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

export default Badges;