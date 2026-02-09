import { Fragment } from 'react';
import { Provider } from 'react-redux';
import { Outlet } from 'react-router-dom';
import store from '../common/redux/Store';


const Authenticationlayout = () => {

    return (
        <Fragment>
            <Provider store={store}>
                <Outlet />
            </Provider>
        </Fragment>
    );
};

export default Authenticationlayout;