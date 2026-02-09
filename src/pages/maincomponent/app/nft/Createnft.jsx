import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Form, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import Select from 'react-select'
import { FilePond, registerPlugin } from 'react-filepond'
import FilePondPluginImageExifOrientation from 'filepond-plugin-image-exif-orientation'
import FilePondPluginImagePreview from 'filepond-plugin-image-preview'
import { Royality } from '../../../common/arreydata/Select2data';
import { Link } from 'react-router-dom';

registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview)

const Createnft = () => {

     //React file pond
     const [files, setFiles] = useState([])
    return (
        <Fragment>
            <Pageheader homepage='Creat NFT' activepage='NFT' page='Creat NFT' />
            <Row>
                <Col xxl={9} xl={8}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">Create NFT</div>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-3 justify-content-between">
                                <Col xxl={3} xl={12}>
                                    <div className="create-nft-item">
                                        <Form.Label>Upload NFT</Form.Label>
                                        <FilePond className="circular-filepond" files={files} onupdatefiles={setFiles} allowMultiple={true} maxFiles={3} server="/mentioned your API" name="files"
                                        labelIdle='Drag & Drop your files or <span className="filepond--label-action">Browse</span>' />
                                    </div>
                                </Col>
                                <Col xxl={8} xl={12}>
                                    <Row className="gy-3">
                                        <Col xl={12}>
                                            <Form.Label htmlFor="input-placeholder">NFT Title</Form.Label>
                                            <Form.Control type="text" id="input-placeholder" placeholder="eg:Neo-Nebulae" />
                                        </Col>
                                        <Col xl={12}>
                                            <Form.Label htmlFor="nft-description">NFT Description</Form.Label>
                                            <Form.Control as='textarea' id="nft-description" rows={3} placeholder="Enter Description"/>
                                        </Col>
                                        <Col xl={12}>
                                            <Form.Label htmlFor="nft-link">External Link</Form.Label>
                                            <Form.Control type="text" id="nft-link" placeholder="External Link Here" />
                                        </Col>
                                    </Row>
                                </Col>
                                <Col xl={12}>
                                    <Row className="gy-3">
                                        <Col xl={6}>
                                            <Form.Label htmlFor="nft-creator-name">Creator Name</Form.Label>
                                            <Form.Control type="text" id="nft-creator-name" placeholder="Enter Name" />
                                        </Col>
                                        <Col xl={6}>
                                            <Form.Label htmlFor="nft-price">NFT Price</Form.Label>
                                            <Form.Control type="text" id="nft-price" placeholder="Enter Price" />
                                        </Col>
                                        <Col xl={4}>
                                            <Form.Label htmlFor="nft-size">NFT Size</Form.Label>
                                            <Form.Control type="text"  id="nft-size" placeholder="Enter Size" />
                                        </Col>
                                        <Col xl={4}>
                                            <Form.Label htmlFor="nft-royality">Royality</Form.Label>
                                            <Select options={Royality} classNamePrefix="Select2" placeholder='Choose Royalities' />
                                        </Col>
                                        <Col xl={4}>
                                            <Form.Label htmlFor="nft-property">Property</Form.Label>
                                            <Form.Control type="text" id="nft-property" placeholder="Enter Property" />
                                        </Col>
                                        <Col xl={12}>
                                            <Form.Label className="d-block">Method</Form.Label>
                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                <input type="radio" className="btn-check" name="strap-material" id="strap1" defaultChecked />
                                                <label className="btn btn-sm btn-outline-primary text-default z-0" htmlFor="strap1"><i className="ti ti-tag me-1 align-middle fs-15 d-inline-block"></i>Fixed Price</label>
                                                <input type="radio" className="btn-check" name="strap-material" id="strap2" />
                                                <label className="btn btn-sm btn-outline-primary text-default z-0" htmlFor="strap2"><i className="ti ti-users fs-15 me-1 align-middle d-inline-block"></i>Open For Bids</label>
                                                <input type="radio" className="btn-check" name="strap-material" id="strap3" />
                                                <label className="btn btn-sm btn-outline-primary text-default z-0" htmlFor="strap3"><i className="ti ti-hourglass-low fs-15 me-1 align-middle d-inline-block"></i>Timed Auction</label>
                                            </div>
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                        </Card.Body>
                        <div className="card-footer text-end">
                            <Link to="#" className="btn btn-primary btn-wave waves-effect waves-light">Create NFT</Link>
                        </div>
                    </Card>
                </Col>
                <Col xxl={3} xl={4}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                NFT Preview Here
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <Card className="custom-card shadow-none border-0 overflow-hidden mb-0">
                                <img src={ALLImages('nft29')} className="card-img-top nft-image" alt="..." />
                                <div className="d-flex align-items-center justify-content-between nft-like-section w-100 px-3">
                                    <div className="flex-fill">
                                        <button className="btn btn-sm btn-icon btn-success rounded-pill btn-wave">
                                            <i className="ri-heart-fill"></i>
                                        </button>
                                    </div>
                                    <div>
                                        <span className="badge nft-like-badge text-fixed-white"><i className="ri-heart-fill me-1 text-danger align-middle d-inline-block"></i>2.45k</span>
                                    </div>
                                </div>
                                <Card.Body className="nft-body">
                                    <div className="d-flex align-items-center mb-3 text-fixed-white flex-wrap gap-3">
                                        <div className="lh-1">
                                            <span className="avatar avatar-rounded avatar-md">
                                                <img src={ALLImages('face7')} alt="" />
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <p className="mb-0 fw-medium">Caros NFT</p>
                                            <p className="fs-12 op-8 mb-0">@caros002</p>
                                        </div>
                                        <div className="mb-0 text-fixed-white nft-auction-time">
                                            04hrs : 24m : 38s
                                        </div>
                                    </div>
                                    <p className="fs-15 fw-medium mb-2 text-fixed-white">Space Fluid - NFT</p>
                                    <div className="d-flex flex-wrap text-fixed-white align-items-center justify-content-between">
                                        <div className="fw-medium">
                                            Highest Bid -
                                        </div>
                                        <div className="d-flex flex-wrap align-items-center lh-1">
                                            <span className="avatar avatar-xs me-1">
                                                <img src={ALLImages('svg1')} alt="" />
                                            </span>0.13ETH
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Createnft;