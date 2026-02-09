import { Fragment, useState } from 'react';
import { Button, ButtonGroup, Card, Col, Collapse, Container, Dropdown, Form, Nav, NavDropdown, Navbar, Pagination, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';
import { productlist } from '../../../common/arreydata/Commondata';
import { Customslider } from '../../../common/reusedcomponent/SliderFunctionality';

const Product = () => {

    //Check box functionality
    const [open, setOpen] = useState(false);
    const [open1, setOpen1] = useState(false);
    const [open2, setOpen2] = useState(false);

    //Search functionality

    const [searchTerm, setSearchTerm] = useState('');

    const filteredOrders = productlist.filter(
        (order) =>
            order.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <Fragment>
            <Row className='my-4'>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body className="p-0">
                            <Navbar expand="xxl" bg='white' className="bg-body-tertiary">
                                <Container fluid>
                                    <Navbar.Brand href="#men"><img src={ALLImages('logo5')} alt="" className="d-inline-block align-text-top" /></Navbar.Brand>
                                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                                    <Navbar.Collapse id="basic-navbar-nav" className="navbar-justified flex-wrap gap-2">
                                        <Nav className="me-auto mb-2 mb-lg-0 align-items-xxl-center" defaultActiveKey="first">
                                            <Nav.Link href="#men" eventKey="first">Men</Nav.Link>
                                            <Nav.Link href="#women">Women</Nav.Link>
                                            <NavDropdown title="Kids" id="basic-nav-dropdown">
                                                <NavDropdown.Item href="#action/1">Action</NavDropdown.Item>
                                                <NavDropdown.Item href="#action/2"> Another action </NavDropdown.Item>
                                                <NavDropdown.Divider />
                                                <NavDropdown.Item href="#action/3">Something else here</NavDropdown.Item>
                                            </NavDropdown>
                                            <Nav.Link className='mb-2 mb-xxl-0' href="#todaydeal">Today Deals</Nav.Link>
                                            <Nav.Link className='mb-2 mb-xxl-0' href="#electronic">Electronics</Nav.Link>
                                            <Nav.Link className='mb-2 mb-xxl-0' href="#kitchen">Home & Kitchen</Nav.Link>
                                            <Nav.Link className='mb-2 mb-xxl-0' href="#fashions">Fashion</Nav.Link>
                                            <Nav.Link className='mb-2 mb-xxl-0' href="#customerservices"><i className="ri-customer-service-line me-2 align-middle d-inline-block"></i>Customer Service</Nav.Link>
                                            <Nav.Item className="mb-xxl-0 mb-2 ms-xxl-1 ms-3">
                                                <Dropdown>
                                                    <Dropdown.Toggle size='sm' variant="primary-light" id="dropdown-basic">Sort By</Dropdown.Toggle>
                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action/2.1">Featured</Dropdown.Item>
                                                        <Dropdown.Item href="#/action/2.2">Price: High to Low</Dropdown.Item>
                                                        <Dropdown.Item href="#/action/2.3">Price: Low to High</Dropdown.Item>
                                                        <Dropdown.Item href="#/action/2.4">Newest</Dropdown.Item>
                                                        <Dropdown.Item href="#/action/2.5">Ratings</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </Nav.Item>
                                            <ButtonGroup size='sm' className="mb-xxl-0 mb-2 ms-xxl-3 ms-3" aria-label="button group">
                                                <Button size='sm'>IV</Button> <Button size='sm'>III</Button> <Button size='sm'>II</Button>
                                            </ButtonGroup>
                                        </Nav>
                                        <div className="d-flex" role="search">
                                            <Form.Control className="me-2" type="search" placeholder="Search" aria-label="Search" onChange={(e) => setSearchTerm(e.target.value)} />
                                            <Button variant='light' type="submit">Search</Button>
                                        </div>
                                    </Navbar.Collapse>
                                </Container>
                            </Navbar>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xxl={9} xl={8} lg={7} md={12}>
                    <Row>
                        {filteredOrders.length > 0 ? (
                            <Fragment>
                                {filteredOrders.map((product) => (
                                    <Col key={product.id} xxl={3} xl={6} lg={6} md={6} sm={12}>
                                        <Card className="custom-card product-card">
                                            <Card.Body>
                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/productdetails/`} className="product-image">
                                                    <img src={product.imageUrl} className="card-img mb-3" alt="..." />
                                                </Link>
                                                <div className="product-icons">
                                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/wishlist/`} className="wishlist"><i className="ri-heart-line"></i></Link>
                                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/cart/`} className="cart"><i className="ri-shopping-cart-line"></i></Link>
                                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/pagecomponent/ecommerce/productdetails/`} className="view"><i className="ri-eye-line"></i></Link>
                                                </div>
                                                <p className="product-name fw-medium mb-0 d-flex align-items-center justify-content-between">
                                                    {product.name}<span className="float-end text-warning fs-12">{product.rating}<i className="ri-star-s-fill align-middle ms-1 d-inline-block"></i></span>
                                                </p>
                                                <p className="product-description fs-11 text-muted mb-2">{product.description}</p>
                                                <p className="mb-1 fw-medium fs-16 d-flex align-items-center justify-content-between">
                                                    <span>${product.price}<span className="text-muted text-decoration-line-through ms-1 d-inline-block op-6">{`$${product.oldprice}`}</span></span>
                                                    <span className="badge bg-green float-end fs-10">{`${product.discount}% off`}</span>
                                                </p>
                                                <p className="fs-11 text-success fw-medium mb-0 d-flex align-items-center">
                                                    <i className="ti ti-discount-2 fs-16 me-1"></i>{`Offer Price $${product.price}`}
                                                </p>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                ))}
                            </Fragment>
                        ) : (
                            <p className='text-center'>No data found</p>
                        )}
                    </Row>
                </Col>
                <Col xxl={3} xl={4} lg={5} md={121}>
                    <Card className="custom-card products-navigation-card">
                        <Card.Body className="p-0">
                            <div className="p-4 border-bottom">
                                <p className="fw-medium mb-0 text-muted">BRANDS</p>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="Jimmy-Lolfiger" defaultChecked />
                                        <label className="form-check-label" htmlFor="Jimmy-Lolfiger">
                                            ShopSwift
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">512</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="dapzem1" defaultChecked />
                                        <label className="form-check-label" htmlFor="dapzem1">
                                            LuxeCart
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">2,186</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="denim-winjo1" defaultChecked />
                                        <label className="form-check-label" htmlFor="denim-winjo1">
                                            EcoTrend
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">734</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="Louie-Phillippe" />
                                        <label className="form-check-label" htmlFor="Louie-Phillippe">
                                            UrbanHaven
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">16</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="garage-clothing" />
                                        <label className="form-check-label" htmlFor="garage-clothing">
                                            SwiftStyle
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">1,432</span>
                                    </div>
                                    <Collapse in={open}>
                                        <div id="example-collapse-text">
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="blueberry" defaultChecked />
                                                <label className="form-check-label" htmlFor="blueberry">
                                                    GigaGoods
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">257</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="aus-polo-assn" defaultChecked />
                                                <label className="form-check-label" htmlFor="aus-polo-assn">
                                                    TrendyTreasures
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">1,845</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="denim-corp" defaultChecked />
                                                <label className="form-check-label" htmlFor="denim-corp">
                                                    AquaGrove
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">5,893</span>
                                            </div>
                                        </div>
                                    </Collapse>
                                    <Link className="ecommerce-more-link" to='#' aria-expanded={open} onClick={() => setOpen(!open)}>MORE</Link>
                                </div>
                            </div>
                            <div className="p-4 border-bottom">
                                <p className="fw-medium mb-0 text-muted">PRICE</p>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="low" />
                                        <label className="form-check-label" htmlFor="low">
                                            $0 - $599
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">22,873</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="low1" defaultChecked />
                                        <label className="form-check-label" htmlFor="low1">
                                            $599 - $1299
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">11,345</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="medium" />
                                        <label className="form-check-label" htmlFor="medium">
                                            $1,299 - $2,199
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">6,987</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="high" />
                                        <label className="form-check-label" htmlFor="high">
                                            $2,199 - $3,499
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">5,236</span>
                                    </div>
                                    <div className="form-check mb-4">
                                        <input className="form-check-input" type="checkbox" value="" id="high1" />
                                        <label className="form-check-label" htmlFor="high1">
                                            $3,499 & Above
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">3,735</span>
                                    </div>
                                    <p className="fw-medium mb-0 text-muted">PRICE RANGE</p>
                                    <Customslider/>
                                </div>
                            </div>
                            <div className="p-4 border-bottom">
                                <p className="fw-medium mb-0 text-muted">CATEGORIES</p>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="electronics" />
                                        <label className="form-check-label" htmlFor="electronics">
                                            Electronics
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">2,712</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="Accesories" />
                                        <label className="form-check-label" htmlFor="Accesories">
                                            Accesories
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">536</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="clothing" defaultChecked />
                                        <label className="form-check-label" htmlFor="clothing">
                                            Clothing
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">18,289</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="fashion" />
                                        <label className="form-check-label" htmlFor="fashion">
                                            Fashion
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">3,453</span>
                                    </div>
                                    <Collapse in={open1}>
                                        <div id="example-collapse-text">
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="furniture" />
                                                <label className="form-check-label" htmlFor="furniture">
                                                    Furniture
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">7,165</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="footwear" />
                                                <label className="form-check-label" htmlFor="footwear">
                                                    Footwear
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">5,964</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="mobiles" />
                                                <label className="form-check-label" htmlFor="mobiles">
                                                    Mobiles
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">2,123</span>
                                            </div>
                                        </div>
                                    </Collapse>
                                    <Link className="ecommerce-more-link" to='#' aria-expanded={open1} onClick={() => setOpen1(!open1)}>MORE</Link>
                                </div>
                            </div>
                            <div className="p-4 border-bottom">
                                <p className="fw-medium mb-0 text-muted">DISCOUNT</p>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="Jimmy-Lolfiger1" />
                                        <label className="form-check-label" htmlFor="Jimmy-Lolfiger1">
                                            0% - 20%
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">16,563</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="dapzem2" />
                                        <label className="form-check-label" htmlFor="dapzem2">
                                            20% - 40%
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">15,234</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="denim-winjo" />
                                        <label className="form-check-label" htmlFor="denim-winjo">
                                            40% - 60%
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">6,278</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="Louie-Phillippe1" defaultChecked />
                                        <label className="form-check-label" htmlFor="Louie-Phillippe1">
                                            60% - 80%
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">4,531</span>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox" value="" id="garage-clothing1" />
                                        <label className="form-check-label" htmlFor="garage-clothing1">
                                            80% - 90%
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">2,405</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <p className="fw-medium mb-0 text-muted">SIZES</p>
                                <div className="px-2 py-3 pb-0">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="extra-small" />
                                        <label className="form-check-label" htmlFor="extra-small">
                                            Extra Small (XS)
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">23,156</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="small" />
                                        <label className="form-check-label" htmlFor="small">
                                            Small (SM)
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">15,632</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="medium1" />
                                        <label className="form-check-label" htmlFor="medium1">
                                            Medium (MD)
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">15,032</span>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" value="" id="large" defaultChecked />
                                        <label className="form-check-label" htmlFor="large">
                                            Large (L)
                                        </label>
                                        <span className="badge bg-primary-transparent float-end">7,154</span>
                                    </div>
                                    <Collapse in={open2}>
                                        <div id="example-collapse-text">
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="extra-large" />
                                                <label className="form-check-label" htmlFor="extra-large">
                                                    Extra Large (XL)
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">5,946</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="double-extralarge" />
                                                <label className="form-check-label" htmlFor="double-extralarge">
                                                    XXL
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">3,267</span>
                                            </div>
                                            <div className="form-check mb-2">
                                                <input className="form-check-input" type="checkbox" value="" id="triple-extralarge" />
                                                <label className="form-check-label" htmlFor="triple-extralarge">
                                                    XXXL
                                                </label>
                                                <span className="badge bg-primary-transparent float-end">578</span>
                                            </div>
                                        </div>
                                    </Collapse>
                                    <Link to='#' className="ecommerce-more-link" aria-expanded={open2} onClick={() => setOpen2(!open2)}>MORE</Link>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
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

export default Product;