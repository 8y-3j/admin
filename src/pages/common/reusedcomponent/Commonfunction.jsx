import { Fragment, useState } from 'react';
import { Button, Col, Form, Modal, Row, InputGroup } from 'react-bootstrap';

import { FilePond, registerPlugin } from 'react-filepond';
import FilePondPluginImageExifOrientation from 'filepond-plugin-image-exif-orientation';
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
import DatePicker from 'react-datepicker';
import Select from 'react-select'
import { AddTag, Assignee } from '../arreydata/Select2data';

registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview)

export const ModalAddTask = ({ show, handleClose }) => {

    //React file pond
    const [files, setFiles] = useState([])

    //React date picker functionality
    const [startDate1, setStartDate1] = useState(new Date());

    return (
        <Fragment>
            <Modal show={show} onHide={handleClose} animation={true} centered>
                <Modal.Header closeButton>
                    <Modal.Title as='h6' className='modal-title'>Add Task</Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4">
                    <Row className="gy-2">
                        <Col xl={6}>
                            <Form.Label htmlFor="task-name">Task Name</Form.Label>
                            <Form.Control type="text" id="task-name" placeholder="Task Name" />
                        </Col>
                        <Col xl={6}>
                            <Form.Label htmlFor="task-id">Task ID</Form.Label>
                            <Form.Control type="text" id="task-id" placeholder="Task ID" />
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="text-area">Task Description</Form.Label>
                            <Form.Control as='textarea' id="text-area" rows={2} placeholder="Write Description"></Form.Control>
                        </Col>
                        <Col xl={12}>
                            <Form.Label htmlFor="text-area">Task Images</Form.Label>
                            <FilePond files={files} onupdatefiles={setFiles} allowMultiple={true} maxFiles={3} server="/mentioned your API" name="files"
                                labelIdle='Drag & Drop your files or <span className="filepond--label-action">Browse</span>' />
                        </Col>
                        <Col xl={12}>
                            <Form.Label>Assigned To</Form.Label>
                            <Select options={Assignee} classNamePrefix="Select2" isMulti isClearable={false}/>
                        </Col>
                        <Col xl={6}>
                            <Form.Label>Target Date</Form.Label>
                            <Form.Group>
                                <InputGroup className='flex-nowrap'>
                                    <InputGroup.Text className='text-muted' id="basic-addon1"><i className="ri-calendar-line"></i></InputGroup.Text>
                                    <DatePicker className='form-control rounded-start-0' selected={startDate1} onChange={(date) => setStartDate1(date)} />
                                </InputGroup>
                            </Form.Group>
                        </Col>
                        <Col xl={6}>
                            <Form.Label>Tags</Form.Label>
                            <Select options={AddTag} classNamePrefix="Select2" isMulti isClearable={false}/>
                        </Col>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={handleClose}> Cancel </Button>
                    <Button variant="primary"> Add Task </Button>
                </Modal.Footer>
            </Modal>
        </Fragment>
    );
};

