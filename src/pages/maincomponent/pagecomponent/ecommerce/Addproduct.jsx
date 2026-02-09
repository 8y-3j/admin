import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Form, Row } from 'react-bootstrap';
import SunEditor from 'suneditor-react';
import Select from 'react-select'
import { FilePond, registerPlugin } from 'react-filepond'
import FilePondPluginImageExifOrientation from 'filepond-plugin-image-exif-orientation'
import FilePondPluginImagePreview from 'filepond-plugin-image-preview'
import Flatpickr from "react-flatpickr";
import { Gender, ProductAvailibility, ProductCategory, ProductColors, ProductTag, Product_status, Productbrand, Productsize } from '../../../common/arreydata/Select2data';

registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview)


const Addproduct = () => {

    //File pond

    const [files, setFiles] = useState([])
    const [files1, setFiles1] = useState([])

    return (
        <Fragment>
            <Pageheader homepage='Add Product' activepage='Ecommerce' page='Add Product' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body className="add-products p-0">
                            <div className="p-4">
                                <Row className="gx-5">
                                    <Col xxl={6} xl={12} lg={12} md={6}>
                                        <Card className="custom-card shadow-none mb-0 border-0">
                                            <Card.Body className="p-0">
                                                <Row className="gy-3">
                                                    <Col xl={12}>
                                                        <Form.Label htmlFor="product-name-add">Product Name</Form.Label>
                                                        <Form.Control type="text" id="product-name-add" placeholder="Name" />
                                                        <Form.Label htmlFor="product-name-add" className="mt-1 fs-12 op-5 text-muted mb-0">*Product Name should not exceed 30 characters</Form.Label>
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-size-add">Size</Form.Label>
                                                        <Select options={Productsize} classNamePrefix="Select2" placeholder='Select'  />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-brand-add">Brand</Form.Label>
                                                        <Select options={Productbrand} classNamePrefix="Select2" placeholder='Select' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-category-add">Category</Form.Label>
                                                        <Select options={ProductCategory} classNamePrefix="Select2" placeholder='Category' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-gender-add">Gender</Form.Label>
                                                        <Select options={Gender} classNamePrefix="Select2" placeholder='Select' />

                                                    </Col>
                                                    <Col xl={6} className="color-selection">
                                                        <Form.Label htmlFor="product-color-add">Colors</Form.Label>
                                                        <Select isMulti isClearable={false} options={ProductColors} classNamePrefix="Select2" placeholder='' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-cost-add">Enter Cost</Form.Label>
                                                        <Form.Control type="text" id="product-cost-add" placeholder="Cost" />
                                                        <Form.Label htmlFor="product-cost-add" className="mt-1 fs-12 op-5 text-muted mb-0">*Mention final price of the product</Form.Label>
                                                    </Col>
                                                    <Col xl={12}>
                                                        <Form.Label htmlFor="product-description-add">Product Description</Form.Label>
                                                        <Form.Control as='textarea' id="product-description-add" rows={2} />
                                                        <Form.Label htmlFor="product-description-add" className="mt-1 fs-12 op-5 text-muted mb-0">*Description should not exceed 500 letters</Form.Label>
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-type">Product Type</Form.Label>
                                                        <Form.Control type="text" id="product-type" placeholder="Type" />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-discount">Item Weight</Form.Label>
                                                        <Form.Control type="text" id="product-discount1" placeholder="Weight in gms" />
                                                    </Col>
                                                    <Col xl={12} className="product-documents-container">
                                                        <p className="fw-medium mb-2 fs-14">Product Images :</p>
                                                        <FilePond files={files} className="product-Images" onupdatefiles={setFiles} allowMultiple={true} maxFiles={3} server="/mentioned your API" name="files"
                                                            labelIdle='Drag & Drop your files or <span className="filepond--label-action">Browse</span>' />
                                                    </Col>
                                                    <label className="op-5 mt-3">Minimum 0f 6 images are need to be uploaded,make sure the image size match the proper background size and all images should be uniformly maintained with width and height to the image container,image size should not exceed 2MB,once uploaded to change the image you need to wait minimum of 24hrs. </label>
                                                </Row>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col xxl={6} xl={12} lg={12} md={6}>
                                        <Card className="custom-card shadow-none mb-0 border-0">
                                            <Card.Body className="p-0">
                                                <Row className="gy-4">
                                                    <Col xl={12}>
                                                        <Form.Label>Product Features</Form.Label>
                                                        <SunEditor />
                                                    </Col>
                                                    <Col xl={12} className="product-documents-container">
                                                        <p className="fw-medium mb-2 fs-14">Warrenty Documents :</p>
                                                        <FilePond files={files1} className="product-documents" onupdatefiles={setFiles1} allowMultiple={true} maxFiles={3} server="/mentioned your API" name="files"
                                                            labelIdle='Drag & Drop your files or <span className="filepond--label-action">Browse</span>' />
                                                    </Col>
                                                    <Col xl={4}>
                                                        <Form.Label htmlFor="product-actual-price">Actual Price</Form.Label>
                                                        <Form.Control type="text" id="product-actual-price" placeholder="Actual Price" />
                                                    </Col>
                                                    <Col xl={4}>
                                                        <Form.Label htmlFor="product-dealer-price">Dealer Price</Form.Label>
                                                        <Form.Control type="text" id="product-dealer-price" placeholder="Dealer Price" />
                                                    </Col>
                                                    <Col xl={4}>
                                                        <Form.Label htmlFor="product-discount">Discount</Form.Label>
                                                        <Form.Control type="text" id="product-discount" placeholder="Discount in %" />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="publish-date">Publish Date</Form.Label>
                                                        <Flatpickr   className='form-control' placeholder='Choose Date' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="publish-time">Publish Time</Form.Label>
                                                        <Flatpickr data-enable-time data-no-calendar  className='form-control' placeholder='Choose time' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-status-add">Published Status</Form.Label>
                                                        <Select options={Product_status} classNamePrefix="Select2" placeholder='Select' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-tags">Product Tags</Form.Label>
                                                        <Select isMulti isClearable={false} options={ProductTag} classNamePrefix="Select2" placeholder='Choose one' defaultValue={[ProductTag[3], ProductTag[1]]}   />
                                                    </Col>
                                                    <Col xl={12}>
                                                        <Form.Label htmlFor="product-status-add1">Availability</Form.Label>
                                                        <Select options={ProductAvailibility} classNamePrefix="Select2" placeholder='Select' />
                                                    </Col>
                                                </Row>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            </div>
                            <div className="px-4 py-3 border-top border-block-start-dashed d-sm-flex justify-content-end">
                                <button className="btn btn-primary-light m-1">Add Product<i className="bi bi-plus-lg ms-2"></i></button>
                                <button className="btn btn-success-light m-1">Save Product<i className="bi bi-download ms-2"></i></button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Addproduct;