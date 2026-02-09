import { Fragment } from 'react';
import { Row } from 'react-bootstrap';
import Pageheader from '../../layout/layoutpages/Pageheader';


const Empty = () => {

  return (
    <Fragment>
            <Pageheader homepage='Empty' activepage='Pages' page='Empty' />

      <Row>

      </Row>
    </Fragment>
  );
};

export default Empty;