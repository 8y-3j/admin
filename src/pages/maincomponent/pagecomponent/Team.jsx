import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Col, Pagination, Row } from 'react-bootstrap';
import { teamMembers } from '../../common/arreydata/Commondata';
import { Link } from 'react-router-dom';

const Team = () => {
    return (
        <Fragment>
            <Pageheader homepage='Team' activepage='Pages' page='Team' />
            <Row>
                <Col xl={12}>
                    <Row>
                        {teamMembers.map((team, i) => (
                            <Col xl={3} key={i}>
                                <div className="text-center card custom-card p-5 border rounded">
                                    <div className="mb-3">
                                        <span className={`avatar avatar-xl avatar-rounded team-avatar ${team.id === 2 || team.id === 5 ? 'offline' : 'online'}`}>
                                            <img src={team.avatar} alt={`avatar ${team.id}`} />
                                        </span>
                                    </div>
                                    <div className="team-member-details flex-fill mb-4">
                                        <span className="mb-0 fw-medium fs-16 text-truncate d-block">
                                            <Link to="#">{team.name}</Link>
                                        </span>
                                        <span className="mb-0 fs-13 text-muted d-block">{team.email}</span>
                                    </div>
                                    <div className="btn-list">
                                        <button className="btn btn-sm btn-icon btn-light btn-wave waves-effect waves-light">
                                            <i className="ri-facebook-line fw-bold"></i>
                                        </button>
                                        <button className="btn btn-sm btn-icon btn-secondary-light btn-wave waves-effect waves-light">
                                            <i className="ri-twitter-x-line fw-bold"></i>
                                        </button>
                                        <button className="btn btn-sm btn-icon btn-warning-light btn-wave waves-effect waves-light">
                                            <i className="ri-instagram-line fw-bold"></i>
                                        </button>
                                        <button className="btn btn-sm btn-icon btn-success-light btn-wave waves-effect waves-light">
                                            <i className="ri-github-line fw-bold"></i>
                                        </button>
                                        <button className="btn btn-sm btn-icon btn-danger-light btn-wave waves-effect waves-light">
                                            <i className="ri-youtube-line fw-bold"></i>
                                        </button>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>

                    <nav aria-label="...">
                        <Pagination className="justify-content-end">
                            <Pagination.Item disabled>Previous</Pagination.Item>
                            <Pagination.Item>{1}</Pagination.Item>
                            <Pagination.Item active>{2}</Pagination.Item>
                            <Pagination.Item>{3}</Pagination.Item>
                            <Pagination.Item>next</Pagination.Item>
                        </Pagination>
                    </nav>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Team;