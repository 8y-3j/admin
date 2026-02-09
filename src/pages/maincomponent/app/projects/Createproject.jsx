import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Form, InputGroup, Row } from 'react-bootstrap';

import Flatpickr from "react-flatpickr";
import SunEditor from 'suneditor-react';
import Select from 'react-select'
import { AssignedPerson, Priority, StatusProject } from '../../../common/arreydata/Select2data';
import TagsInput from 'react-tagsinput';

import { FilePond, registerPlugin } from 'react-filepond';
import FilePondPluginImageExifOrientation from 'filepond-plugin-image-exif-orientation';
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';

registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview)


const Createproject = () => {

    //React sun function

    const initialContent = `<p>lorem Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33.</p>
                                        <p><br /></p>
                                        <ol>
                                            <li className="ql-size-normal">Ensure data security and compliance with relevant regulations.</li>
                                            <li className="">Train staff on the enhanced system within two weeks of deployment.</li>
                                            <li className="">Implement a scalable solution to accommodate future growth.</li>
                                            <li className="">Decrease the time required for inventory audits by 50%.</li>
                                            <li className="">Achieve a 10% reduction in excess inventory costs.</li>
                                        </ol>`;

    //Flat picker functionality
    const [date, setDate] = useState(new Date());

    const handleDateChange = (selectedDates) => {
        setDate(selectedDates[0]);
    };

    const [date1, setDate1] = useState(new Date());

    const handleDateChange1 = (selectedDates) => {
        setDate1(selectedDates[0]);
    };

    //react tag input
    const [tags, setTags] = useState(['Marketing', 'Sales', 'Development', 'Design', 'Research']);

    const handleChange = (newTags) => {
        setTags(newTags);
    };

    //React file pond
    const [files, setFiles] = useState([])

    return (
        <Fragment>
            <Pageheader homepage='Create Project' activepage='Projects' page='Create Project' />

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Create Project
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-3">
                                <Col xl={4}>
                                    <Form.Label htmlFor="input-label">Project Name :</Form.Label>
                                    <Form.Control type="text" id="input-label" placeholder="Enter Project Name" />
                                </Col>
                                <Col xl={4}>
                                    <Form.Label htmlFor="input-label11">Project Manager :</Form.Label>
                                    <Form.Control type="text" id="input-label11" placeholder="Project Manager Name" />
                                </Col>
                                <Col xl={4}>
                                    <Form.Label htmlFor="input-label1">Client / Stakeholder :</Form.Label>
                                    <Form.Control type="text" id="input-label1" placeholder="Enter Client Name" />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label>Project Description :</Form.Label>

                                    <SunEditor defaultValue={initialContent} height='270px'/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Start Date :</Form.Label>
                                    <Form.Group>
                                        <InputGroup>
                                            <div className="input-group-text text-muted"> <i className="ri-calendar-line"></i> </div>
                                            <Flatpickr data-enable-time value={date} onChange={handleDateChange} className='form-control' placeholder='Choose time' />
                                        </InputGroup>
                                    </Form.Group>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>End Date :</Form.Label>
                                    <Form.Group>
                                        <InputGroup>
                                            <div className="input-group-text text-muted"> <i className="ri-calendar-line"></i> </div>
                                            <Flatpickr data-enable-time value={date1} onChange={handleDateChange1} className='form-control' placeholder='Choose time' />
                                        </InputGroup>
                                    </Form.Group>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Status :</Form.Label>
                                    <Select options={StatusProject} classNamePrefix="Select2" defaultValue={StatusProject[2]} />

                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Priority :</Form.Label>
                                    <Select options={Priority} classNamePrefix="Select2" defaultValue={Priority[0]} />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Assigned To</Form.Label>
                                    <Select options={AssignedPerson} classNamePrefix="Select2" defaultValue={[AssignedPerson[0], AssignedPerson[4], AssignedPerson[10]]} isMulti isClearable={false} menuPlacement='top'/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Tags</Form.Label>
                                    <TagsInput className='form-control form-control-sm' value={tags} onChange={handleChange} />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label>Attachments</Form.Label>
                                    <FilePond files={files} onupdatefiles={setFiles} allowMultiple={true} maxFiles={3} server="/mentioned your API" name="files"
                                        labelIdle='Drag & Drop your files or <span className="filepond--label-action">Browse</span>' />
                                </Col>
                            </Row>
                        </Card.Body>
                        <div className="card-footer">
                            <button className="btn btn-primary-light btn-wave ms-auto float-end">Create Project</button>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Createproject;