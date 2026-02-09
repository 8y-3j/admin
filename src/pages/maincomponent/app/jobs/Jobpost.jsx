import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Form, Row } from 'react-bootstrap';
import Select from 'react-select'
import { AssignEmployer, Country, GenderPreferance, JobCategory, JobType, JobTypePriority, LanguageKnown, Qualification, Salary, Skill, Vaccencies, WorkExp } from '../../../common/arreydata/Select2data';
import Flatpickr from "react-flatpickr";
import { Link } from 'react-router-dom';

const Jobpost = () => {

        //Flat picker functionality
        const [date, setDate] = useState(new Date());

        const handleDateChange = (selectedDates) => {
            setDate(selectedDates[0]);
        };
    return (
        <Fragment>
            <Pageheader homepage='Post Job' activepage='Jobs' page='Post Job' />
            <Row>
                <Col xxl={9} xl={8}>
                    <Card className="custom-card">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                Post New Job
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-4 mb-4">
                                <Col xl={6}>
                                    <Form.Label htmlFor="job-title">Job Title</Form.Label>
                                    <Form.Control type="text" id="job-title" placeholder="Job Title" defaultValue="Web Developer" />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Job Category</Form.Label>
                                    <Select options={JobCategory} classNamePrefix="Select2" defaultValue={JobCategory[0]}/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Working Experience</Form.Label>
                                    <Select options={WorkExp} classNamePrefix="Select2" defaultValue={WorkExp[0]}/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Job Type</Form.Label>
                                    <Select options={JobType} classNamePrefix="Select2" defaultValue={JobType[0]}/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Priority</Form.Label>
                                    <Select options={JobTypePriority} classNamePrefix="Select2" defaultValue={JobTypePriority[1]}/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Vacancies</Form.Label>
                                    <Select options={Vaccencies} classNamePrefix="Select2" defaultValue={Vaccencies[0]}/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Salary</Form.Label>
                                    <Select options={Salary} classNamePrefix="Select2" defaultValue={Salary[0]}/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="skills">Skills :</Form.Label>
                                    <Select isMulti isClearable={false} options={Skill} classNamePrefix="Select2" defaultValue={[Skill[0], Skill[1], Skill[2]]} />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="job-deadline">Job Deadline</Form.Label>
                                    <Flatpickr data-enable-time value={date} onChange={handleDateChange} className='form-control' placeholder='Choose time' />
                                </Col>
                                <Col xl={6}>
                                    <Form.Label>Gender Requirement</Form.Label>
                                    <Select options={GenderPreferance} classNamePrefix="Select2" defaultValue={GenderPreferance[2]}/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="language">Languages :</Form.Label>
                                    <Select isMulti isClearable={false} options={LanguageKnown} classNamePrefix="Select2" defaultValue={[LanguageKnown[1], LanguageKnown[0]]}/>
                                </Col>
                                <Col xl={6}>
                                    <Form.Label htmlFor="qualification">Qualification :</Form.Label>
                                    <Select isMulti isClearable={false} options={Qualification} classNamePrefix="Select2" defaultValue={[Qualification[0], Qualification[1], Qualification[2]]} />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label htmlFor="job-description">Job Description :</Form.Label>
                                    <Form.Control as='textarea' id="job-description" rows={4} defaultValue='Lorem ipsum dolor sit amet consectetur adipisicing elit. At sit impedit, officiis non minima saepe voluptates a magnam enim sequi porro veniam ea suscipit dolorum vel mollitia voluptate iste nemo!'/>
                                </Col>
                            </Row>
                        </Card.Body>
                        <div className="card-footer text-end">
                            <Link to="#" className="btn btn-primary btn-wave waves-effect waves-light"><i className="bi bi-plus-circle"></i> Post Job</Link>
                        </div>
                    </Card>
                </Col>
                <Col xxl={3} xl={4}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">Assign To Employer</div>
                        </Card.Header>
                        <Card.Body>
                            <Col xl={12}>
                                <Form.Label>Employer Name</Form.Label>
                                <Select options={AssignEmployer} classNamePrefix="Select2" defaultValue={AssignEmployer[0]} />
                            </Col>
                        </Card.Body>
                    </Card>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">Company Details</div>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-3">
                                <Col xl={12}>
                                    <Form.Label htmlFor="Company-Name">Company Name</Form.Label>
                                    <Form.Control type="text" id="Company-Name" placeholder="Company Name" defaultValue="Obligation Pvt.Ltd" />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label htmlFor="Company-Website">Company Website</Form.Label>
                                    <Form.Control type="text" id="Company-Website" placeholder="Company Website" defaultValue="http//www.obligationpvtltd.com" />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label>Country</Form.Label>
                                <Select options={Country} classNamePrefix="Select2" defaultValue={Country[0]} />
                                </Col>
                                <Col xl={12}>
                                    <Form.Label htmlFor="Company-Address">Address</Form.Label>
                                    <Form.Control type="text" id="Company-Address" placeholder="Company Address" defaultValue="USA" />
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Jobpost;