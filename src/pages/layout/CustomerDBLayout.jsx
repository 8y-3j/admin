import { Fragment } from 'react';
import { Provider } from 'react-redux';
import { Outlet } from 'react-router-dom';
import store from '../common/redux/Store';
import Customerdashboardheader from './layoutpages/Customerdashboardheader';
import Sidebar from './layoutpages/Sidebar';
import Footer from './layoutpages/Footer';
import ALLImages from '../common/arreydata/Imagedata';


const CustomerDBLayout = () => {

    const togglesidebar = () => {
        const element = document.getElementsByClassName('.main-content');
        const Html = document.documentElement;
        if (element) {
            Html.setAttribute('data-toggled', 'close')
        }
    }
    return (
        <Fragment>
            <Provider store={store}>
            <div id='loader' className='d-none'>
                <img src={ALLImages('Loader')} alt="" />
            </div>
            <div className='page'>
                <Customerdashboardheader/>
                <Sidebar/>
                <div className='main-content app-content' onClick={togglesidebar}>
                    <div className='container-fluid'>
                        <Outlet />
                    </div>
                </div>
                <Footer/>
            </div>
            </Provider>
        </Fragment>
    );
};

export default CustomerDBLayout;