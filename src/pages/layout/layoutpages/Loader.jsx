import { Fragment } from 'react';
import ALLImages from '../../common/arreydata/Imagedata';

const Loader = () => {
  return (
    <Fragment>
       <div id="loader" className="d-none"> <img src={ALLImages('Loader')} alt=""/> </div>
    </Fragment>
  );
};

export default Loader;