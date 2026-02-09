import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Card, Col, Pagination, Row } from 'react-bootstrap';
import ALLImages from '../../common/arreydata/Imagedata';

const Review = () => {
    return (
        <Fragment>
            <Pageheader homepage='Reviews' activepage='Pages' page='Reviews' />
            <div className="container-lg">
                <Row className="justify-content-center">
                    <Col xxl={10} xl={12} lg={12} md={12} sm={12}>
                        <Card className="custom-card">
                            <Card.Body>
                                <ul className="list-unstyled reviews-list">
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face15')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">James</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">CEO OF NORJA</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-half-fill"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>12 days ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>James</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face4')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">Sophia</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">MANAGER CHO</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-half-fill"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>7 days ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>Sophia</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face2')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">Charlotte</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">CEO OF EMPIRO</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-line"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>2 days ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>Charlotte</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face10')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">Benjamin</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">CHIEF SECRETARY MBIO</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-half-fill"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>16 hrs ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>Benjamin</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face12')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">Richard</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">CEO ARMEDILLO</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-line"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>22 days ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>Richard</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face3')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">Isabella</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">AGGENT AMIO</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-half-fill"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>26 days ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>Isabella</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face16')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">Joseph</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">CEO MR BRAND</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>1 month ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>Joseph</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face5')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">Scarlett</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">CEO AIBMO</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-half-fill"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>1 month ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>Scarlett</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="p-3 border rounded">
                                            <div className="d-sm-flex align-items-center mb-4">
                                                <span className="avatar avatar-md avatar-rounded me-3">
                                                    <img src={ALLImages('face7')} alt="" />
                                                </span>
                                                <div className="flex-fill">
                                                    <p className="mb-0 fw-medium fs-14 text-primary">Harper</p>
                                                    <p className="mb-0 fs-10 fw-medium text-muted">CHIEF SECRETARY BHOL</p>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted">Rating : </span>
                                                    <span className="text-warning d-block ms-1">
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                        <i className="ri-star-fill me-1"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-sm-flex align-items-end justify-content-between gap-5">
                                                <p className="text-muted mb-0">- Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum autem quaerat distinctio Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, facilis temporibus repellat laudantium dolor impedit alias sed, nobis esse saepe labore corporis aliquam natus beatae, numquam blanditiis in excepturi iste.similique impedit id ullam dolore ipsum mollitia sit.</p>
                                                <div className="fs-12 fw-medium text-muted text-end w-25">
                                                    <span>2 month ago</span>
                                                    <span className="d-block fw-normal fs-12 text-success"><i>Harper</i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </Card.Body>
                        </Card>

                        <Pagination className="mb-5 justify-content-end">
                            <Pagination.Item disabled>Prev</Pagination.Item>
                            <Pagination.Item active>{1}</Pagination.Item>
                            <Pagination.Item>{2}</Pagination.Item>
                            <Pagination.Item>{3}</Pagination.Item>
                            <Pagination.Item className='text-primary'>next</Pagination.Item>
                        </Pagination>
                    </Col>
                </Row>
            </div>
        </Fragment>
    );
};

export default Review;