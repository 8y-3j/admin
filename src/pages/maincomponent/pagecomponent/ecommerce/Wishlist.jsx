import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Pagination, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { WishlistData } from '../../../common/arreydata/Commondata';
import Swal from "sweetalert2";


const Wishlist = () => {

    //Delete function

    const [wishlistdata, setWishlistData] = useState(WishlistData);
    // const handleDelete = (productId) => { 
    //     const updatedWishlistData = wishlistdata.filter((product) => product.id !== productId);
    //     setWishlistData(updatedWishlistData);
    // };

    const handleDelete = (productId) => {
        Style2().then((result) => {
            if (result.isConfirmed) {
                const updatedWishlistData = wishlistdata.filter((product) => product.id !== productId);
                setWishlistData(updatedWishlistData);
                Swal.fire(
                    'Deleted!',
                    'Your item has been removed from the wishlist.',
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
    return (
        <Fragment>
            <Pageheader homepage='Wishlist' activepage='Ecommerce' page='Wishlist' />
            <Row>
                {wishlistdata.length === 0 ? (<p className='text-center'>Wishlist is Empty</p>) :
                    (wishlistdata.map((product) => (
                        <Col key={product.id} xxl={3} xl={6} lg={6} md={6} sm={12}>
                            <Card className="custom-card product-card">
                                <Card.Body>
                                    <Link to="#" className="product-image">
                                        <img src={product.image} className="card-img mb-3" alt="..." />
                                    </Link>
                                    <div className="product-icons">
                                        <Link to="#" className="wishlist btn-delete" onClick={() => handleDelete(product.id)}>
                                            <i className="ri-close-line"></i>
                                        </Link>
                                    </div>
                                    <p className="product-name fw-medium mb-0 d-flex align-items-center justify-content-between">
                                        {product.name}
                                        <span className="float-end text-warning fs-12">
                                            {product.rating}<i className="ri-star-s-fill align-middle ms-1"></i>
                                        </span>
                                    </p>
                                    <p className="product-description fs-11 text-muted mb-2">{product.description}</p>
                                    <p className="mb-1 fw-medium fs-16 d-flex align-items-center justify-content-between">
                                        <span>${product.discountPrice}<span className="text-muted text-decoration-line-through ms-1 op-6 d-inline-block">${product.originalPrice}</span></span>
                                        <span className="badge bg-secondary-transparent float-end fs-10">{product.discountPercentage}% off</span>
                                    </p>
                                    <p className="fs-11 text-success fw-medium mb-0 d-flex align-items-center">
                                        <i className="ti ti-discount-2 fs-16 me-1"></i>Offer Price ${product.discountPrice}
                                    </p>
                                </Card.Body>
                                <div className="card-footer text-center">
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/cart/`} className="btn btn-primary-ghost m-1">
                                        <i className="ri-shopping-cart-2-line me-2 align-middle d-inline-block"></i>Move To Cart
                                    </Link>
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/productdetails/`} className="btn btn-success-ghost m-1">
                                        <i className="ri-eye-line me-2 align-middle d-inline-block"></i>View Product
                                    </Link>
                                </div>
                            </Card>
                        </Col>
                    )))}

            </Row>


            <Pagination className="justify-content-end">
                <Pagination.Item disabled>Previous</Pagination.Item>
                <Pagination.Item>{1}</Pagination.Item>
                <Pagination.Item>{2}</Pagination.Item>
                <Pagination.Item>{3}</Pagination.Item>
                <Pagination.Item>Next</Pagination.Item>
            </Pagination>
        </Fragment>
    );
};

export default Wishlist;