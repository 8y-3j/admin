import { Fragment, useEffect } from 'react';
import { Button, Offcanvas } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import Themeprimarycolor, * as switcherdata from '../../common/Switcherdata';
import { connect } from 'react-redux';
import { ThemeChanger } from '../../common/redux/Action';
import store from '../../common/redux/Store';

const Landingswitcher = ({ local_varaiable, ThemeChanger, show, onClose }) => {

    useEffect(() => {
        switcherdata.LocalStorageBackup(ThemeChanger);
    }, []);

    const generateCustomStyles = () => {
        let styles = '';

        if (localStorage.getItem("darkBgRGB1") && localStorage.getItem("darkBgRGB2")) {
            styles += `--primary-rgb:${local_varaiable.colorprimaryrgb};`;
            styles += `--body-bg-rgb:${local_varaiable.bodybg};`;
            styles += `--body-bg-rgb2:${local_varaiable.darkbg};`;
            styles += `--light-rgb:${local_varaiable.darkbg};`;
            styles += `--form-control-bg:rgb(${local_varaiable.darkbg});`;
            styles += `--input-border:rgba(${local_varaiable.inputBorder});`;
        }

        if (localStorage.getItem("primaryRGB")) {
            styles += `--primary-rgb:${local_varaiable.colorprimaryrgb};`;
        }

        return styles;
    };

    const customStyles = generateCustomStyles();


    useEffect(() => {
        const theme = store.getState();
        ThemeChanger({
            ...theme,
            "datanavstyle": "menu-click",
            "datanavlayout": "horizontal",
        });
        return () => {
            ThemeChanger({
                ...theme,
                "datamenustyles": "light",
                "datanavstyle": "menu-click",
                "datanavlayout": `${localStorage.udonlayout == 'horizontal' ? 'horizontal' : 'vertical'}`
            });
        };
    }, []);
    return (
        <Fragment>
            <Helmet>
                <html dir={local_varaiable.dir}
                    data-theme-mode={local_varaiable.datathememode}
                    data-nav-layout={local_varaiable.datanavlayout}
                    data-toggled={local_varaiable.toggled}
                    data-nav-style={local_varaiable.datanavstyle}
                    data-menu-position={local_varaiable.datamenuposition}
                    style={customStyles}
                >
                </html>
            </Helmet>
            <Offcanvas show={show} onHide={onClose} placement="end" id="switcher-canvas">
                <Offcanvas.Header>
                    <Offcanvas.Title as="h5">Switcher</Offcanvas.Title>
                    <Button variant='' className="btn-close" aria-label={show} onClick={onClose}></Button>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <div className="">
                        <p className="switcher-style-head">Theme Color Mode:</p>
                        <div className="row switcher-style">
                            <div className="col-4">
                                <div className="form-check switch-select">
                                    <label className="form-check-label" htmlFor="switcher-light-theme">
                                        Light
                                    </label>
                                    <input className="form-check-input" type="radio" name="theme-style" id="switcher-light-theme" checked={local_varaiable.datathememode === 'light'} onChange={(_e) => { }} onClick={() => switcherdata.Light(ThemeChanger)} />
                                </div>
                            </div>
                            <div className="col-4">
                                <div className="form-check switch-select">
                                    <label className="form-check-label" htmlFor="switcher-dark-theme">
                                        Dark
                                    </label>
                                    <input className="form-check-input" type="radio" name="theme-style" id="switcher-dark-theme" checked={local_varaiable.datathememode === 'dark'} onChange={(_e) => { }} onClick={() => switcherdata.Dark(ThemeChanger)} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="">
                        <p className="switcher-style-head">Directions:</p>
                        <div className="row switcher-style">
                            <div className="col-4">
                                <div className="form-check switch-select">
                                    <label className="form-check-label" htmlFor="switcher-ltr">
                                        LTR
                                    </label>
                                    <input className="form-check-input" type="radio" name="direction" id="switcher-ltr" checked={local_varaiable.dir === 'ltr'} onChange={(_e) => { }} onClick={() => { switcherdata.Ltr(ThemeChanger); }} />
                                </div>
                            </div>
                            <div className="col-4">
                                <div className="form-check switch-select">
                                    <label className="form-check-label" htmlFor="switcher-rtl">
                                        RTL
                                    </label>
                                    <input className="form-check-input" type="radio" name="direction" id="switcher-rtl" checked={local_varaiable.dir === 'rtl'} onChange={(_e) => { }} onClick={() => { switcherdata.Rtl(ThemeChanger); }} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="theme-colors">
                        <p className="switcher-style-head">Theme Primary:</p>
                        <div className="d-flex align-items-center switcher-style">
                            <div className="form-check switch-select me-3">
                                <input className="form-check-input color-input color-primary-1" type="radio" name="theme-primary" id="switcher-primary" checked={local_varaiable.colorprimaryrgb === '160, 132, 249'} onClick={() => switcherdata.primaryColor1(ThemeChanger)} onChange={(_e) => { }} />
                            </div>
                            <div className="form-check switch-select me-3">
                                <input className="form-check-input color-input color-primary-2" type="radio" name="theme-primary" id="switcher-primary1" checked={local_varaiable.colorprimaryrgb === '37, 199, 224'} onClick={() => switcherdata.primaryColor2(ThemeChanger)} onChange={(_e) => { }} />
                            </div>
                            <div className="form-check switch-select me-3">
                                <input className="form-check-input color-input color-primary-3" type="radio" name="theme-primary" id="switcher-primary2" checked={local_varaiable.colorprimaryrgb === '176, 50, 235'} onClick={() => switcherdata.primaryColor3(ThemeChanger)} onChange={(_e) => { }} />
                            </div>
                            <div className="form-check switch-select me-3">
                                <input className="form-check-input color-input color-primary-4" type="radio" name="theme-primary" id="switcher-primary3" checked={local_varaiable.colorprimaryrgb === '246, 95, 78'} onClick={() => switcherdata.primaryColor4(ThemeChanger)} onChange={(_e) => { }} />
                            </div>
                            <div className="form-check switch-select me-3">
                                <input className="form-check-input color-input color-primary-5" type="radio" name="theme-primary" id="switcher-primary4" checked={local_varaiable.colorprimaryrgb === '38, 111, 254'} onClick={() => switcherdata.primaryColor5(ThemeChanger)} onChange={(_e) => { }} />
                            </div>
                            <div className="form-check switch-select me-3 ps-0 mt-1 color-primary-light">
                                <div className='pickr-container-primary'>
                                    <div className='pickr'>
                                        <Button className='pcr-button' onClick={(ele) => {
                                            if (ele.target.querySelector("input")) {
                                                ele.target.querySelector("input").click();
                                            }
                                        }}>
                                            <Themeprimarycolor theme={local_varaiable} actionfunction={ThemeChanger} />
                                        </Button>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <p className="switcher-style-head">reset:</p>
                        <div className="text-center">
                            <button id="reset-all" className="btn btn-danger mt-3" onClick={() => switcherdata.Resetlandingswitcher(ThemeChanger)}>Reset</button>
                        </div>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>
        </Fragment>
    );
};

const mapStateToProps = (state) => ({
    local_varaiable: state
});

export default connect(mapStateToProps, { ThemeChanger })(Landingswitcher);