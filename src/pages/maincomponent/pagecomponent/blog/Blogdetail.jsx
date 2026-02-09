import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Badge, Card, Col, Form, InputGroup, ListGroup, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';


const Blogdetail = () => {
    return (
        <Fragment>
            <Pageheader homepage='Blog Details' activepage='Blog' page='Blog Details' />
            <Row>
                <Col xl={8}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <p className="fs-18 fw-medium mb-1">Touring excites in winter when we travel with friends !</p>
                                    <div className="d-sm-flex align-items-cneter">
                                        <div className="d-flex align-items-center flex-fill">
                                            <span className="avatar avatar-sm avatar-rounded me-3">
                                                <img src={ALLImages('face15')} alt="" />
                                            </span>
                                            <div>
                                                <p className="mb-0 fw-medium">Toni Stark - <span className="fs-11 text-muted fw-normal">Tue,25 Dec 2023 - 11:45</span></p>
                                                <p className="mb-0 text-muted"></p>
                                            </div>
                                        </div>
                                        <div className="mt-sm-0 mt-2">
                                            <Badge bg="primary" className='me-1'>Nature</Badge>
                                            <Badge bg="secondary">Travel</Badge>
                                        </div>
                                    </div>
                                </Card.Body>
                                <Link to="#">
                                    <img src={ALLImages('media23')} className="card-img rounded-0 blog-details-img" alt="..." />
                                </Link>
                                <Card.Body className="border-bottom border-block-end-dashed">
                                    <div className="d-sm-flex d-block align-items-center justify-content-between">
                                        <div className="d-flex align-items-cener">
                                            <Badge bg="success-transparent" className='me-3'>
                                                <i className="ri-thumb-up-line me-1 align-middle d-inline-block"></i> 32 Likes
                                            </Badge>
                                            <Badge bg="info-transparent" className='me-3'>
                                                <i className="ri-chat-4-line me-1 align-middle d-inline-block"></i> 10 Comments
                                            </Badge>
                                        </div>
                                        <div className="btn-list mt-sm-0 mt-2">
                                            <OverlayTrigger overlay={<Tooltip>Like</Tooltip>}><button className="btn btn-icon btn-sm btn-primary-light"><i className="ri-thumb-up-line"></i></button></OverlayTrigger>
                                            <OverlayTrigger overlay={<Tooltip>Share</Tooltip>}><button className="btn btn-icon btn-sm btn-primary-light"><i className="ri-share-line"></i></button></OverlayTrigger>
                                            <button className="btn btn-sm btn-secondary-light"><i className="ri-chat-4-line me-1 align-middle d-inline-block"></i>Comment</button>
                                        </div>
                                    </div>
                                </Card.Body>
                                <Card.Body>
                                    <h6 className="fw-medium">
                                        Seeing with “fresh eyes” – A deeper nature experience
                                    </h6>
                                    <p className="mb-4 text-muted">
                                        Around the time I first learned how to meditate, something amazing happened to me. It happened one day, quite spontaneously.  I was working as a lawyer at the time and I used to walk down a little lane way to the train station on my commute to work. It’s not an especially beautiful lane way
                                    </p>
                                    <p className="mb-5 text-muted">
                                        The world is animated by the wind. This invisible, mysterious force can bring a landscape alive. Its absence can cast a calm stillness over the earth. On barren mountain tops its power is barely perceptible; in forests and seas its presence becomes manifest. Winds are wild, and sometimes destructive. When we look deeply into the surely gravity’s law, strong as an ocean current, takes hold of even the strongest thing and pulls it toward the heart of the world. Each thing- each stone, blossom, child – is held in place. Only we, in our arrogance, push out beyond what we belong to for some empty freedom. If we surrendered
                                    </p>
                                    <Card className="custom-card bg-light mb-5 shadow-none">
                                        <Link to="#" className="card-anchor"></Link>
                                        <Card.Body>
                                            <blockquote className="blockquote mb-0 text-center">
                                                <p className="fs-16 fw-medium mb-2 text-dark">In nature, nothing is perfect and everything is perfect. Trees can be contorted, bent in weird ways, and they're still beautiful..</p>
                                                <footer className="blockquote-footer mt-2 fs-14 op-7">Someone famous as <cite title="Source Title">-Alice Walker</cite></footer>
                                            </blockquote>
                                        </Card.Body>
                                    </Card>
                                    <p className="mb-5 text-muted">
                                        From enchanting nature's beauty quotes that evoke visions of lush meadows full of brilliantly-colored flowers or dense forests with sky-high trees to famous quotes about nature's ever-present—and absolutely fundamental—role in our lives, these 101 quotes about nature will have you itching to get off your couch and get outside. For famous <b>quotes about nature</b>, we have them here!
                                    </p>
                                    <p className="text-center">
                                        <button className="btn btn-primary">Load More</button>
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header>
                                    <div className="card-title">
                                        Leave a Comment
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <Row className="gy-3">
                                        <Col xl={6}>
                                            <label htmlFor="blog-first-name" className="form-label">First Name</label>
                                            <input type="text" className="form-control" id="blog-first-name" placeholder="Enter Name" />
                                        </Col>
                                        <Col xl={6}>
                                            <label htmlFor="blog-last-name" className="form-label">Last Name</label>
                                            <input type="text" className="form-control" id="blog-last-name" placeholder="Enter Name" />
                                        </Col>
                                        <Col xl={12}>
                                            <label htmlFor="blog-email" className="form-label">Email ID</label>
                                            <input type="text" className="form-control" id="blog-email" placeholder="Enter Email" />
                                        </Col>
                                        <Col xl={12}>
                                            <label htmlFor="blog-comment" className="form-label">Write Comment</label>
                                            <textarea className="form-control" id="blog-comment" rows={5} />
                                        </Col>
                                    </Row>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="text-end">
                                        <button className="btn btn-primary-light">Post Comment</button>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xl={4}>
                    <Row>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Body className="text-center p-4">
                                    <span className="avatar avatar-rounded avatar-xxl mb-3">
                                        <img src={ALLImages('face2')} alt="img" />
                                    </span>
                                    <p className="mb-1 fs-15 fw-medium text-dark lh-1">Emiley Jackson</p>
                                    <p className="fs-12 text-muted mb-1"><span>emaileyjackson2134</span>@gmail.com</p>
                                    <p className="text-muted mb-0 p-3 pb-0">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution </p>
                                </Card.Body>
                                <div className="card-footer border-block-start-dashed text-center">
                                    <div className="btn-list">
                                        <div className="btn-list">
                                            <button className="btn btn-sm btn-icon btn-primary-light btn-wave waves-effect waves-light">
                                                <i className="ri-facebook-line"></i>
                                            </button>
                                            <button className="btn btn-sm btn-icon btn-secondary-light btn-wave waves-effect waves-light">
                                                <i className="ri-twitter-x-line"></i>
                                            </button>
                                            <button className="btn btn-sm btn-icon btn-warning-light btn-wave waves-effect waves-light">
                                                <i className="ri-instagram-line"></i>
                                            </button>
                                            <button className="btn btn-sm btn-icon btn-success-light btn-wave waves-effect waves-light">
                                                <i className="ri-github-line"></i>
                                            </button>
                                            <button className="btn btn-sm btn-icon btn-danger-light btn-wave waves-effect waves-light">
                                                <i className="ri-youtube-line"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header>
                                    <div className="card-title">
                                        Recent Posts
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <ListGroup as='ul'>
                                        <ListGroup.Item as='li'>
                                            <div className="d-flex gap-3 flex-wrap align-items-center">
                                                <span className="avatar avatar-xl">
                                                    <img src={ALLImages('media39')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Animals</Link>
                                                    <p className="mb-1 popular-blog-content text-truncate">
                                                        There are many variations of passages of Lorem Ipsum available
                                                    </p>
                                                    <span className="text-muted fs-11">24,Nov 2023 - 18:27</span>
                                                </div>
                                                <div>
                                                    <button className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <div className="d-flex gap-3 flex-wrap align-items-center">
                                                <span className="avatar avatar-xl">
                                                    <img src={ALLImages('media56')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Travel</Link>
                                                    <p className="mb-1 popular-blog-content text-truncate">
                                                        Latin words, combined with a handful of model sentence
                                                    </p>
                                                    <span className="text-muted fs-11">28,Nov 2023 - 10:45</span>
                                                </div>
                                                <div>
                                                    <button className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <div className="d-flex gap-3 flex-wrap align-items-center">
                                                <span className="avatar avatar-xl">
                                                    <img src={ALLImages('media54')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Interior</Link>
                                                    <p className="mb-1 popular-blog-content text-truncate">
                                                        Contrary to popular belief, Lorem Ipsum is not simply random
                                                    </p>
                                                    <span className="text-muted fs-11">30,Nov 2023 - 08:32</span>
                                                </div>
                                                <div>
                                                    <button className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <div className="d-flex gap-3 flex-wrap align-items-center">
                                                <span className="avatar avatar-xl">
                                                    <img src={ALLImages('media52')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Nature</Link>
                                                    <p className="mb-1 popular-blog-content text-truncate">
                                                        It was popularised in the 1960s with the release of Letraset sheets containing
                                                    </p>
                                                    <span className="text-muted fs-11">3,Dec 2023 - 12:56</span>
                                                </div>
                                                <div>
                                                    <button className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li' className='text-center'>
                                            <button className="btn btn-primary-light">Load more</button>
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header>
                                    <div className="card-title">
                                        Newsletter
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <div className="text-center">
                                        <h6 className="fw-medium mb-3"><span className="text-primary fs-18">1658</span> Subscribers</h6>

                                        <InputGroup className="mb-3">
                                            <Form.Control placeholder="Email Here" aria-label="Username" aria-describedby="basic-addon1" />
                                            <InputGroup.Text id="basic-addon1" className="btn btn-primary">Subscribe</InputGroup.Text>
                                        </InputGroup>
                                        <label className="form-check-label">
                                            By Subscribing you accept to <Link to="#" className="text-success"><u>privacy policy</u></Link>
                                        </label>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header>
                                    <div className="card-title">
                                        Explore Topics
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <ListGroup as='ul'>
                                        <ListGroup.Item as='li'>
                                            <Link to="#">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center">
                                                        <div>
                                                            <span className="avatar avatar-xs bg-secondary avatar-rounded">
                                                                N
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="fw-medium ms-2">Nature</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Badge bg="light" className='text-default rounded-pill'>21</Badge>
                                                    </div>
                                                </div>
                                            </Link>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <Link to="#">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center">
                                                        <div>
                                                            <span className="avatar avatar-xs bg-success avatar-rounded">
                                                                S
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="fw-medium ms-2">Sports</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Badge bg="light" className='text-default rounded-pill'>16</Badge>
                                                    </div>
                                                </div>
                                            </Link>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <Link to="#">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center">
                                                        <div>
                                                            <span className="avatar avatar-xs bg-warning avatar-rounded">
                                                                F
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="fw-medium ms-2">Food</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Badge bg="light" className='text-default rounded-pill'>06</Badge>
                                                    </div>
                                                </div>
                                            </Link>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <Link to="#">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center">
                                                        <div>
                                                            <span className="avatar avatar-xs bg-danger avatar-rounded">
                                                                T
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="fw-medium ms-2">Travel</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Badge bg="light" className='text-default rounded-pill'>18</Badge>
                                                    </div>
                                                </div>
                                            </Link>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <Link to="#">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center">
                                                        <div>
                                                            <span className="avatar avatar-xs bg-primary avatar-rounded">
                                                                F
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="fw-medium ms-2">Fashion</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Badge bg="light" className='text-default rounded-pill'>09</Badge>
                                                    </div>
                                                </div>
                                            </Link>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <Link to="#">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center">
                                                        <div>
                                                            <span className="avatar avatar-xs bg-secondary avatar-rounded">
                                                                B
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="fw-medium ms-2">Beauty</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Badge bg="light" className='text-default rounded-pill'>11</Badge>
                                                    </div>
                                                </div>
                                            </Link>
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={12}>
                            <Card className="custom-card">
                                <Card.Header>
                                    <div className="card-title">
                                        Popular Tags
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <div className="blog-popular-tags">
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#blogger</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#styleblogger</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#livecolorfully</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#amwriting</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#analytics</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#designblogger</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#picoftheday</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#adventure</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#landscape</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#fitnessgoals</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#foodblogger</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#vegan</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#portrait</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#canonphotography</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#fineart</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#trending</Badge>
                                        </Link>
                                        <Link to="#">
                                            <Badge bg="light" className='text-muted'>#lifestyle</Badge>
                                        </Link>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

        </Fragment>
    );
};

export default Blogdetail;