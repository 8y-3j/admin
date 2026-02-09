import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import Select from 'react-select';
import { Editcatagory, Gender, ProductAvailibility, ProductColors, ProductTag, Product_status, Productbrand, Productsize } from '../../../common/arreydata/Select2data';
import SunEditor from 'suneditor-react';
import { FilePond, registerPlugin } from 'react-filepond'
import FilePondPluginImageExifOrientation from 'filepond-plugin-image-exif-orientation'
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
import Flatpickr from "react-flatpickr";

registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview)



const Editproduct = () => {


    //React sun Editor

    const initialdata = `<ul>
      <li>Care Instructions: Machine Wash</li>
      <li>Neckline: The pullover is framed with a Crew Neck</li>
      <li>Fit Type: Regular Fit</li>
      <li>Long Sleeves: The pullover is designed with Long Sleeves.</li>
      <li>Soft Hand feel: The fabric is extremely soft and comfortable, keeping you at ease for hours.</li>
      <li>Solid: The pullover is available in a solid pattern.</li>
    </ul>
  `;

    //File pond

    const [files, setFiles] = useState([])
    const [files1, setFiles1] = useState([])





    return (
        <Fragment>
            <Pageheader homepage='Edit Product' activepage='Ecommerce' page='Edit Product' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body className="add-products p-0">
                            <div className="p-4">
                                <Row className="gx-5 gy-4">
                                    <Col xxl={6} xl={12} lg={12} md={6}>
                                        <Card className="custom-card shadow-none mb-0 border-0">
                                            <Card.Body className="p-0">
                                                <Row className="gy-3">
                                                    <Col xl={12}>
                                                        <Form.Label htmlFor="product-name-add">Product Name</Form.Label>
                                                        <Form.Control type="text" id="product-name-add" placeholder="Name" defaultValue="Light Blue Sweat Shirt" />
                                                        <Form.Label htmlFor="product-name-add" className="mt-1 fs-12 op-5 text-muted mb-0">*Product Name should not exceed 30 characters</Form.Label>
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-category-add">Category</Form.Label>
                                                        <Select options={Editcatagory} classNamePrefix="Select2" defaultValue={Editcatagory[4]} />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-gender-add">Gender</Form.Label>
                                                        <Select options={Gender} classNamePrefix="Select2" defaultValue={Gender[0]} />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-size-add">Size</Form.Label>
                                                        <Select options={Productsize} classNamePrefix="Select2" defaultValue={Productsize[2]} />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-brand-add">Brand</Form.Label>
                                                        <Select options={Productbrand} classNamePrefix="Select2" defaultValue={Productbrand[4]} />
                                                    </Col>
                                                    <Col xl={6} className="color-selection">
                                                        <Form.Label htmlFor="product-color-add">Colors</Form.Label>
                                                        <Select isMulti isClearable={false} options={ProductColors} classNamePrefix="Select2" defaultValue={ProductColors[6]} />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-cost-add">Enter Cost</Form.Label>
                                                        <Form.Control type="text" id="product-cost-add" placeholder="Cost" defaultValue="$1299.99" />
                                                        <Form.Label htmlFor="product-cost-add" className="mt-1 fs-12 op-5 text-muted mb-0">*Mention final price of the product</Form.Label>
                                                    </Col>
                                                    <Col xl={12}>
                                                        <Form.Label htmlFor="product-description-add">Product Description</Form.Label>
                                                        <Form.Control as='textarea' id="product-description-add" rows={2} defaultValue='Ultra Soft: The fabric is extremely soft and comfortable, keeping you at ease for hours'/>
                                                        <Form.Label htmlFor="product-description-add" className="mt-1 fs-12 op-5 text-muted mb-0">*Description should not exceed 500 letters</Form.Label>
                                                    </Col>
                                                    <Col xl={12}>
                                                        <Form.Label>Product Features</Form.Label>
                                                        <SunEditor defaultValue={initialdata} height='180px'/>
                                                    </Col>
                                                </Row>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col xxl={6} xl={12} lg={12} md={6}>
                                        <Card className="custom-card shadow-none mb-0 border-0">
                                            <Card.Body className="p-0">
                                                <Row className="gy-4">
                                                    <Col xl={4}>
                                                        <Form.Label htmlFor="product-actual-price">Actual Price</Form.Label>
                                                        <Form.Control type="text" id="product-actual-price" placeholder="Actual Price" defaultValue="$1,499.90" />
                                                    </Col>
                                                    <Col xl={4}>
                                                        <Form.Label htmlFor="product-dealer-price">Dealer Price</Form.Label>
                                                        <Form.Control type="text" id="product-dealer-price" placeholder="Dealer Price" defaultValue="$1,299.99" />
                                                    </Col>
                                                    <Col xl={4}>
                                                        <Form.Label htmlFor="product-discount">Discount</Form.Label>
                                                        <Form.Control type="text" id="product-discount" placeholder="Discount in %" defaultValue="0.75%" />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-type">Product Type</Form.Label>
                                                        <Form.Control type="text" id="product-type" placeholder="Type" defaultValue="Watch" />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-weight">Item Weight</Form.Label>
                                                        <Form.Control type="text" id="product-weight" placeholder="Weight in gms" defaultValue="180gms" />
                                                    </Col>
                                                    <Col xl={12} className="product-documents-container">
                                                        <p className="fw-medium mb-2 fs-14">Product Images :</p>
                                                        <FilePond files={files} className="product-Images" onupdatefiles={setFiles} allowMultiple={true} maxFiles={3} server="/mentioned your API" name="files"
                                                            labelIdle='Drag & Drop your files or <span className="filepond--label-action">Browse</span>' />
                                                    </Col>
                                                    <Form.Label className="op-5 mt-3">Minimum 0f 6 images are need to be uploaded,make sure the image size match the proper background size and all images should be uniformly maintained with width and height to the image container,image size should not exceed 2MB,once uploaded to change the image you need to wait minimum of 24hrs. </Form.Label>
                                                    <Col xl={12} className="product-documents-container">
                                                        <p className="fw-medium mb-2 fs-14">Warrenty Documents :</p>
                                                        <FilePond files={files1} className="product-documents" onupdatefiles={setFiles1} allowMultiple={true} maxFiles={3} server="/mentioned your API" name="files"
                                                            labelIdle='Drag & Drop your files or <span className="filepond--label-action">Browse</span>' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="publish-date">Publish Date</Form.Label>
                                                        <Flatpickr data-enable-time className='form-control' placeholder='Choose date' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="publish-time">Publish Time</Form.Label>
                                                        <Flatpickr data-enable-time data-no-calendar className='form-control' placeholder='Choose time' />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-status-add">Published Status</Form.Label>
                                                        <Select options={Product_status} classNamePrefix="Select2" placeholder='Choose one' defaultValue={Product_status[1]} />
                                                    </Col>
                                                    <Col xl={6}>
                                                        <Form.Label htmlFor="product-tags">Product Tags</Form.Label>
                                                        <Select isMulti isClearable={false} options={ProductTag} classNamePrefix="Select2" placeholder='Choose one' defaultValue={[ProductTag[3], ProductTag[1]]}/>
                                                    </Col>
                                                    <Col xl={12}>
                                                        <Form.Label htmlFor="product-availability">Availability</Form.Label>
                                                        <Select options={ProductAvailibility} classNamePrefix="Select2" placeholder='Choose one' defaultValue={ProductAvailibility[0]} />
                                                    </Col>
                                                </Row>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            </div>
                            <div className="px-4 py-3 border-top border-block-start-dashed d-sm-flex justify-content-end">
                                <Button variant='primary-light' className="m-1">Add Product<i className="bi bi-plus-lg ms-2"></i></Button>
                                <Button variant='success-light' className="m-1">Save Product<i className="bi bi-download ms-2"></i></Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Editproduct;