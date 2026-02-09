import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Badge, ButtonGroup, Card, Col, Dropdown, Nav, ProgressBar, Row, Tab } from 'react-bootstrap';
import { Premium_recruiter_Personal, Subcription_Personal, Total_Revenue_Personal } from '../../common/reusedcomponent/Chartfunctionality';
import ALLImages from '../../common/arreydata/Imagedata';
import { Link } from 'react-router-dom';

const Personal = () => {
	return (
		<Fragment>
			<Pageheader homepage='Personal' activepage='Dashboards' page='Personal' />
			<Row>
				<Col xxl={3} sm={6}>
					<Card className="custom-card">
						<Card.Body>
							<div className="d-flex align-items-start justify-content-between mb-4">
								<div className="flex-grow-1 d-flex align-items-center">
									<div className="me-2">
										<span className="avatar text-primary bg-light fs-20"><i className="ti ti-users"></i></span>
									</div>
									<div className="flex-grow-1">
										<h6 className="card-title mb-0">Total Candidates</h6>
										<p className="mb-0 text-muted fs-13">Magna sit elitr kasd consetetur.</p>
									</div>
								</div>
								<div className="min-w-fit-content">

									<Dropdown>
										<Dropdown.Toggle as='a' className='no-caret' variant="" id="dropdown-basic"><i className="ti ti-dots fs-18 text-muted"></i></Dropdown.Toggle>

										<Dropdown.Menu align="end">
											<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
											<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
											<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
										</Dropdown.Menu>
									</Dropdown>
								</div>
							</div>
							<div className="d-flex align-items-end mb-2">
								<h6 className="mb-0 fs-5">2,460</h6>
								<span className="text-muted ms-2"><i className="ti ti-trending-up fs-5 me-1 text-success"></i>2.5%</span>
							</div>
							<div className="d-flex align-items-center">
								<div className="flex-grow-1">
									<ProgressBar className='custom-progress' now={15} min={0} max={100} />
								</div>
								<div className="ms-3">
									<span className="fs-12 text-muted">14% Target</span>
								</div>
							</div>

						</Card.Body>
					</Card>
				</Col>
				<Col xxl={3} sm={6} >
					<Card className="custom-card">
						<Card.Body>
							<div className="d-flex align-items-start justify-content-between mb-4">
								<div className="flex-grow-1 d-flex align-items-center">
									<div className="me-2">
										<span className="avatar text-teal bg-light fs-20"><i className="ti ti-user-circle"></i></span>
									</div>
									<div className="flex-grow-1">
										<h6 className="card-title mb-0">Recruiters</h6>
										<p className="mb-0 text-muted fs-13">Elitr at gubergren sit sed.</p>
									</div>
								</div>
								<div className="min-w-fit-content">
									<Dropdown>
										<Dropdown.Toggle as='a' className='no-caret' variant="" id="dropdown-basic"><i className="ti ti-dots fs-18 text-muted"></i></Dropdown.Toggle>

										<Dropdown.Menu align="end">
											<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
											<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
											<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
										</Dropdown.Menu>
									</Dropdown>
								</div>
							</div>
							<div className="d-flex align-items-end mb-2">
								<h6 className="mb-0 fs-5">7,539</h6>
								<span className="text-muted ms-2"><i className="ti ti-trending-up fs-5 me-1 text-success"></i>3.1%</span>
							</div>
							<div className="d-flex align-items-center">
								<div className="flex-grow-1">
									<ProgressBar variant='teal' className='custom-progress' now={55} min={0} max={100} />
								</div>
								<div className="ms-3">
									<span className="fs-12 text-muted">55% Target</span>
								</div>
							</div>
						</Card.Body>
					</Card>
				</Col>
				<Col xxl={3} sm={6} >
					<Card className="custom-card">
						<Card.Body>
							<div className="d-flex align-items-start justify-content-between mb-4">
								<div className="flex-grow-1 d-flex align-items-center">
									<div className="me-2">
										<span className="avatar text-secondary bg-light fs-20"><i className="ti ti-view-360"></i></span>
									</div>
									<div className="flex-grow-1">
										<h6 className="card-title mb-0">Page Views</h6>
										<p className="mb-0 text-muted fs-13">Sed duo ut sanctus gubergren.</p>
									</div>
								</div>
								<div className="min-w-fit-content">
									<Dropdown>
										<Dropdown.Toggle as='a' className='no-caret' variant="" id="dropdown-basic"><i className="ti ti-dots fs-18 text-muted"></i></Dropdown.Toggle>

										<Dropdown.Menu align="end">
											<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
											<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
											<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
										</Dropdown.Menu>
									</Dropdown>
								</div>
							</div>
							<div className="d-flex align-items-end mb-2">
								<h6 className="mb-0 fs-5">13,693</h6>
								<span className="text-muted ms-2"><i className="ti ti-trending-up fs-5 me-1 text-success"></i>5.4%</span>
							</div>
							<div className="d-flex align-items-center">
								<div className="flex-grow-1">
									<ProgressBar variant='secondary' className='custom-progress' now={24} min={0} max={100} />
								</div>
								<div className="ms-3">
									<span className="fs-12 text-muted">24% Target</span>
								</div>
							</div>
						</Card.Body>
					</Card>
				</Col>
				<Col xxl={3} sm={6} >
					<Card className="custom-card">
						<Card.Body>
							<div className="d-flex align-items-start justify-content-between mb-4">
								<div className="flex-grow-1 d-flex align-items-center">
									<div className="me-2">
										<span className="avatar text-warning bg-light fs-20"><i className="ti ti-browser-check"></i></span>
									</div>
									<div className="flex-grow-1">
										<h6 className="card-title mb-0">Total Subscriptions</h6>
										<p className="mb-0 text-muted fs-13">Invidunt magna voluptua aliquyam tempor.</p>
									</div>
								</div>
								<div className="min-w-fit-content">
									<Dropdown>
										<Dropdown.Toggle as='a' className='no-caret' variant="" id="dropdown-basic"><i className="ti ti-dots fs-18 text-muted"></i></Dropdown.Toggle>

										<Dropdown.Menu align="end">
											<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
											<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
											<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
										</Dropdown.Menu>
									</Dropdown>
								</div>
							</div>
							<div className="d-flex align-items-end mb-2">
								<h6 className="mb-0 fs-5">1,116</h6>
								<span className="text-muted ms-2"><i className="ti ti-trending-down fs-5 me-1 text-danger"></i>3.4%</span>
							</div>
							<div className="d-flex align-items-center">
								<div className="flex-grow-1">
									<ProgressBar variant='warning' className='custom-progress' now={67} min={0} max={100} />
								</div>
								<div className="ms-3">
									<span className="fs-12 text-muted">67% Target</span>
								</div>
							</div>
						</Card.Body>
					</Card>
				</Col>
			</Row>

			<Row>
				<Col xl={12} xxl={6}>

					<Card className="custom-card">
						<Card.Header className="justify-content-between">
							<div className="card-title">
								Total Revenue
							</div>
							<ButtonGroup role="group" aria-label="Basic radio toggle button group">
								<input type="radio" className="btn-check" name="strap-material" id="strap1" defaultChecked />
								<label className="btn btn-sm btn-outline-light text-default" htmlFor="strap1">Day</label>
								<input type="radio" className="btn-check" name="strap-material" id="strap2" />
								<label className="btn btn-sm btn-outline-light text-default" htmlFor="strap2">Month</label>
								<input type="radio" className="btn-check" name="strap-material" id="strap3" />
								<label className="btn btn-sm btn-outline-light text-default" htmlFor="strap3">Year</label>
							</ButtonGroup>
						</Card.Header>
						<Card.Body>
							<div className="d-sm-flex align-items-start mb-4">
								<div className="flex-grow-1 overflow-hidden mb-2 mb-sm-0">
									<p className="mb-0 text-muted text-truncate">Statistics of your income with respect to the time.</p>
								</div>
							</div>
							<div className="mb-3 d-sm-flex align-items-start justify-content-between">
								<div className="min-w-fit-content">
									<div className="d-flex align-items-center">
										<h6 className="fs-5 mb-0">$36,773.05</h6>
										<span className="text-muted fs-13 ms-2"><i className="ti ti-trending-up fs-5 me-1 text-success"></i> 7.3%</span>
									</div>
									<p className="mb-0 text-muted">Total Earned</p>
								</div>
								<div className="d-flex align-items-center">
									<p className="mb-0">
										<span className="text-muted"><i className="mdi mdi-circle me-1 text-primary fs-7"></i>Income:</span>
										<span className='ms-1 d-inline-block'>$28,773.00</span>
									</p>
									<p className="mb-0 ms-3">
										<span className="text-muted"><i className="mdi mdi-circle me-1 text-secondary fs-7"></i>Expenses:</span>
										<span className='ms-1 d-inline-block'>$3,214.08</span>
									</p>
								</div>
							</div>
							<Total_Revenue_Personal />
						</Card.Body>
					</Card>

				</Col>
				<Col xl={12} xxl={6}>

					<Row>
						<Col sm={6}>

							<Card className="custom-card">
								<Card.Body>
									<div className="d-flex align-items-start">
										<div className="flex-grow-1 overflow-hidden">
											<h6 className="card-title text-truncate">Recent Registrations</h6>
											<p className="mb-3 fs-13 text-muted text-truncate">Number of applications received recently.</p>
										</div>
										<div className="ms-3">
											<Link to="#" className="text-decoration-underline text-primary">View All</Link>
										</div>
									</div>
									<div className="d-flex align-items-center">
										<h6 className="fs-5 mb-0 flex-grow-1">116</h6>
										<div className="min-w-fit-content">
											<div className="avatar-list-stacked">
												<Link to="#" className="avatar avatar-sm rounded-circle"><img src={ALLImages('face3')} alt="img" className="h-100 w-100 rounded-circle" /></Link>
												<Link to="#" className="avatar avatar-sm rounded-circle"><img src={ALLImages('face12')} alt="img" className="h-100 w-100 rounded-circle" /></Link>
												<Link to="#" className="avatar avatar-sm rounded-circle"><img src={ALLImages('face16')} alt="img" className="h-100 w-100 rounded-circle" /></Link>
											</div>
										</div>
									</div>
								</Card.Body>
							</Card>

						</Col>
						<Col sm={6}>

							<Card className="custom-card text-bg-primary border-0 overflow-hidden">
								<Card.Body className="p-0">
									<div className="px-4 pt-4 mb-3">
										<div className="flex-grow-1">
											<h6 className="fs-5 mb-0 text-fixed-white">773</h6>
											<p className="mb-0 fs-13 op-8 text-fixed-white">Premium Recruiters</p>
										</div>
									</div>
									<Premium_recruiter_Personal />
								</Card.Body>
							</Card>

						</Col>
						<Col xl={12} >

							<Card className="custom-card">
								<Card.Header className="justify-content-between">
									<div className="card-title">
										Subscriptions Analysis
									</div>
									<div className="btn-group" role="group" aria-label="Basic radio toggle button group">
										<input type="radio" className="btn-check" name="strap-material" id="strap4" defaultChecked />
										<label className="btn btn-sm btn-outline-light text-default" htmlFor="strap4">Day</label>
										<input type="radio" className="btn-check" name="strap-material" id="strap5" />
										<label className="btn btn-sm btn-outline-light text-default" htmlFor="strap5">Month</label>
										<input type="radio" className="btn-check" name="strap-material" id="strap6" />
										<label className="btn btn-sm btn-outline-light text-default" htmlFor="strap6">Year</label>
									</div>
								</Card.Header>
								<Card.Body>
									<div className="d-sm-flex align-items-start mb-3">
										<div className="flex-grow-1 overflow-hidden mb-2 mb-sm-0">
											<p className="mb-0 fs-13 text-muted text-truncate">Analytics of subscription plans purchased by members.</p>
										</div>
									</div>
									<div className="row align-items-center gy-3">
										<div className="col-xxl-7 col-sm-6">
											<div className="table-responsive">
												<table className="table table-hover border mb-0">
													<thead>
														<tr>
															<th>Subscription</th>
															<th>Members</th>
															<th>Earned</th>
															<th>Actions</th>
														</tr>
													</thead>
													<tbody>
														<tr>
															<td>
																<span><i className="mdi mdi-circle fs-7 text-primary me-1"></i>Starter</span>
															</td>
															<td>
																<span>378</span>
															</td>
															<td>
																<span>$2,390</span>
															</td>
															<td>
																<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>
																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
															</td>
														</tr>
														<tr>
															<td>
																<span><i className="mdi mdi-circle fs-7 text-secondary me-1"></i>Pro</span>
															</td>
															<td>
																<span>1,289</span>
															</td>
															<td>
																<span>$45,400</span>
															</td>
															<td>
																<Dropdown drop='up'>
																<Dropdown.Toggle as='a' className="not-caret" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
															</td>
														</tr>
														<tr>
															<td>
																<span><i className="mdi mdi-circle fs-7 text-cyan me-1"></i>Premium</span>
															</td>
															<td>
																<span>773</span>
															</td>
															<td>
																<span>$95,500</span>
															</td>
															<td>
																<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
															</td>
														</tr>
													</tbody>
												</table>
											</div>
										</div>
										<Col xxl={5} sm={6}>
											<Subcription_Personal />
										</Col>
									</div>
								</Card.Body>
							</Card>
						</Col>
					</Row>
				</Col>
			</Row>

			<Row>
				<Col xxl={5} xl={12}>
					<Card className="custom-card overflow-hidden">
						<Card.Header className="justify-content-between">
							<div className="card-title">Posts Overview</div>
							<div>
								<Link to="#" className="btn btn-outline-light border"><i className="ti ti-plus fs-16 me-1 align-middle"></i>New Post</Link>
							</div>
						</Card.Header>
						<Card.Body>
							<Row>
								<Col sm={4}>
									<div className="d-flex align-items-center mb-3 mb-sm-0">
										<div className="me-2">
											<span className="avatar rounded-circle fs-20 bg-primary bg-opacity-10 text-primary"><i className="ti ti-clock"></i></span>
										</div>
										<div className="flex-grow-1">
											<h6 className="fs-5 mb-0">252</h6>
											<p className="mb-0 fs-13 text-muted">Total</p>
										</div>
									</div>
								</Col>
								<Col sm={4}>
									<div className="d-flex align-items-center mb-3 mb-sm-0">
										<div className="me-2">
											<span className="avatar rounded-circle fs-20 bg-secondary bg-opacity-10 text-secondary"><i className="ti ti-eye"></i></span>
										</div>
										<div className="flex-grow-1">
											<h6 className="fs-5 mb-0">1,116</h6>
											<p className="mb-0 fs-13 text-muted">View</p>
										</div>
									</div>
								</Col>
								<Col sm={4}>
									<div className="d-flex align-items-center mb-3 mb-sm-0">
										<div className="me-2">
											<span className="avatar rounded-circle fs-20 bg-danger bg-opacity-10 text-danger"><i className="ti ti-activity"></i></span>
										</div>
										<div className="flex-grow-1">
											<h6 className="fs-5 mb-0">620</h6>
											<p className="mb-0 fs-13 text-muted">Avg. View Count</p>
										</div>
									</div>
								</Col>
							</Row>
						</Card.Body>
						<div className="card-footer p-0">
							<div className="px-4 py-3 d-flex align-items-center justify-content-between">
								<h6 className="card-title mb-0">Recent Posts</h6>
								<Link to="#" className="text-decoration-underline text-primary">View All</Link>
							</div>
							<ul className="list-unstyled list-group list-group-flush">
								<li className="list-group-item list-group-item-action px-4 py-2">
									<div className="d-flex align-items-start">
										<div className="me-2">
											<span className="text-muted fs-20"><i className="ti ti-list"></i></span>
										</div>
										<div className="flex-grow-1">
											<Link to="#" title="post1_link">Amet duo ea sanctus dolore amet, sed dolor et duo gubergren eos..</Link>
											<p className="mb-0 mt-1 fs-13 text-muted"><i className="ti ti-clock me-1"></i>3 min</p>
										</div>
										<div className="ms-3">

											<Dropdown>
												<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

												<Dropdown.Menu>
													<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
													<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
													<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
												</Dropdown.Menu>
											</Dropdown>
										</div>
									</div>
								</li>
								<li className="list-group-item list-group-item-action px-4 py-2">
									<div className="d-flex align-items-start">
										<div className="me-2">
											<span className="text-muted fs-20"><i className="ti ti-list"></i></span>
										</div>
										<div className="flex-grow-1">
											<Link to="#" title="post2_link">Elitr ipsum magna takimata sit eirmod sea est dolor..</Link>
											<p className="mb-0 mt-1 fs-13 text-muted"><i className="ti ti-clock me-1"></i>2 hr</p>
										</div>
										<div className="ms-3">
											<Dropdown>
												<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

												<Dropdown.Menu>
													<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
													<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
													<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
												</Dropdown.Menu>
											</Dropdown>
										</div>
									</div>
								</li>
								<li className="list-group-item list-group-item-action px-4 py-2">
									<div className="d-flex align-items-start">
										<div className="me-2">
											<span className="text-muted fs-20"><i className="ti ti-list"></i></span>
										</div>
										<div className="flex-grow-1">
											<Link to="#" title="post3_link">Amet vero sit no at sit, lorem labore sed takimata diam vero.</Link>
											<p className="mb-0 mt-1 fs-13 text-muted"><i className="ti ti-clock me-1"></i>13-10-22</p>
										</div>
										<div className="ms-3">
											<Dropdown>
												<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

												<Dropdown.Menu>
													<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
													<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
													<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
												</Dropdown.Menu>
											</Dropdown>
										</div>
									</div>
								</li>
							</ul>
						</div>
					</Card>
				</Col>
				<Col xxl={7} xl={12}>
					<Card className="custom-card overflow-hidden">
						<Tab.Container id="left-tabs-example" defaultActiveKey="first">
							<Card.Header className="justify-content-between pb-2">
								<div className="card-title">Recruiters List</div>
								<Nav variant="pills" className="tab-style-2">
									<Nav.Item className='flex-grow-1'> <Nav.Link className='w-100' eventKey="first"><i className="ti ti-user-circle me-1 fs-16"></i>All</Nav.Link> </Nav.Item>
									<Nav.Item className='flex-grow-1'> <Nav.Link className='w-100' eventKey="second"><i className="ti ti-transfer-in me-1 fs-16"></i>Top Hiring</Nav.Link> </Nav.Item>
									<Nav.Item className='flex-grow-1'> <Nav.Link className='w-100' eventKey="third"><i className="ti ti-wallet me-1 fs-16"></i>Top Revenue</Nav.Link> </Nav.Item>
								</Nav>
							</Card.Header>
							<Card.Body className="p-0">
								<Tab.Content>
									<Tab.Pane className="p-0 border-0" eventKey="first">
										<div className="table-responsive">
											<table className="table table-hover">
												<thead>
													<tr>
														<th className="ps-4">Recruiter</th>
														<th>Company</th>
														<th>Employees</th>
														<th>CTC</th>
														<th>Date</th>
														<th>Subscription</th>
														<th className="pe-4">Actions</th>
													</tr>
												</thead>
												<tbody>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face2')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Mis X Matched</span>
															</div>
														</td>
														<td>
															<span>Diel Sata</span>
														</td>
														<td>
															<span>2,390</span>
														</td>
														<td>
															<span>350L</span>
														</td>
														<td>
															<span className='text-truncate'>11-11-2019</span>
														</td>
														<td>
															<Badge className="text-bg-primary rounded-pill">Starter</Badge>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face11')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Barbell VM</span>
															</div>
														</td>
														<td>
															<span>Data SC</span>
														</td>
														<td>
															<span>5,116</span>
														</td>
														<td>
															<span>700L</span>
														</td>
														<td>
															<span className='text-truncate'>01-08-2019</span>
														</td>
														<td>
															<span>-</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face14')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Phanman Tw</span>
															</div>
														</td>
														<td>
															<span>Teysla Industries</span>
														</td>
														<td>
															<span>1,116</span>
														</td>
														<td>
															<span>115L</span>
														</td>
														<td>
															<span className='text-truncate'>31-05-2019</span>
														</td>
														<td>
															<Badge className="text-bg-secondary rounded-pill">Pro</Badge>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face13')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Bean Bag</span>
															</div>
														</td>
														<td>
															<span>Auto Co.</span>
														</td>
														<td>
															<span>4,773</span>
														</td>
														<td>
															<span>735L</span>
														</td>
														<td>
															<span className='text-truncate'>14-04-2019</span>
														</td>
														<td>
															<Badge className="text-bg-success rounded-pill">Premium</Badge>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face16')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Aadi RPM</span>
															</div>
														</td>
														<td>
															<span>Microhard Company</span>
														</td>
														<td>
															<span>5,250</span>
														</td>
														<td>
															<span>845L</span>
														</td>
														<td>
															<span className='text-truncate'>15-06-2020</span>
														</td>
														<td>
															<span>-</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
												</tbody>
											</table>
										</div>
									</Tab.Pane>
									<Tab.Pane className="p-0 border-0" eventKey="second">
										<div className="table-responsive">
											<table className="table table-hover">
												<thead>
													<tr>
														<th className="ps-4">Recruiter</th>
														<th>Company</th>
														<th>Employees</th>
														<th>Subscription</th>
														<th>Hired</th>
														<th className="pe-4">Actions</th>
													</tr>
												</thead>
												<tbody>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face11')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Barbell VM</span>
															</div>
														</td>
														<td>
															<span>Data SC</span>
														</td>
														<td>
															<span>5,116</span>
														</td>
														<td>
															<span>-</span>
														</td>
														<td>
															<span>320</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face2')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Mis X Matched</span>
															</div>
														</td>
														<td>
															<span>Diel Sata</span>
														</td>
														<td>
															<span>2,390</span>
														</td>
														<td>
															<Badge className="text-bg-primary rounded-pill">Starter</Badge>
														</td>
														<td>
															<span>124</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face13')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Bean Bag</span>
															</div>
														</td>
														<td>
															<span>Auto Co.</span>
														</td>
														<td>
															<span>4,773</span>
														</td>
														<td>
															<Badge className="text-bg-success rounded-pill">Premium</Badge>
														</td>
														<td>
															<span>510</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face16')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Aadi RPM</span>
															</div>
														</td>
														<td>
															<span>Microhard Company</span>
														</td>
														<td>
															<span>5,250</span>
														</td>
														<td>
															<span>-</span>
														</td>
														<td>
															<span>130</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face14')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Phanman Tw</span>
															</div>
														</td>
														<td>
															<span>Teysla Industries</span>
														</td>
														<td>
															<span>1,116</span>
														</td>
														<td>
															<Badge className="text-bg-secondary rounded-pill">Pro</Badge>
														</td>
														<td>
															<span>220</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
												</tbody>
											</table>
										</div>
									</Tab.Pane>
									<Tab.Pane className="p-0 border-0" eventKey="third">
										<div className="table-responsive">
											<table className="table table-hover">
												<thead>
													<tr>
														<th className="ps-4">Recruiter</th>
														<th>Company</th>
														<th>Employees</th>
														<th>CTC</th>
														<th>Subscription</th>
														<th className="pe-4">Actions</th>
													</tr>
												</thead>
												<tbody>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face16')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Aadi RPM</span>
															</div>
														</td>
														<td>
															<span>Microhard Company</span>
														</td>
														<td>
															<span>5,250</span>
														</td>
														<td>
															<span>845L</span>
														</td>
														<td>
															<span>-</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face2')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Mis X Matched</span>
															</div>
														</td>
														<td>
															<span>Diel Sata</span>
														</td>
														<td>
															<span>2,390</span>
														</td>
														<td>
															<span>350L</span>
														</td>
														<td>
															<Badge className="text-bg-primary rounded-pill">Starter</Badge>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face13')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Bean Bag</span>
															</div>
														</td>
														<td>
															<span>Auto Co.</span>
														</td>
														<td>
															<span>4,773</span>
														</td>
														<td>
															<span>735L</span>
														</td>
														<td>
															<Badge className="text-bg-success rounded-pill">Premium</Badge>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face14')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Phanman Tw</span>
															</div>
														</td>
														<td>
															<span>Teysla Industries</span>
														</td>
														<td>
															<span>1,116</span>
														</td>
														<td>
															<span>115L</span>
														</td>
														<td>
															<Badge className="text-bg-secondary rounded-pill">Pro</Badge>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
													<tr>
														<td className="ps-4">
															<div className="d-flex align-items-center">
																<div className="me-2">
																	<img src={ALLImages('face11')} alt="img" className="avatar avatar-sm rounded-circle" />
																</div>
																<span className="flex-grow-1">Barbell VM</span>
															</div>
														</td>
														<td>
															<span>Data SC</span>
														</td>
														<td>
															<span>5,116</span>
														</td>
														<td>
															<span>700L</span>
														</td>
														<td>
															<span>-</span>
														</td>
														<td className="pe-4">
															<Dropdown>
																<Dropdown.Toggle as='a' className="no-caret fs-16" variant="" id="dropdown-basic"><i className="ti ti-dots"></i></Dropdown.Toggle>

																<Dropdown.Menu>
																	<Dropdown.Item href="#/action-1">Action</Dropdown.Item>
																	<Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
																	<Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
																</Dropdown.Menu>
															</Dropdown>
														</td>
													</tr>
												</tbody>
											</table>
										</div>
									</Tab.Pane>
								</Tab.Content>
							</Card.Body>
						</Tab.Container>
					</Card>
				</Col>
			</Row>
		</Fragment>
	);
};

export default Personal;