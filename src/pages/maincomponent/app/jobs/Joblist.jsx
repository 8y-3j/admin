import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, Form, Pagination, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { jobsData } from '../../../common/arreydata/Commondata';

const Joblist = () => {
    const [joblist, setJoblist] = useState(jobsData);
    const [searchTerm, setSearchTerm] = useState('');
    //Delete function
    const handleDelete = (idToDelete) => {
        const updatedJobs = joblist.filter(job => job.id !== idToDelete);
        setJoblist(updatedJobs);
    };
    //search function
    const filteredJobs = joblist.filter((job) =>
        job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.jobDepartment.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <Fragment>
            <Pageheader homepage='Jobs List' activepage='Jobs' page='Jobs List' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Header className="justify-content-between">
                            <div className="card-title">
                                All Jobs List
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                <Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/jobpost/`} className="btn btn-primary btn-wave btn-sm">
                                    <i className="ri-add-line me-1 align-middle"></i>Post Job
                                </Link>
                                <div>
                                    <Form.Control size="sm" type="text" placeholder="Search Here" aria-label=".form-control-sm exam/ple" onChange={(e) => setSearchTerm(e.target.value)} />
                                </div>
                                <Dropdown>
                                    <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-primary btn-sm btn-wave" id="dropdown-basic">
                                        Sort By<i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i>
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">Posted Date</Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">Status</Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">Department</Dropdown.Item>
                                        <Dropdown.Item href="#/action-4">Job Type</Dropdown.Item>
                                        <Dropdown.Item href="#/action-5">Newest</Dropdown.Item>
                                        <Dropdown.Item href="#/action-6">Oldest</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table table-hover text-nowrap">
                                    <thead>
                                        <tr>
                                            <th scope="row" className="ps-4"><input className="form-check-input" type="checkbox" id="checkboxNoLabeljob1" value="" aria-label="..." /></th>
                                            <th scope="col">Job Title</th>
                                            <th scope="col">Company</th>
                                            <th scope="col">Department</th>
                                            <th scope="col">Applications</th>
                                            <th scope="col">Vacancies</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Job Type</th>
                                            <th scope="col">Posted Date</th>
                                            <th scope="col">Expires on</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredJobs.map((job) => (
                                            <tr key={job.id}>
                                                <td className="ps-4">
                                                    <input className="form-check-input" type="checkbox" id={`checkboxNoLabel${job.id}`} value="" aria-label="..." defaultChecked={job.JobChecked} />
                                                </td>
                                                <td>
                                                    <div className="d-flex">
                                                        <span className="avatar avatar-md avatar-rounded bg-primary bg-opacity-10">
                                                            {job.svg}
                                                        </span>
                                                        <div className="ms-2">
                                                            <p className="fw-medium mb-0 d-flex align-items-center">
                                                                <Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/jobdetails/`}>{job.jobTitle}</Link>
                                                            </p>
                                                            <p className="fs-12 text-muted mb-0">{job.jobLocation}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <span className="avatar avatar-sm p-1 me-1 bg-light avatar-rounded">
                                                            <img src={job.Preview} alt="" />
                                                        </span>
                                                        <Link to="#" className="fw-medium mb-0">
                                                            {job.jobCompany}
                                                        </Link>
                                                    </div>
                                                </td>
                                                <td>{job.jobDepartment}</td>
                                                <td>{job.jobVacancies}</td>
                                                <td>{job.jobApplicants}</td>
                                                <td>
                                                    <span className={`badge rounded-pill bg-${(job.id === 2 || job.id === 6) ? 'danger' : (job.id === 3 || job.id === 7) ? 'warning' : 'primary'}-transparent`}>
                                                        {job.jobStatus}
                                                    </span>
                                                </td>
                                                <td>{job.jobEmploymentType}</td>
                                                <td>{job.jobStartDate}</td>
                                                <td>
                                                    <span className={`badge bg-${job.id == 2 || job.id == 6 ? 'danger' : 'primary'}-transparent`}>
                                                        <i className="bi bi-clock me-1"></i>
                                                        {job.jobEndDate}
                                                    </span>
                                                </td>
                                                <td>
                                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/app/jobs/jobdetails/`} className="btn btn-icon btn-sm btn-primary-light btn-wave waves-effect waves-light me-2">
                                                        <i className="ri-eye-line"></i>
                                                    </Link>
                                                    <Link to="#" className="btn btn-icon btn-sm btn-info-light btn-wave waves-effect waves-light me-2">
                                                        <i className="ri-edit-line"></i>
                                                    </Link>
                                                    <Link to="#" className="btn btn-icon btn-sm btn-danger-light btn-wave waves-effect waves-light me-2" onClick={() => handleDelete(job.id)}>
                                                        <i className="ri-delete-bin-line"></i>
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                        <div className="card-footer border-top-0">
                            <div className="d-flex align-items-center flex-wrap overflow-auto">
                                <div className="mb-2 mb-sm-0">
                                    Showing <b>1</b> to <b>10</b> of <b>10</b> entries <i className="bi bi-arrow-right ms-2 fw-medium"></i>
                                </div>
                                <div className="ms-auto">
                                    <Pagination className='mb-0 overflow-auto'>
                                        <Pagination.Item disabled>Previous</Pagination.Item>
                                        <Pagination.Item active>{1}</Pagination.Item>
                                        <Pagination.Item>{2}</Pagination.Item>
                                        <Pagination.Item>{3}</Pagination.Item>
                                        <Pagination.Item>{4}</Pagination.Item>
                                        <Pagination.Item>{5}</Pagination.Item>
                                        <Pagination.Item>Next</Pagination.Item>
                                    </Pagination>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Joblist;