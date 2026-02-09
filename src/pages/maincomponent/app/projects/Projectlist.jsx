import { Fragment, useState } from 'react';
import Pageheader from '../../../layout/layoutpages/Pageheader';
import { Card, Col, Dropdown, Pagination, Row } from 'react-bootstrap';
import ALLImages from '../../../common/arreydata/Imagedata';
import { projectslist } from '../../../common/arreydata/Commondata';

import Select from 'react-select'
import { NewPr } from '../../../common/arreydata/Select2data';
import { Link } from 'react-router-dom';


const Projectlist = () => {

    const [searchTerm, setSearchTerm] = useState('');
  const filteredProjects = projectslist.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };
    return (
        <Fragment>
            <Pageheader homepage='Projects List' activepage='Projects' page='Projects List' />
            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Body className="p-3">
                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                <div className="d-flex flex-wrap gap-1 project-list-main">
                                    <Link to={`${import.meta.env.BASE_URL}maincomponent/app/projects/createproject/`} className="btn btn-primary me-2"><i className="ri-add-line me-1 fw-medium align-middle"></i>New Project</Link>
                                    <Select options={NewPr} classNamePrefix="Select2" placeholder='Sort By' />
                                </div>
                                <div className="avatar-list-stacked">
                                    <span className="avatar avatar-sm avatar-rounded">
                                        <img src={ALLImages('face1')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-sm avatar-rounded">
                                        <img src={ALLImages('face2')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-sm avatar-rounded">
                                        <img src={ALLImages('face8')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-sm avatar-rounded">
                                        <img src={ALLImages('face12')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-sm avatar-rounded">
                                        <img src={ALLImages('face10')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-sm avatar-rounded">
                                        <img src={ALLImages('face4')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-sm avatar-rounded">
                                        <img src={ALLImages('face5')} alt="img" />
                                    </span>
                                    <span className="avatar avatar-sm avatar-rounded">
                                        <img src={ALLImages('face13')} alt="img" />
                                    </span>
                                    <Link className="avatar avatar-sm bg-primary avatar-rounded text-fixed-white" to="#">
                                        +8
                                    </Link>
                                </div>
                                <div className="d-flex" role="search">
                                    <input className="form-control me-2" type="search" placeholder="Search Project" aria-label="Search" value={searchTerm} onChange={handleSearch} />
                                    <button className="btn btn-light" type="submit">Search</button>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body className="p-0">
                            <div className="table-responsive">
                                <table className="table text-nowrap">
                                    <thead>
                                        <tr>
                                            <th scope="col">Project Name</th>
                                            <th scope="col">Description</th>
                                            <th scope="col">Team</th>
                                            <th scope="col">Assigned Date</th>
                                            <th scope="col">Due Date</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Priority</th>
                                            <th scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredProjects.length > 0 ? (
                                            filteredProjects.map((project) => (
                                                <tr key={project.id}>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="me-2">
                                                                <span className={`avatar avatar-rounded p-1 bg-${project.color}-transparent`}>
                                                                    <img src={project.companyLogo} alt="" />
                                                                </span>
                                                            </div>
                                                            <div className="flex-fill">
                                                                <Link to="#" className="fw-medium fs-14 d-block text-truncate project-list-title">
                                                                    {project.title}
                                                                </Link>
                                                                <span className="text-muted d-block fs-12">Total <span className="fw-medium text-default">{project.tasksCompleted}</span> tasks completed</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <p className="text-muted mb-0 project-list-description">{project.description}</p>
                                                    </td>
                                                    <td>
                                                        <div className="avatar-list-stacked">
                                                            {project.teamMembers.map((member, index) => (
                                                                <span key={index} className="avatar avatar-sm avatar-rounded">
                                                                    <img src={member} alt={`team-member-${index}`} />
                                                                </span>
                                                            ))}
                                                            <Link className="avatar avatar-sm bg-primary avatar-rounded text-fixed-white" to="#">
                                                                +{project.teamMembers.length}
                                                            </Link>
                                                        </div>
                                                    </td>
                                                    <td>{project.startDate}</td>
                                                    <td>{project.endDate}</td>
                                                    <td>
                                                        <div>
                                                            <div className="progress progress-xs progress-animate" role="progressbar" aria-valuenow={project.completionPercentage} aria-valuemin={0} aria-valuemax={100}>
                                                                <div className="progress-bar bg-primary" style={{ width: `${project.completionPercentage}%` }}></div>
                                                            </div>
                                                            <div className="mt-1">
                                                                <span className="text-primary fw-medium">{project.completionPercentage}%</span> Completed
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span className={`badge bg-${project.priorityColor}-transparent`}>{project.priority}</span>
                                                    </td>
                                                    <td>
                                                        <Dropdown>
                                                            <Dropdown.Toggle as='a' variant="" className="no-caret btn btn-icon btn-sm btn-light" id="dropdown-basic"><i className="fe fe-more-vertical"></i></Dropdown.Toggle>
                                                            <Dropdown.Menu>
                                                                <Dropdown.Item href="#/action-1"><i className="ri-eye-line align-middle me-1 d-inline-block"></i>View</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-2"><i className="ri-edit-line align-middle me-1 d-inline-block"></i>Edit</Dropdown.Item>
                                                                <Dropdown.Item href="#/action-3"><i className="ri-delete-bin-line me-1 align-middle d-inline-block"></i>Delete</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td className='text-center' colSpan={9}>No data found</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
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

export default Projectlist;