import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Dropdown, Form, Pagination, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { ordersData } from '../../../common/arreydata/Commondata';
import { Link } from 'react-router-dom';

const Order = () => {

    //Search functionality

    const [searchTerm, setSearchTerm] = useState('');

    const filteredOrders = ordersData.filter(
        (order) =>
            order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (order.id === 4 || order.id === 11
                ? 'cancelled'
                : 'Delivered'
            ).toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <Fragment>
            <Pageheader homepage='Orders' activepage='Ecommerce' page='Orders' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body className="d-flex align-items-center flex-wrap">
                            <div className="flex-fill">
                                <span className="mb-0 fs-14 text-muted">Total number of orders placed upto now : <span className="fw-medium text-success">28</span></span>
                            </div>
                            <Dropdown>
                                <Dropdown.Toggle variant="light" className='m-1' id="dropdown-basic">Sort By</Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#/action-1">Date</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">Price</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Category</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                            <div className="d-flex align-items-center m-1" role="search">
                                <Form.Control type="search" placeholder="Search" aria-label="Search" onChange={(e) => setSearchTerm(e.target.value)} />
                                <Button variant='light' className="ms-2" type="submit">Search</Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                {filteredOrders.length > 0 ? (
                    <Fragment>
                        {filteredOrders.map((order, index) => (
                            <Col key={index} xl={6} xxl={4} lg={6} md={6} sm={12}>
                                <Card className="custom-card">
                                    <Card.Header className="d-block">
                                        <div className="d-sm-flex d-block align-items-center">
                                            <div className='me-2'>
                                                {order.id === 11 ? (
                                                    <span className="avatar bg-light avatar-md mb-1">
                                                        <img src={ALLImages('jpg13')} alt="" />
                                                    </span>
                                                ) : (
                                                    <span className="avatar bg-light avatar-md mb-1">
                                                        <img src={ALLImages(`jpg${index + 1}`)} alt="" />
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex-fill">
                                                <Link to="#">
                                                    <span className="fs-14 fw-medium">{order.product}</span>
                                                </Link>
                                                <span className="d-block text-success">{order.price}</span>
                                            </div>
                                            <div className="text-sm-center">
                                                <span className="fs-14 fw-medium">Order Id :</span>
                                                <span className="d-sm-block">{order.orderId}</span>
                                            </div>
                                        </div>
                                    </Card.Header>
                                    <Card.Body>
                                        <div className="d-flex align-items-center">
                                            <div className="orders-delivery-address">
                                                <p className="mb-1 fw-medium">Delivery Address</p>
                                                <p className="text-muted mb-0">{order.address}</p>
                                            </div>
                                            {order.id === 3 || order.id === 4 || order.id === 5 || order.id === 10 || order.id === 11 || order.id === 12 ? (
                                                <div className="ms-auto">
                                                    <span className={`badge bg-${order.id === 3 || order.id === 5 || order.id === 10 || order.id === 12 ? 'success' : 'danger'}`}>{order.id === 4 || order.id === 11 ? 'cancelled' : 'Delivered'}</span>
                                                </div>
                                            ) : (
                                                <div className="ms-auto text-end">
                                                    <span className="text-muted fs-12">Delivered By</span>
                                                    <span className="d-block text-primary fw-medium">{order.deliveryDate}</span>
                                                </div>
                                            )}
                                        </div>
                                    </Card.Body>
                                    {order.id === 4 || order.id === 11 ? (
                                        <div className="card-footer">
                                            <div className="float-end">
                                                <button className="btn btn-sm btn-primary">Buy Now</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="card-footer d-sm-flex d-block justify-content-between align-items-center">
                                            {([1, 2, 6, 7, 8, 9].includes(order.id)) ? (
                                                <div>
                                                    <span className="text-muted me-1">Status:</span>
                                                    <span className={`badge bg-${(order.id === 1 || order.id === 6 || order.id === 8) ? 'success' : (order.id === 2 || order.id === 9) ? 'primary' : 'warning'}-transparent`}>{order.status}</span>
                                                </div>
                                            ) : (
                                                <div className='fs-11'>
                                                    <span className="text-muted me-2">Delivered on:</span>
                                                    <span className='fw-medium'>{order.deliveryDate}</span>
                                                </div>
                                            )}

                                            <div className="mt-sm-0 mt-2">
                                                {order.id === 3 || order.id === 5 || order.id === 10 || order.id === 12 ? (
                                                    <button className="btn btn-sm btn-primary-ghost">Rate Product<i className="bi bi-star-fill ms-2 fs-12 text-warning"></i></button>
                                                ) : (<button className="btn btn-sm btn-danger-ghost">Cancel Order</button>)}
                                            </div>
                                        </div>
                                    )}
                                </Card>
                            </Col>
                        ))}
                    </Fragment>
                ) : (
                    <p className='text-center'>No data found</p>
                )}
            </Row>

            <Pagination className='justify-content-end'>
                <Pagination.Item disabled>Previous</Pagination.Item>
                <Pagination.Item>{1}</Pagination.Item>
                <Pagination.Item>{2}</Pagination.Item>
                <Pagination.Item>{3}</Pagination.Item>
                <Pagination.Item>Next</Pagination.Item>
            </Pagination>

        </Fragment>
    );
};

export default Order;