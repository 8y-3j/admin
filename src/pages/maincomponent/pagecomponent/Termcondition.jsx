import { Fragment } from 'react';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Card, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';


const Termcondition = () => {
    return (
        <Fragment>
            <Pageheader homepage='Terms & Conditions' activepage='Pages' page='Terms & Conditions' />
            <Row className="justify-content-center">
                <Col xl={12}>
                    <Card className="custom-card overflow-hidden">
                        <Card.Body className="p-5">
                            <div className="text-center text-primary h5 fw-medium mb-5">UDON - Terms & Conditions
                            </div>
                            <div className="terms-conditions" id="terms-scroll">
                                <div className="mb-4">
                                    <p className="mb-3">
                                        <span className="fw-medium text-default">If you stay in the USA </span>the UDON <Link className="text-primary" to="#"><u>Terms and Conditions</u></Link> consists of below rules and <Link className="text-primary" to="#"><u>User Agreements</u></Link> consists of below policies <Link className="text-primary" to="#"><u>Udon Rules & Privacy Policies</u></Link> incorporated with the below conditions.
                                    </p>
                                    <p className="mb-0">
                                        <span className="fw-medium text-default">If you stay any where in the world other than USA </span>the UDON <Link className="text-primary" to="#"><u>Terms and Conditions</u></Link> consists of below rules and <Link className="text-primary" to="#"><u>User Agreements</u></Link> consists of below policies <Link className="text-primary" to="#"><u>Udon Rules & Privacy Policies</u></Link> incorporated with the below conditions.
                                    </p>
                                </div>
                                <h6 className="fw-medium pb-3 text-primary text-decoration-underline"><span>Terms & Services :</span></h6>
                                <div className="mb-4">
                                    <p className="fw-medium mb-2 fs-14">Lorem ipsum dolor sit amet.</p>
                                    <p className="mb-0 text-muted">
                                        Note that you'll sometimes see this agreement referred to as a Terms of Use, User Agreement or Terms of Service agreement. These terms are interchangeable and refer to the same type of agreement
                                    </p>
                                </div>
                                <div className="mb-4">
                                    <p className="fw-medium mb-2 fs-14">Consectetur adipisicing elit.</p>
                                    <p className="mb-2 text-muted">
                                        While they are not legally required, terms and conditions set the stage for any successful business relationship. By making it clear and putting these guidelines in writing, business owners can avoid misunderstandings with their customers.
                                    </p>
                                    <p className="text-muted">
                                        It also allows you to decide what you consider acceptable and which type of conduct could lead you to terminate a relationship with a user.
                                    </p>
                                </div>
                                <div className="mb-4">
                                    <p className="fw-medium mb-2 fs-14">There are many variations.</p>
                                    <p className="text-muted">
                                        Limitation of liability disclaimers is one of the main reasons why business owners take the time to include terms and conditions on their websites. When reasonable and drafted adequately, such clauses can help protect your business against claims and lawsuits and limit the amount of money that you would have to pay in damages.
                                    </p>
                                </div>
                                <div className="mb-4">
                                    <p className="fw-medium mb-2 fs-14">If you allow your users to share.</p>
                                    <p className="mb-2 text-muted">
                                        If you allow your users to share comments or photos on your website or leave reviews of the products that you sell, you will want to have a section in your terms that governs their conduct and sets out what is acceptable and what isn’t.
                                    </p>
                                    <p className="mb-2 text-muted">
                                        In this clause, you could reserve the right to monitor the user-generated content shared on your website and remove anything that goes against your guidelines. You could expressly ask your users not to post anything that contains obscene language or any material that could be considered harmful or violent or infringes on someone else’s copyright.
                                    </p>
                                </div>
                                <div className="mb-0">
                                    <p className="fw-medium mb-2 fs-14">You could also make it clear.</p>
                                    <p className="mb-2 text-muted">
                                        You could also make it clear that you reserve the right to suspend or delete the accounts of repeat infringers. This will help you make your website a safe space where people can feel comfortable sharing their opinions, which is especially important if you operate a news site, blog, or forum.
                                    </p>
                                    <p className="mb-0 text-muted">
                                        From a business point of view, you could reserve the right to use the submitted content for marketing purposes which a lot of big box stores and eCommerce retailers do in order to promote products that get rave reviews. It’s important for your customers to know that you plan on doing so, otherwise they could be surprised to see their words or photo used in a commercial!
                                    </p>
                                </div>
                            </div>
                        </Card.Body>
                        <div className="card-footer">
                            <div className="btn-list text-center">
                                <button className="btn btn-outline-danger btn-wave btn-w-lg">DECLINE</button>
                                <button className="btn btn-primary btn-wave btn-w-lg">ACCEPT</button>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Termcondition;