import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Pagination, Row } from 'react-bootstrap';
import { productData } from '../../../common/arreydata/Commondata';
import { Link } from 'react-router-dom';



const Productlist = () => {

    //Delete function

    const [productlistData, setProductData] = useState(productData);
    const [selectAll, setSelectAll] = useState(false);

    const handleDelete = (productId) => {
        const updatedProductData = productlistData.filter((product) => product.id !== productId);
        setProductData(updatedProductData);
    };

    const handleCheckboxChange = (productId) => {
        const updatedProductData = productlistData.map(product => {
            if (product.id === productId) {
                return {
                    ...product,
                    selected: !product.selected
                };
            }
            return product;
        });
        setProductData(updatedProductData);
    };

    const handleSelectAll = () => {
        const updatedProductData = productlistData.map(product => ({
            ...product,
            selected: !selectAll
        }));
        setProductData(updatedProductData);
        setSelectAll(!selectAll);
    };
    return (
        <Fragment>
            <Pageheader homepage='Products List' activepage='Ecommerce' page='Products List' />
            <Row>
                <Col xl={12}>
                    <div className="card custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Products List
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="table-responsive mb-4">
                                <table className="table text-nowrap table-bordered">
                                    <thead>
                                        <tr>
                                            <th scope="col">
                                                <input className="form-check-input check-all" type="checkbox" id="all-products" value="" aria-label="..." checked={selectAll} onChange={handleSelectAll} />
                                            </th>
                                            <th scope="col">Product</th>
                                            <th scope="col">Category</th>
                                            <th scope="col">Price</th>
                                            <th scope="col">Stock</th>
                                            <th scope="col">Gender</th>
                                            <th scope="col">Seller</th>
                                            <th scope="col">Published</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {productlistData.map((product) => (
                                            <tr className="product-list" key={product.id}>
                                                <td className="product-checkbox">
                                                    <input className="form-check-input" type="checkbox" value="" aria-label="..." checked={product.selected || false} onChange={() => handleCheckboxChange(product.id)}/>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <div className="me-2">
                                                            <span className="avatar avatar-md avatar-rounded">
                                                                <img src={product.imageSrc} alt="" />
                                                            </span>
                                                        </div>
                                                        <div className="fw-medium">{product.name}</div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className="badge bg-light text-default">{product.category}</span>
                                                </td>
                                                <td>{product.price}</td>
                                                <td>{product.quantity}</td>
                                                <td>{product.gender}</td>
                                                <td>{product.brand}</td>
                                                <td>{product.date}</td>
                                                <td>
                                                    <div className="hstack gap-2 fs-15">
                                                        <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/editproduct/`} className="btn btn-icon btn-sm btn-info-light">
                                                            <i className="ri-edit-line"></i>
                                                        </Link>
                                                        <Link to="#" className="btn btn-icon btn-sm btn-danger-light product-btn" onClick={() => handleDelete(product.id)}>
                                                            <i className="ri-delete-bin-line"></i>
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="d-flex align-items-center justify-content-between flex-wrap">
                                <nav aria-label="...">
                                    <Pagination className="mb-0">
                                        <Pagination.Item disabled>Previous</Pagination.Item>
                                        <Pagination.Item>{1}</Pagination.Item>
                                        <Pagination.Item active>{2}</Pagination.Item>
                                        <Pagination.Item>{3}</Pagination.Item>
                                        <Pagination.Item>Next</Pagination.Item>
                                    </Pagination>
                                </nav>
                                <button className="btn btn-danger btn-wave m-1">Delete All</button>
                            </div>
                        </Card.Body>
                    </div>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Productlist;