import { Fragment } from 'react';
import { Provider } from 'react-redux';
import store from '../common/redux/Store';
import { Outlet } from 'react-router-dom';

const Firebaselayout = () => {
  return (
    <Fragment>
        <Fragment>
            <Provider store={store}>
                <Fragment>
                    <Outlet />
                </Fragment>
            </Provider>
        </Fragment>
    </Fragment>
  );
};

export default Firebaselayout;