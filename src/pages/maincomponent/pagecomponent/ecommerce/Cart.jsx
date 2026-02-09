import { Fragment, useEffect, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, InputGroup, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import { products } from '../../../common/arreydata/Commondata';
import { Link } from 'react-router-dom';
import Swal from "sweetalert2";


const Cart = () => {


    const [cart, setCart] = useState(
        products.map((product) => ({
            ...product,
            quantity: product.quantity,
            total: product.quantity * product.price,
        }))
    );

    //Decrement data

    const dec = (id) => {
        setCart((prevCart) => {
            const updatedCart = prevCart.map((item) => {
                if (item.id === id && item.quantity > 0) {
                    const newQuantity = item.quantity - 1;
                    const newTotal = newQuantity * item.price;
                    return { ...item, quantity: newQuantity, total: newTotal };
                }
                return item;
            });
            return updatedCart;
        });
    };

    //Increment data

    const inc = (id) => {
        setCart((prevCart) => {
            const updatedCart = prevCart.map((item) => {
                if (item.id === id && item.quantity < 10) {
                    const newQuantity = item.quantity + 1;
                    const newTotal = newQuantity * item.price;
                    return { ...item, quantity: newQuantity, total: newTotal };
                }
                return item;
            });
            return updatedCart;
        });
    };

    //Deleting data

    const removeItem = (id) => {
        Style2().then((result) => {
            if (result.isConfirmed) {
                setCart((prevCart) => prevCart.filter((item) => item.id !== id));
                Swal.fire(
                    'Deleted!',
                    'Your file has been deleted.',
                    'success'
                );
            }
        });
    };

    function Style2() {
        return Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#5e76a6',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Yes, delete it!'
        });
    }

    //Dynamical data change in cart if data added in cart

    const subTotal = cart.reduce((total, item) => total + item.total, 0);
    const discountedSubTotal = subTotal - 129;
    const subTotalAfterDelivery = discountedSubTotal - 49;
    const totalBill = subTotalAfterDelivery > 0 ? (subTotalAfterDelivery + 169) * 0.85 : 0;


    //Count down timmer

    const [countdown, setCountdown] = useState({ hours: 18, minutes: 32 });

    useEffect(() => {
        const intervalId = setInterval(() => {
            if (countdown.hours === 0 && countdown.minutes === 0) {
                clearInterval(intervalId);
            } else {
                setCountdown((prevCountdown) => {
                    if (prevCountdown.minutes === 0) {
                        return { hours: prevCountdown.hours - 1, minutes: 59 };
                    } else {
                        return { hours: prevCountdown.hours, minutes: prevCountdown.minutes - 1 };
                    }
                });
            }
        }, 60000);

        return () => clearInterval(intervalId);

    }, [countdown]);

    const formatDigits = (value) => (value < 10 ? `0${value}` : value);

    return (
        <Fragment>
            <Pageheader homepage='Cart' activepage='Ecommerce' page='Cart' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">Cart Items</div>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                <Col xxl={9}>
                                    <Card className="custom-card overflow-hidden shadow-none border border-bottom-0 mb-xxl-0" id="cart-container-delete">
                                        <Card.Body className="p-0">
                                            <div className="table-responsive">
                                                <table className="table text-nowrap">
                                                    <thead>
                                                        <tr>
                                                            <th>
                                                                Product Name
                                                            </th>
                                                            <th>
                                                                Quantity
                                                            </th>
                                                            <th>
                                                                Total
                                                            </th>
                                                            <th>
                                                                Action
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {cart.map((product) => (
                                                            <tr key={product.id}>
                                                                <td>
                                                                    <div className="d-flex align-items-start">
                                                                        <div className="me-3">
                                                                            <span className="avatar avatar-xxl bg-light">
                                                                                <img src={product.image} alt="" />
                                                                            </span>
                                                                        </div>
                                                                        <div>
                                                                            <div className="mb-1 fs-14 fw-medium">
                                                                                <Link to="#">{product.name}</Link>
                                                                            </div>
                                                                            <div className="mb-1">
                                                                                <span className="me-1">Size:</span>
                                                                                <span className="fw-normal text-muted">{product.size}</span>
                                                                            </div>
                                                                            <div className="mb-2">
                                                                                <span className="me-1">Color:</span>
                                                                                <span className="fw-normal text-muted">{product.color}
                                                                                    {product.id == 2 ? <span className="badge bg-secondary ms-3">25% off</span> : ' '}
                                                                                    <span className={`badge ${product.stockStatus == 'Out Of Stock' ? 'bg-light text-default' : 'bg-success-transparent'} ms-3`}>{product.stockStatus}</span></span>
                                                                            </div>
                                                                            <div className="hstack gap-3">
                                                                                <Link to="#" className="fs-12 link-primary fw-normal">
                                                                                    Save for later
                                                                                </Link>
                                                                                <div className="vr"></div>
                                                                                <Link to="#" className="link-primary fw-normal">
                                                                                    Share
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="product-quantity-container">
                                                                    <InputGroup className="rounded flex-nowrap">
                                                                        <Button variant='outline-light' className="btn btn-icon bg-transparent border input-group-text flex-fill product-quantity-minus border-end-0" onClick={() => dec(product.id)}><i className="ri-subtract-line"></i></Button>
                                                                        <span className="form-control form-control-sm product-quantity-value text-center w-100" aria-label="quantity" id="product-quantity4">{product.quantity}</span>
                                                                        <Button variant='outline-light' className="btn btn-icon bg-transparent border input-group-text flex-fill product-quantity-plus border-start-0" onClick={() => inc(product.id)}><i className="ri-add-line"></i></Button>
                                                                    </InputGroup>
                                                                </td>
                                                                <td>
                                                                    <div className="fs-14 fw-medium">${product.price}</div>
                                                                </td>
                                                                <td>
                                                                    <OverlayTrigger overlay={<Tooltip>Add To Wishlist</Tooltip>}><Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/wishlist/`} className="btn btn-icon btn-success-ghost me-2"><i className="ri-heart-line"></i></Link></OverlayTrigger>
                                                                    <OverlayTrigger overlay={<Tooltip>Remove From cart</Tooltip>}><Button variant='danger-ghost' className="btn btn-icon btn-delete" onClick={() => removeItem(product.id)}><i className="ri-delete-bin-line"></i></Button></OverlayTrigger>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                    <Card className="custom-card d-none" id="cart-empty-cart">
                                        <Card.Header>
                                            <div className="card-title">
                                                Empty Cart
                                            </div>
                                        </Card.Header>
                                        <Card.Body>
                                            <div className="cart-empty text-center">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="svg-muted" width="24" height="24" viewBox="0 0 24 24"><path d="M18.6 16.5H8.9c-.9 0-1.6-.6-1.9-1.4L4.8 6.7c0-.1 0-.3.1-.4.1-.1.2-.1.4-.1h17.1c.1 0 .3.1.4.2.1.1.1.3.1.4L20.5 15c-.2.8-1 1.5-1.9 1.5zM5.9 7.1 8 14.8c.1.4.5.8 1 .8h9.7c.5 0 .9-.3 1-.8l2.1-7.7H5.9z" /><path d="M6 10.9 3.7 2.5H1.3v-.9H4c.2 0 .4.1.4.3l2.4 8.7-.8.3zM8.1 18.8 6 11l.9-.3L9 18.5z" /><path d="M20.8 20.4h-.9V20c0-.7-.6-1.3-1.3-1.3H8.9c-.7 0-1.3.6-1.3 1.3v.5h-.9V20c0-1.2 1-2.2 2.2-2.2h9.7c1.2 0 2.2 1 2.2 2.2v.4z" /><path d="M8.9 22.2c-1.2 0-2.2-1-2.2-2.2s1-2.2 2.2-2.2c1.2 0 2.2 1 2.2 2.2s-1 2.2-2.2 2.2zm0-3.5c-.7 0-1.3.6-1.3 1.3 0 .7.6 1.3 1.3 1.3.8 0 1.3-.6 1.3-1.3 0-.7-.5-1.3-1.3-1.3zM18.6 22.2c-1.2 0-2.2-1-2.2-2.2s1-2.2 2.2-2.2c1.2 0 2.2 1 2.2 2.2s-.9 2.2-2.2 2.2zm0-3.5c-.8 0-1.3.6-1.3 1.3 0 .7.6 1.3 1.3 1.3.7 0 1.3-.6 1.3-1.3 0-.7-.5-1.3-1.3-1.3z" /></svg>
                                                <h3 className="fw-bold mb-1">Your Cart is Empty</h3>
                                                <h5 className="mb-3">Add some items to make me happy :)</h5>
                                                <Link to="#" className="btn btn-primary btn-wave m-3" data-abc="true">continue shopping <i className="bi bi-arrow-right ms-1"></i></Link>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <div className="col-xxl-3">
                                    <Card className="custom-card shadow-none border mb-0">
                                        <div className="p-3 border-bottom d-block">
                                            <div className="alert alert-success text-center" role="alert">
                                                <span className="text-default">Sale Ends in</span> 
                                                <span className="fw-medium fs-14 text-success mx-2">{formatDigits(countdown.hours)} Hours : {formatDigits(countdown.minutes)} Minutes</span>
                                            </div>
                                        </div>
                                        <Card.Body className="p-0">
                                            <div className="p-3 border-bottom border-block-end-dashed">
                                                <p className="mb-2 fw-medium">Delivery:</p>
                                                <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                    <input type="radio" className="btn-check" name="btnradio" id="btnradio1" />
                                                    <label className="btn btn-outline-primary text-default" htmlFor="btnradio1">Free Delivery</label>
                                                    <input type="radio" className="btn-check" name="btnradio" id="btnradio2" defaultChecked />
                                                    <label className="btn btn-outline-primary text-default" htmlFor="btnradio2">Express Delivery</label>
                                                </div>
                                                <p className="mb-0 mt-2 fs-12 text-muted">Delivered by 24,Nov 2023</p>
                                            </div>
                                            <div className="p-3 border-bottom border-block-end-dashed">
                                                <div className="input-group mb-1">
                                                    <input type="text" className="form-control form-control-sm" placeholder="Coupon Code" aria-label="coupon-code" aria-describedby="coupons" />
                                                    <button className="btn btn-primary input-group-text" id="coupons">Apply</button>
                                                </div>
                                                <Link to="#" className="fs-12 text-success">10% off on first purchase</Link>
                                            </div>
                                            <div className="p-3 border-bottom border-block-end-dashed">
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <div className="text-muted op-7">Sub Total</div>
                                                    <div className="fw-medium fs-14">${subTotal}</div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <div className="text-muted op-7">Discount</div>
                                                    <div className="fw-medium fs-14 text-success">10% - $129</div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <div className="text-muted op-7">Delivery Charges</div>
                                                    <div className="fw-medium fs-14 text-danger">- $49</div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <div className="text-muted op-7">Service Tax (18%)</div>
                                                    <div className="fw-medium fs-14">+ $169</div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="text-muted op-7">Total :</div>
                                                    <div className="fw-medium fs-14 text-primary"> ${totalBill.toFixed(2)}</div>
                                                </div>
                                            </div>
                                            <div className="p-3 d-grid">
                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/checkout/`} className="btn btn-primary btn-wave mb-2">Proceed To Checkout</Link>
                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/product/`} className="btn btn-secondary btn-wave">Continue Shopping</Link>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Cart;