import { Fragment } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Badge, Card, Carousel, Col, ListGroup, Pagination, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ALLImages from '../../../common/arreydata/Imagedata';


const Blog = () => {
    return (
        <Fragment>
            <Pageheader homepage='Blog' activepage='Blog' page='Blog' />

            <Row>
                <Col xl={12}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="mb-0 fw-medium">Trending Topics</h5>
                        <p className="mb-0 fw-medium">
                            <Link to="#" className="text-primary"><u>View All</u></Link>
                        </p>
                    </div>
                    <Row>
                        <Col xxl={2} xl={2} md={4} sm={4} className="col-6">
                            <Link to="#">
                                <Card className="custom-card bg-dark overlay-card text-fixed-white">
                                    <img src={ALLImages('media73')} className="card-img" alt="..." />
                                    <div className="card-img-overlay d-flex flex-column p-0 over-content-bottom">
                                        <div className="card-footer border-top-0">
                                            <h6 className="fw-medium mb-0 text-fixed-white">Nature</h6>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                        <Col xxl={2} xl={2} md={4} sm={4} className="col-6">
                            <Link to="#">
                                <Card className="custom-card bg-dark overlay-card text-fixed-white">
                                    <img src={ALLImages('media74')} className="card-img" alt="..." />
                                    <div className="card-img-overlay d-flex flex-column p-0 over-content-bottom">
                                        <div className="card-footer border-top-0">
                                            <h6 className="fw-medium mb-0 text-fixed-white">Sports</h6>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                        <Col xxl={2} xl={2} md={4} sm={4} className="col-6">
                            <Link to="#">
                                <Card className="custom-card bg-dark overlay-card text-fixed-white">
                                    <img src={ALLImages('media75')} className="card-img" alt="..." />
                                    <div className="card-img-overlay d-flex flex-column p-0 over-content-bottom">
                                        <div className="card-footer border-top-0">
                                            <h6 className="fw-medium mb-0 text-fixed-white">Food</h6>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                        <Col xxl={2} xl={2} md={4} sm={4} className="col-6">
                            <Link to="#">
                                <Card className="custom-card bg-dark overlay-card text-fixed-white">
                                    <img src={ALLImages('media76')} className="card-img" alt="..." />
                                    <div className="card-img-overlay d-flex flex-column p-0 over-content-bottom">
                                        <div className="card-footer border-top-0">
                                            <h6 className="fw-medium mb-0 text-fixed-white">Travel</h6>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                        <Col xxl={2} xl={2} md={4} sm={4} className="col-6">
                            <Link to="#">
                                <Card className="custom-card bg-dark overlay-card text-fixed-white">
                                    <img src={ALLImages('media77')} className="card-img" alt="..." />
                                    <div className="card-img-overlay d-flex flex-column p-0 over-content-bottom">
                                        <div className="card-footer border-top-0">
                                            <h6 className="fw-medium mb-0 text-fixed-white">Fashion</h6>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                        <Col xxl={2} xl={2} md={4} sm={4} className="col-6">
                            <Link to="#">
                                <Card className="custom-card bg-dark overlay-card text-fixed-white">
                                    <img src={ALLImages('media78')} className="card-img" alt="..." />
                                    <div className="card-img-overlay d-flex flex-column p-0 over-content-bottom">
                                        <div className="card-footer border-top-0">
                                            <h6 className="fw-medium mb-0 text-fixed-white">Animals</h6>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                    </Row>
                </Col>
                <Col xxl={6} xl={12}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body className="p-0">
                            <Carousel controls={false} indicators={false}>
                                <Carousel.Item interval={2000}>
                                    <Link to="#">
                                        <img src={ALLImages('media70')} className="d-block w-100" alt="..." />
                                        <Carousel.Caption className="blog-caption text-start">
                                            <p className="mb-2">The agency has a diverse workforce of just under 18,000 civil servants, and works with many more U.S.</p>
                                            <h6 className="fw-medium mb-2 text-fixed-white">N.A.S.A</h6>
                                            <div className="d-flex align-items-center">
                                                <span className="avatar avatar-sm avatar-rounded me-2">
                                                    <img src={ALLImages('face15')} alt="" />
                                                </span>
                                                <div className="fw-medium">Toni Stark - <span className="fs-11 op-7 fw-normal">12,Dec 2023 - 04:34PM</span></div>
                                            </div>
                                        </Carousel.Caption>
                                    </Link>
                                </Carousel.Item>
                                <Carousel.Item interval={2000}>
                                    <Link to="#">
                                        <img src={ALLImages('media71')} className="d-block w-100" alt="..." />
                                        <Carousel.Caption className="blog-caption text-start">
                                            <p className="mb-2">NASA is committed to providing all categories of businesses in both NASA prime contracts and subcontracts. </p>
                                            <h6 className="fw-medium mb-2 text-fixed-white">NASA Businesses</h6>
                                            <div className="d-flex align-items-center">
                                                <span className="avatar avatar-sm avatar-rounded me-2">
                                                    <img src={ALLImages('face15')} alt="" />
                                                </span>
                                                <div className="fw-medium">Elisha Keens - <span className="fs-11 op-7 fw-normal">23,Dec 2023 - 11:27AM</span></div>
                                            </div>
                                        </Carousel.Caption>
                                    </Link>
                                </Carousel.Item>
                                <Carousel.Item interval={2000}>
                                    <Link to="#">
                                        <img src={ALLImages('media72')} className="d-block w-100" alt="..." />
                                        <Carousel.Caption className="blog-caption text-start">
                                            <p className="mb-2">NASA Nelson served in the U.S. Senate for 18 years from Florida space shuttle mission 61-C in 1986.</p>
                                            <h6 className="fw-medium mb-2 text-fixed-white">NASA Leadership</h6>
                                            <div className="d-flex align-items-center">
                                                <span className="avatar avatar-sm avatar-rounded me-2">
                                                    <img src={ALLImages('face4')} alt="" />
                                                </span>
                                                <div className="fw-medium">Melissa Blue - <span className="fs-11 op-7 fw-normal">16,Dec 2023 - 9:45AM</span></div>
                                            </div>
                                        </Carousel.Caption>
                                    </Link>
                                </Carousel.Item>
                            </Carousel>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={6} xl={12}>
                    <Row>
                        <Col xxl={6} xl={6} lg={6} md={6} sm={6}>
                            <Card className="custom-card">
                                <Link to="#">
                                    <img src={ALLImages('media36')} className="card-img-top" alt="..." />
                                </Link>
                                <Card.Body>
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/blog/blogdetail/`} className="fw-medium fs-14 text-dark mb-1">Touring excites in winter !</Link>
                                    <p className="card-text text-muted mb-4">The holographic principle, theorized to be a property of quantum gravity, postulates that the descriptionThe holographic principle, theorized to be a property of quantum gravity, postulates that the descriptionThe holographic principle, theorized to be a property of quantum gravity, postulates that the description.</p>
                                    <Link to="#" className="btn btn-primary-light">Read More</Link>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-sm avatar-rounded me-2">
                                                <img src={ALLImages('face10')} alt="" />
                                            </div>
                                            <div>
                                                <p className="mb-0 fw-medium">Justin Kim</p>
                                                <p className="text-muted fs-11 mb-0">20,Dec 2023 - 16:32</p>
                                            </div>
                                        </div>
                                        <div className="btn-list">
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-thumb-up-line"></i></button>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-chat-2-line"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xxl={6} xl={6} lg={6} md={6} sm={6}>
                            <Card className="custom-card">
                                <Link to="#">
                                    <img src={ALLImages('media35')} className="card-img-top" alt="..." />
                                </Link>
                                <Card.Body>
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/blog/blogdetail/`} className="fw-medium fs-14 text-dark mb-1"> Boat manufacutrers are in debt !</Link>
                                    <p className="card-text text-muted mb-4">when an unknown printer took a galley of type and scrambled it to make a type specimen book,The holographic principle, theorized to be a property of quantum gravity, postulates that the descriptionThe holographic principle, theorized to be a property of quantum gravity, postulates that.</p>
                                    <Link to="#" className="btn btn-primary-light">Read More</Link>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-sm avatar-rounded me-2">
                                                <img src={ALLImages('face5')} alt="" />
                                            </div>
                                            <div>
                                                <p className="mb-0 fw-medium">Monika Karen</p>
                                                <p className="text-muted fs-11 mb-0">25,Dec 2023 - 12:45</p>
                                            </div>
                                        </div>
                                        <div className="btn-list">
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-thumb-up-line"></i></button>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-chat-2-line"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xl={12}>
                    <Row>
                        <Col xl={6} xxl={8} lg={12} md={12}>
                            <Row>
                                <Col xxl={6} xl={6} lg={6} md={6}>
                                    <Card className="custom-card">
                                        <Link to="#">
                                            <img src={ALLImages('media26')} className="card-img-top" alt="..." />
                                        </Link>
                                        <Card.Body>
                                            <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/blog/blogdetail/`} className="fw-medium fs-14 text-dark mb-1">Features of new car !</Link>
                                            <p className="card-text text-muted mb-3">The holographic principle, theorized to be a property of quantum gravity, postulates that the description.</p>
                                            <Link to="#" className="btn btn-primary-light">Read More</Link>
                                        </Card.Body>
                                        <div className="card-footer">
                                            <div className="d-flex flex-wrap align-items-center justify-content-between">
                                                <div className="d-flex align-items-center">
                                                    <div className="avatar avatar-sm avatar-rounded me-2">
                                                        <img src={ALLImages('face11')} alt="" />
                                                    </div>
                                                    <div>
                                                        <p className="mb-0 fw-medium">Alister Chuk</p>
                                                        <p className="text-muted fs-11 mb-0">18,Dec 2023 - 12:25</p>
                                                    </div>
                                                </div>
                                                <div className="btn-list">
                                                    <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm m-1"><i className="ri-thumb-up-line"></i></button>
                                                    <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm m-1"><i className="ri-chat-2-line"></i></button>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </Col>
                                <Col xxl={6} xl={6} lg={6} md={6}>
                                    <Card className="custom-card">
                                        <Link to="#">
                                            <img src={ALLImages('media31')} className="card-img-top" alt="..." />
                                        </Link>
                                        <Card.Body>
                                            <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/blog/blogdetail/`} className="fw-medium fs-14 text-dark mb-1">Beautiful beach on a sunny day !</Link>
                                            <p className="card-text text-muted mb-3">The holographic principle, theorized to be a property of quantum gravity, postulates that the description.</p>
                                            <Link to="#" className="btn btn-primary-light">Read More</Link>
                                        </Card.Body>
                                        <div className="card-footer">
                                            <div className="d-flex flex-wrap align-items-center justify-content-between">
                                                <div className="d-flex align-items-center">
                                                    <div className="avatar avatar-sm avatar-rounded me-2">
                                                        <img src={ALLImages('face3')} alt="" />
                                                    </div>
                                                    <div>
                                                        <p className="mb-0 fw-medium">Samantha Nans</p>
                                                        <p className="text-muted fs-11 mb-0">25,Dec 2023 - 04:25</p>
                                                    </div>
                                                </div>
                                                <div className="btn-list">
                                                    <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm m-1"><i className="ri-thumb-up-line"></i></button>
                                                    <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm m-1"><i className="ri-chat-2-line"></i></button>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </Col>
                            </Row>
                        </Col>
                        <Col xl={6} xxl={4} lg={12} md={12}>
                            <Card className="custom-card">
                                <Card.Header className="d-flex align-items-center justify-content-between">
                                    <div className="card-title">
                                        Featured Blogs
                                    </div>
                                    <div>
                                        <Badge bg="primary-transparent">32 Blogs</Badge>
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <ListGroup as='ul'>
                                        <ListGroup.Item as='li'>
                                            <div className="d-flex flex-wrap align-items-center">
                                                <span className="avatar avatar-xl me-3">
                                                    <img src={ALLImages('media39')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Samantha Jack</Link>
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
                                            <div className="d-flex flex-wrap align-items-center">
                                                <span className="avatar avatar-xl me-3">
                                                    <img src={ALLImages('media56')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Kirsten Sam</Link>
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
                                            <div className="d-flex flex-wrap align-items-center">
                                                <span className="avatar avatar-xl me-3">
                                                    <img src={ALLImages('media54')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Jessica Karon</Link>
                                                    <p className="mb-1 popular-blog-content text-truncate">
                                                        Ipsum omnis non fugit ad voluptate consequuntur, sed veritatis nesciunt, asperiores, provident temporibus!
                                                    </p>
                                                    <span className="text-muted fs-11">28,Sep 2023 - 08:32</span>
                                                </div>
                                                <div>
                                                    <button className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item as='li'>
                                            <div className="d-flex flex-wrap align-items-center">
                                                <span className="avatar avatar-xl me-3">
                                                    <img src={ALLImages('media25')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Melissa Jackson</Link>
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
                                            <div className="d-flex flex-wrap align-items-center">
                                                <span className="avatar avatar-xl me-3">
                                                    <img src={ALLImages('media52')} className="img-fluid" alt="..." />
                                                </span>
                                                <div className="flex-fill">
                                                    <Link to="#" className="fs-14 fw-medium mb-0">Broad Stuart</Link>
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
                                        <ListGroup.Item className='text-center' as='li'>
                                            <button className="btn btn-primary-light">Load more</button>
                                        </ListGroup.Item>
                                    </ListGroup>

                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Col>
                <Col xl={12}>
                    <Row>
                        <Col xxl={3} xl={6} lg={6} md={6} sm={6} className="col-12">
                            <Card className="custom-card">
                                <Link to="#">
                                    <img src={ALLImages('media40')} className="card-img-top" alt="..." />
                                </Link>
                                <Card.Body>
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/blog/blogdetail/`} className="fw-medium fs-14 text-dark mb-1">Strawberry juice recipe.</Link>
                                    <p className="card-text text-muted mb-3">Want to have something different but healthy to drink? Then look no further!! Strawberry Juice is rich.</p>
                                    <Link to="#" className="btn btn-primary-light">Read More</Link>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-sm avatar-rounded me-2">
                                                <img src={ALLImages('face7')} alt="" />
                                            </div>
                                            <div>
                                                <p className="mb-0 fw-medium">Maria Bose</p>
                                                <p className="text-muted fs-11 mb-0">17,Dec 2023 - 12:32</p>
                                            </div>
                                        </div>
                                        <div className="btn-list">
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-thumb-up-line"></i></button>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-chat-2-line"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xxl={3} xl={6} lg={6} md={6} sm={6} className="col-12">
                            <Card className="custom-card">
                                <Link to="#">
                                    <img src={ALLImages('media61')} className="card-img-top" alt="..." />
                                </Link>
                                <Card.Body>
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/blog/blogdetail/`} className="fw-medium fs-14 text-dark mb-1">Night Sky is pleasent to watch.</Link>
                                    <p className="card-text text-muted mb-3">Sky map showing the night sky tonight from any location. What planets are visible tonight? Where is Mars. </p>
                                    <Link to="#" className="btn btn-primary-light">Read More</Link>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-sm avatar-rounded me-2">
                                                <img src={ALLImages('face2')} alt="" />
                                            </div>
                                            <div>
                                                <p className="mb-0 fw-medium">Helsenky</p>
                                                <p className="text-muted fs-11 mb-0">24,Dec 2023 - 14:21</p>
                                            </div>
                                        </div>
                                        <div className="btn-list">
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-thumb-up-line"></i></button>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-chat-2-line"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xxl={3} xl={6} lg={6} md={6} sm={6} className="col-12">
                            <Card className="custom-card">
                                <Link to="#">
                                    <img src={ALLImages('media42')} className="card-img-top" alt="..." />
                                </Link>
                                <Card.Body>
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/blog/blogdetail/`} className="fw-medium fs-14 text-dark mb-1">Is fashion industry growing ?</Link>
                                    <p className="card-text text-muted mb-3">The holographic principle, theorized to be a property of quantum gravity.</p>
                                    <Link to="#" className="btn btn-primary-light">Read More</Link>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-sm avatar-rounded me-2">
                                                <img src={ALLImages('face12')} alt="" />
                                            </div>
                                            <div>
                                                <p className="mb-0 fw-medium">Jason Mama</p>
                                                <p className="text-muted fs-11 mb-0">19,Dec 2023 - 15:48</p>
                                            </div>
                                        </div>
                                        <div className="btn-list">
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-thumb-up-line"></i></button>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-chat-2-line"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col xxl={3} xl={6} lg={6} md={6} sm={6} className="col-12">
                            <Card className="custom-card">
                                <Link to="#">
                                    <img src={ALLImages('media59')} className="card-img-top" alt="..." />
                                </Link>
                                <Card.Body>
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/blog/blogdetail/`} className="fw-medium fs-14 text-dark mb-1">Raising sun is a blessing to watch ..</Link>
                                    <p className="card-text text-muted mb-3">Rising Sun is a 1993 American buddy cop crime thriller film directed by Philip Kaufman buddy cop crime thriller film.</p>
                                    <Link to="#" className="btn btn-primary-light">Read More</Link>
                                </Card.Body>
                                <div className="card-footer">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-sm avatar-rounded me-2">
                                                <img src={ALLImages('face16')} alt="" />
                                            </div>
                                            <div>
                                                <p className="mb-0 fw-medium">Stuart Hall</p>
                                                <p className="text-muted fs-11 mb-0">13,Dec 2023 - 19:08</p>
                                            </div>
                                        </div>
                                        <div className="btn-list">
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-thumb-up-line"></i></button>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm"><i className="ri-chat-2-line"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <div className="float-end mb-4">
                <nav aria-label="Page navigation" className="">
                    <Pagination className='mb-0'>
                        <Pagination.Item disabled>Prev</Pagination.Item>
                        <Pagination.Item active>{1}</Pagination.Item>
                        <Pagination.Item>{2}</Pagination.Item>
                        <Pagination.Ellipsis />
                        <Pagination.Item>{17}</Pagination.Item>
                        <Pagination.Item className='next_preview'>Next</Pagination.Item>
                    </Pagination>
                </nav>
            </div>
        </Fragment>
    );
};

export default Blog;