import { Fragment } from 'react';

//react tabuelater 

import "react-tabulator/lib/styles.css"; // default theme
import "react-tabulator/css/bootstrap/tabulator_bootstrap.min.css"; // use Theme(s)
import "react-tabulator/lib/css/bootstrap/tabulator_bootstrap.min.css";
import Pageheader from '../../layout/layoutpages/Pageheader';
import { Card, Col, Row } from 'react-bootstrap';
import { BasicTable, ResponsiveDataTable, Savetable } from '../../common/reusedcomponent/Tablefunctionality';


const Datatables = () => {
    return (
        <Fragment>
            <Pageheader homepage='Data Tables' activepage='Tables' page='Data Tables' />

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Basic Datatable
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <div className="table-responsive">
                                <BasicTable />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">
                                Responsive Datatable
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <ResponsiveDataTable />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={12}>
                    <Card className="custom-card">
                        <Card.Header>
                            <div className="card-title">Delete Row Datatable</div>
                        </Card.Header>
                        <Card.Body>
                            <div className="table-responsive">
                                <Savetable />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    );
};

export default Datatables;
