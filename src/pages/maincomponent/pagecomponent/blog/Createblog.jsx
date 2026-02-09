import { Fragment, useState, ChangeEvent } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Button, Card, Col, Form, ListGroup, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';

import TagsInput from 'react-tagsinput'
import Flatpickr from "react-flatpickr";
import Select from 'react-select'
import SunEditor from 'suneditor-react';
import { FilePond, registerPlugin } from 'react-filepond'
import FilePondPluginImageExifOrientation from 'filepond-plugin-image-exif-orientation'
import FilePondPluginImagePreview from 'filepond-plugin-image-preview'

registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview)

import { Blog_Catagory, Published_status } from '../../../common/arreydata/Select2data';
import { Link } from 'react-router-dom';


const Createblog = () => {

    //radio check functionality

    const [selectedOption, setSelectedOption] = useState('Free');

    const handleRadioChange = (event) => {
        setSelectedOption(event.target.value);
    };

    //react tag input
    const [tags, setTags] = useState(['Landscape', 'TopBlog']);

    const handleChange = (newTags) => {
        setTags(newTags);
    };

    //Flat picker functionality
    const [date, setDate] = useState(new Date());

    const handleDateChange = (selectedDates) => {
        setDate(selectedDates[0]);
    };

    const [date1, setDate1] = useState(new Date());

    const handleDateChange1 = (selectedDates) => {
        setDate1(selectedDates[0]);
    };


    //React file pond
    const [files, setFiles] = useState([])


    return (
        <Fragment>
            <Pageheader homepage='Create Blog' activepage='Blog' page='Create Blog' />
            <Row>
                <Col xxl={9} xl={12} lg={12} md={12} sm={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">New Blog</div>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-3">
                                <Col xl={12}>
                                    <Form.Label htmlFor="blog-title">Blog Title</Form.Label>
                                    <Form.Control type="text" id="blog-title" placeholder="Blog Title" />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label htmlFor="blog-category">Blog Category</Form.Label>
                                    <Select options={Blog_Catagory} classNamePrefix="Select2" placeholder='Selection 1' />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="blog-author">Blog Author</Form.Label>
                                    <Form.Control type="text" id="blog-author" placeholder="Enter Name" />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="blog-author-email">Email</Form.Label>
                                    <Form.Control type="text" id="blog-author-email" placeholder="Enter Email" />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="publish-date">Publish Date</Form.Label>
                                    <Flatpickr data-enable-time value={date} onChange={handleDateChange} className='form-control' placeholder='Choose time' />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="publish-time">Publish Time</Form.Label>
                                    <Flatpickr data-enable-time data-no-calendar value={date1} onChange={handleDateChange1} className='form-control' placeholder='Choose time' />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="product-status-add">Published Status</Form.Label>

                                    <Select options={Published_status} classNamePrefix="Select2" placeholder='Selection 1' />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="blog-tags">Blog Tags</Form.Label>
                                    <TagsInput className='form-control form-control-sm' value={tags} onChange={handleChange} />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label>Blog Content</Form.Label>
                                    <SunEditor />
                                </Col>
                                <Col xl={12} className="blog-images-container">
                                    <Form.Label htmlFor="blog-author-email" >Blog Images</Form.Label>
                                    <FilePond files={files} onupdatefiles={setFiles} allowMultiple={true} maxFiles={3} server="/mentioned your API" name="files"
                                        labelIdle='Drag & Drop your files or <span className="filepond--label-action">Browse</span>' />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label className="form-label">Blog Type</Form.Label>
                                    <div className="d-flex align-items-center">
                                        <Form.Check type='radio' label='Free' className='me-3' value='Free' checked={selectedOption === 'Free'} onChange={handleRadioChange} name='paymentOption' />
                                        <Form.Check type='radio' label='Paid' value='Paid' checked={selectedOption === 'Paid'} onChange={handleRadioChange} name='paymentOption' />
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="btn-list text-end">
                                <Button size='sm' variant="light">Save As Draft</Button>
                                <Button size='sm' variant="primary">Post Blog</Button>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xxl={3} xl={12} lg={12} md={12} sm={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Recent Blogs
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <ListGroup as='ul'>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex gap-2 flex-wrap align-items-center">
                                        <span className="avatar avatar-xl me-1">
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
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex gap-2 flex-wrap align-items-center">
                                        <span className="avatar avatar-xl me-1">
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
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex gap-2 flex-wrap align-items-center">
                                        <span className="avatar avatar-xl me-1">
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
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex gap-2 flex-wrap align-items-center">
                                        <span className="avatar avatar-xl me-1">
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
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex gap-2 flex-wrap align-items-center">
                                        <span className="avatar avatar-xl me-1">
                                            <img src={ALLImages('media74')} className="img-fluid" alt="..." />
                                        </span>
                                        <div className="flex-fill">
                                            <Link to="#" className="fs-14 fw-medium mb-0">Health</Link>
                                            <p className="mb-1 popular-blog-content text-truncate">
                                                It was popularised in the 1960s with the release of Letraset sheets containing
                                            </p>
                                            <span className="text-muted fs-11">16,Dec 2023 - 04:56</span>
                                        </div>
                                        <div>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex gap-2 flex-wrap align-items-center">
                                        <span className="avatar avatar-xl me-1">
                                            <img src={ALLImages('media49')} className="img-fluid" alt="..." />
                                        </span>
                                        <div className="flex-fill">
                                            <Link to="#" className="fs-14 fw-medium mb-0">Food</Link>
                                            <p className="mb-1 popular-blog-content text-truncate">
                                                It was popularised in the 1960s with the release of Letraset sheets containing
                                            </p>
                                            <span className="text-muted fs-11">31,Dec 2023 - 18:06</span>
                                        </div>
                                        <div>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li'>
                                    <div className="d-flex gap-2 flex-wrap align-items-center">
                                        <span className="avatar avatar-xl me-1">
                                            <img src={ALLImages('media76')} className="img-fluid" alt="..." />
                                        </span>
                                        <div className="flex-fill">
                                            <Link to="#" className="fs-14 fw-medium mb-0">Travel</Link>
                                            <p className="mb-1 popular-blog-content text-truncate">
                                                It was popularised in the 1960s with the release of Letraset sheets containing
                                            </p>
                                            <span className="text-muted fs-11">15,Dec 2023 - 14:31</span>
                                        </div>
                                        <div>
                                            <button aria-label="button" type="button" className="btn btn-icon btn-light btn-sm rtl-rotate"><i className="ri-arrow-right-s-line"></i></button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                                <ListGroup.Item as='li' className='text-center'>
                                    <button type="button" className="btn btn-primary-light">Load more</button>

                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

        </Fragment>
    );
};

export default Createblog;