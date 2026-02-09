import { useState } from 'react';
import store from './redux/Store';
import { MENUITEMS } from './arreydata/Sidemenudata';
import { closeMenuRecursively } from '../layout/layoutpages/Sidebar';
import tokenService, { TokenService } from '@/services/token.service';


export function Dark(actionfunction) {
    const theme = store.getState();

    actionfunction({
        ...theme,
        "datathememode": "dark",
        "dataheaderstyles": "dark",
        "datamenustyles": "dark",
        "darkbg": "",
        "bodybg": "",
        "inputBorder": ""
    });
    localStorage.setItem("udondarktheme", "dark");
    localStorage.removeItem("udonlighttheme");

    if (localStorage.getItem('udondarktheme') && localStorage.getItem('udonHeader') && localStorage.getItem('udonMenu')) {
        localStorage.removeItem("udonHeader");
        localStorage.removeItem("udonMenu");
    }

    if (localStorage.getItem('udondarktheme') && localStorage.getItem('darkBgRGB1')) {
        localStorage.removeItem("darkBgRGB1");
    }

    var icon = document.getElementById("switcher-menu-dark");
    if (icon) {
        icon.checked = true
    }
    var headericon = document.getElementById("switcher-header-dark");
    if (headericon) {
        headericon.checked = true
    }
}

export function Light(actionfunction) {
    const theme = store.getState();

    // document.documentElement.removeAttribute('style');


    actionfunction({
        ...theme,
        "datathememode": "light",
        "dataheaderstyles": "light",
        "datamenustyles": 'light',
        "darkbg": "",
        "bodybg": "",
        "inputBorder": ""

    });
    localStorage.setItem("udonlighttheme", "light");
    localStorage.removeItem("udondarktheme");

    localStorage.removeItem("darkBgRGB1");
    localStorage.removeItem("udonHeader");
    localStorage.removeItem("udonMenu");

    var icon = document.getElementById("switcher-menu-light");
    if (icon) {
        icon.checked = true
    }
    var headericon = document.getElementById("switcher-header-light");
    if (headericon) {
        headericon.checked = true
    }

}

export function Ltr(actionfunction) {
    const theme = store.getState();
    actionfunction({ ...theme, dir: "ltr" });
    localStorage.setItem("udonltr", "ltr");
    localStorage.removeItem("udonrtl");
}
export function Rtl(actionfunction) {
    const theme = store.getState();
    actionfunction({ ...theme, dir: "rtl" });
    localStorage.setItem("udonrtl", "rtl");
    localStorage.removeItem("udonltr");
}

export const HorizontalClick = (actionfunction) => {
    const theme = store.getState();

    const updatedTheme = {
        ...theme,
        "datanavlayout": "horizontal",
        "datamenustyles": localStorage.udondarktheme ? "dark" : localStorage.darkBgRGB1 ? localStorage.udonMenu : localStorage.udonMenu ? localStorage.udonMenu : "light",
        "dataverticalstyle": "",
        "datanavstyle": localStorage.vexelnavstyles ? localStorage.vexelnavstyles : "menu-click"
    };

    actionfunction(updatedTheme);
    localStorage.setItem("udonlayout", "horizontal");
};

export const Vertical = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datanavlayout": "vertical",
        "datanavstyle": "",
        "datamenustyles": localStorage.udondarktheme ? "dark" : localStorage.darkBgRGB1 ? localStorage.udonMenu : localStorage.udonMenu ? localStorage.udonMenu : "light",
        "dataverticalstyle": "default",
        "toggled": ""
    });

    localStorage.setItem("udonlayout", "vertical");

};

export const Menuclick = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datanavstyle": "menu-click",
        "dataverticalstyle": "",
        "toggled": "menu-click-closed",
    });
    localStorage.setItem("udonnavstyles", "menu-click");
    localStorage.removeItem("udonverticalstyles");
};
export const MenuHover = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datanavstyle": "menu-hover",
        "dataverticalstyle": "",
        "toggled": "menu-hover-closed",
        "horStyle": ""
    });
    localStorage.setItem("udonnavstyles", "menu-hover");
    localStorage.removeItem("udonverticalstyles");
};
export const IconClick = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datanavstyle": "icon-click",
        "dataverticalstyle": "",
        "toggled": "icon-click-closed",
    });
    localStorage.setItem("udonnavstyles", "icon-click");
    localStorage.removeItem("udonverticalstyles");
};

export const IconHover = (actionfunction) => {
    const theme = store.getState();
    closeMenuRecursively(MENUITEMS); //comes from sidebar.tsx
    actionfunction({
        ...theme,
        "datanavstyle": "icon-hover",
        "dataverticalstyle": "",
        "toggled": "icon-hover-closed"
    });
    localStorage.setItem("udonnavstyles", "icon-hover");
    localStorage.removeItem("udonverticalstyles");

};
export const Fullwidth = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datawidth": "fullwidth",
    });
    localStorage.setItem("udonfullwidth", "Fullwidth");
    localStorage.removeItem("udonboxed");

};
export const Boxed = (actionfunction) => {
    const theme = store.getState();
    const bodyClass = document.body.className;

    let dataWidthValue = "boxed";

    if (bodyClass.includes("login-img")) {
        dataWidthValue = "";
    }

    actionfunction({
        ...theme,
        "datawidth": dataWidthValue,
        "dataverticalstyle": "default",
    });

    localStorage.setItem("udonboxed", dataWidthValue === "boxed" ? "Boxed" : "");
    localStorage.removeItem("udonfullwidth");
};
export const FixedMenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datamenuposition": "fixed",
    });
    localStorage.setItem("udonmenufixed", "MenuFixed");
    localStorage.removeItem("udonmenuscrollable");
};
export const scrollMenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datamenuposition": "scrollable",
    });
    localStorage.setItem("udonmenuscrollable", "Menuscrolled");
    localStorage.removeItem("udonmenufixed");
};
export const Headerpostionfixed = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "dataheaderposition": "fixed",
    });
    localStorage.setItem("udonheaderfixed", 'FixedHeader');
    localStorage.removeItem("udonheaderscrollable");
};
export const Headerpostionscroll = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "dataheaderposition": "scrollable",
    });
    localStorage.setItem("udonheaderscrollable", "ScrollableHeader");
    localStorage.removeItem("udonheaderfixed");
};
export const Regular = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datapagestyle": "regular"
    });
    localStorage.setItem("udonregular", "Regular");
    localStorage.removeItem("udonclassic");
    localStorage.removeItem("udonmodern");
};
export const Classic = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datapagestyle": "classic",
    });
    localStorage.setItem("udonclassic", "Classic");
    localStorage.removeItem("udonregular");
    localStorage.removeItem("udonmodern");
};
export const Modern = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datapagestyle": "modern",
    });
    localStorage.setItem("udonmodern", "Modern");
    localStorage.removeItem("udonregular");
    localStorage.removeItem("udonclassic");
};

// export function Enable(actionfunction) {
//     const theme = store.getState();
//     actionfunction({ ...theme, loader: "enable" });
//     localStorage.setItem("udonloaderenable", "enable");
//     localStorage.setItem("udonloaderdisable", "enable");
// }
// export function Disable(actionfunction) {
//     const theme = store.getState();
//     actionfunction({ ...theme, loader: "disable" });
//     localStorage.setItem("udonloaderdisable", "disable");
//     localStorage.removeItem("udonloaderenable");
// }

export const Defaultmenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "dataverticalstyle": "default",
        "datanavlayout": "vertical",
        "toggled": "close",
        "datanavstyle": ""
    });
    localStorage.removeItem("udonnavstyles");
    localStorage.setItem("udonverticalstyles", 'default');
};
export const Closedmenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datanavlayout": "vertical",
        "dataverticalstyle": "closed",
        "toggled": "close-menu-close",
        "datanavstyle": ""
    });
    localStorage.removeItem("udonnavstyles");
    localStorage.setItem("udonverticalstyles", "closed");

};

export const iconText = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datanavlayout": "vertical",
        "dataverticalstyle": "icontext",
        "toggled": "icon-text-close",
        "datanavstyle": ""
    });
    localStorage.removeItem("udonnavstyles");
    localStorage.setItem("udonverticalstyles", "icontext");
};
export const iconOverayFn = (actionfunction) => {
    const theme = store.getState()
    actionfunction({
        ...theme,
        "datanavlayout": "vertical",
        "dataverticalstyle": "overlay",
        "toggled": "icon-overlay-close",

    })
    localStorage.setItem("udonverticalstyles", "overlay");

    var icon = document.getElementById("switcher-icon-overlay");
    if (icon) {
        icon.checked = true
    }
    const MainContent = document.querySelector(".main-content");
    const appSidebar = document.querySelector('.app-sidebar');
    appSidebar?.addEventListener("click", () => {
        DetachedOpenFn();
    });
    MainContent?.addEventListener("click", () => {
        console.log("detachedclose");
        DetachedCloseFn();
    });
};

function DetachedOpenFn() {
    if (window.innerWidth > 992) {
        let html = document.documentElement;
        if (html.getAttribute('data-toggled') === 'detached-close' || html.getAttribute('data-toggled') === 'icon-overlay-close') {
            html.setAttribute('data-icon-overlay', 'open');
        }
    }
}
function DetachedCloseFn() {
    if (window.innerWidth > 992) {
        let html = document.documentElement;
        if (html.getAttribute('data-toggled') === 'detached-close' || html.getAttribute('data-toggled') === 'icon-overlay-close') {
            html.removeAttribute('data-icon-overlay');
        }
    }
}
export const DetachedFn = (actionfunction) => {
    const theme = store.getState()
    actionfunction({
        ...theme,
        "datanavlayout": "vertical",
        "dataverticalstyle": "detached",
        "toggled": "detached-close",
        "datanavstyle": "",

    })
    localStorage.setItem("udonverticalstyles", "detached");

    const MainContent = document.querySelector(".main-content");
    const appSidebar = document.querySelector('.app-sidebar');

    appSidebar?.addEventListener("click", () => {
        DetachedOpenFn();
    });
    MainContent?.addEventListener("click", () => {
        console.log("detachedclose");
        DetachedCloseFn();
    });
};

export const DoubletFn = (actionfunction) => {
    const theme = store.getState();
    const sidemenu = MENUITEMS[0];
    actionfunction({
        ...theme,
        "datanavlayout": "vertical",
        "dataverticalstyle": "doublemenu",
        "toggled": sidemenu.type == 'link' ? 'double-menu-close' : 'double-menu-open',
        "datanavstyle": "",
    });
    localStorage.setItem("udonverticalstyles", "doublemenu");
    localStorage.removeItem("udonnavstyles");
    setTimeout(() => {
        if (!document.querySelector(".main-menu .has-sub.open")) {
            const theme = store.getState();
            actionfunction(
                {
                    ...theme,
                    "toggled": "double-menu-close",
                }
            );
        }
    }, 100);


};

export const bgImage1 = (actionfunction) => {
    console.log('working')
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bgimg": "bgimg1"
    });
    localStorage.setItem("bgimage", "bgimg1");
    localStorage.removeItem("bgimage2");
    localStorage.removeItem("bgimage3");
    localStorage.removeItem("bgimage4");
    localStorage.removeItem("bgimage5");
};

export const bgImage2 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bgimg": "bgimg2"
    });
    localStorage.setItem("bgimage", "bgimg2");
    localStorage.removeItem("bgimage1");
    localStorage.removeItem("bgimage3");
    localStorage.removeItem("bgimage4");
    localStorage.removeItem("bgimage5");
};

export const bgImage3 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bgimg": "bgimg3"
    });
    localStorage.setItem("bgimage", "bgimg3");
    localStorage.removeItem("bgimage1");
    localStorage.removeItem("bgimage2");
    localStorage.removeItem("bgimage4");
    localStorage.removeItem("bgimage5");
};

export const bgImage4 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bgimg": "bgimg4"
    });
    localStorage.setItem("bgimage", "bgimg4");
    localStorage.removeItem("bgimage1");
    localStorage.removeItem("bgimage2");
    localStorage.removeItem("bgimage3");
    localStorage.removeItem("bgimage5");
};

export const bgImage5 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bgimg": "bgimg5"
    });
    localStorage.setItem("bgimage", "bgimg5");
    localStorage.removeItem("bgimage1");
    localStorage.removeItem("bgimage2");
    localStorage.removeItem("bgimage3");
    localStorage.removeItem("bgimage4");
};


export const lightMenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datamenustyles": "light",
    });
    localStorage.setItem("udonMenu", "light");
};

export const colorMenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datamenustyles": "color",
    });
    localStorage.setItem("udonMenu", "color");
};

export const darkMenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datamenustyles": "dark",
    });
    localStorage.setItem("udonMenu", "dark");
};

export const gradientMenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datamenustyles": "gradient",
    });
    localStorage.setItem("udonMenu", "gradient");
};

export const transparentMenu = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "datamenustyles": "transparent",
    });
    localStorage.setItem("udonMenu", "transparent");
};

export const lightHeader = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "dataheaderstyles": "light",
    });
    localStorage.setItem("udonHeader", "light");
};

export const darkHeader = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "dataheaderstyles": "dark",
    });
    localStorage.setItem("udonHeader", "dark");
};

export const colorHeader = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "dataheaderstyles": "color",
    });
    localStorage.setItem("udonHeader", "color");
};

export const gradientHeader = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "dataheaderstyles": "gradient",

    });
    localStorage.setItem("udonHeader", "gradient");
};

export const transparentHeader = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "dataheaderstyles": "transparent",
    });
    localStorage.removeItem("gradient");
    localStorage.setItem("udonHeader", "transparent");
};

export const primaryColor1 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "colorprimaryrgb": "160, 132, 249",

    });
    localStorage.setItem("primaryRGB", "160, 132, 249");


};
export const primaryColor2 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "colorprimaryrgb": "37, 199, 224",

    });
    localStorage.setItem("primaryRGB", "37, 199, 224");
};

export const primaryColor3 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "colorprimaryrgb": "176, 50, 235",
    });
    localStorage.setItem("primaryRGB", "176, 50, 235");
};

export const primaryColor4 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "colorprimaryrgb": "246, 95, 78",
    });
    localStorage.setItem("primaryRGB", "246, 95, 78");
};

export const primaryColor5 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "colorprimaryrgb": "38, 111, 254",
    });
    localStorage.setItem("primaryRGB", "38, 111, 254");
};

export const backgroundColor1 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bodybg": "64, 73, 159",
        "darkbg": "69, 81, 164",
        "inputBorder": "255, 255, 255, 0.1",
        "datathememode": "dark",
        "datamenustyles": 'dark',
        "dataheaderstyles": "dark"
    });
    localStorage.setItem('darkBgRGB1', "64, 73, 159");
    localStorage.setItem('darkBgRGB2', "69, 81, 164");
    localStorage.setItem('inputBorder', "255, 255, 255, 0.1");

    var icon = document.getElementById("switcher-menu-dark");
    if (icon) {
        icon.checked = true
    }
    var headericon = document.getElementById("switcher-header-dark");
    if (headericon) {
        headericon.checked = true
    }

};

export const backgroundColor2 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bodybg": "45, 119, 129",
        "darkbg": "50, 127, 134",
        "inputBorder": "255, 255, 255, 0.1",
        "datathememode": "dark",
        "datamenustyles": "dark",
        "dataheaderstyles": "dark"
    });
    localStorage.setItem('darkBgRGB1', "45, 119, 129");
    localStorage.setItem('darkBgRGB2', "50, 127, 134",);
    localStorage.setItem('inputBorder', "255, 255, 255, 0.1",);

    var icon = document.getElementById("switcher-menu-dark");
    if (icon) {
        icon.checked = true
    }
    var headericon = document.getElementById("switcher-header-dark");
    if (headericon) {
        headericon.checked = true
    }

};

export const backgroundColor3 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bodybg": "90, 37, 135",
        "darkbg": "95, 45, 140",
        "inputBorder": "255, 255, 255, 0.1",
        "datathememode": "dark",
        "datamenustyles": "dark",
        "dataheaderstyles": "dark"
    });
    localStorage.setItem('darkBgRGB1', "90, 37, 135");
    localStorage.setItem('darkBgRGB2', "95, 45, 140",);
    localStorage.setItem('inputBorder', "255, 255, 255, 0.1",);

    var icon = document.getElementById("switcher-menu-dark");
    if (icon) {
        icon.checked = true
    }
    var headericon = document.getElementById("switcher-header-dark");
    if (headericon) {
        headericon.checked = true
    }

};

export const backgroundColor4 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bodybg": "152, 71, 50",
        "darkbg": "157, 79, 54",
        "inputBorder": "255, 255, 255, 0.1",
        "datathememode": "dark",
        "datamenustyles": "dark",
        "dataheaderstyles": "dark"
    });
    localStorage.setItem('darkBgRGB1', "152, 71, 50");
    localStorage.setItem('darkBgRGB2', "157, 79, 54");
    localStorage.setItem('inputBorder', "255, 255, 255, 0.1");

    var icon = document.getElementById("switcher-menu-dark");
    if (icon) {
        icon.checked = true
    }
    var headericon = document.getElementById("switcher-header-dark");
    if (headericon) {
        headericon.checked = true
    }

};

export const backgroundColor5 = (actionfunction) => {
    const theme = store.getState();
    actionfunction({
        ...theme,
        "bodybg": "41, 50, 139",
        "darkbg": "46, 58, 144",
        "inputBorder": "255, 255, 255, 0.1",
        "datathememode": "dark",
        "datamenustyles": "dark",
        "dataheaderstyles": "dark"
    });
    localStorage.setItem('darkBgRGB1', "41, 50, 139");
    localStorage.setItem('darkBgRGB2', "46, 58, 144");
    localStorage.setItem('inputBorder', "255, 255, 255, 0.1");

    var icon = document.getElementById("switcher-menu-dark");
    if (icon) {
        icon.checked = true
    }
    var headericon = document.getElementById("switcher-header-dark");
    if (headericon) {
        headericon.checked = true
    }

};

const ColorPicker = (props) => {
    return (
        <div className="color-picker-input">
            <input type="color" {...props} />
        </div>
    );
};

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}
const Themeprimarycolor = ({ actionfunction }) => {
    const theme = store.getState();
    const [state, updateState] = useState("#b94eed");

    const handleInput = (e) => {
        const rgb = hexToRgb(e.target.value);

        if (rgb !== null) {
            const { r, g, b } = rgb;
            updateState(e.target.value);
            actionfunction({
                ...theme,
                "colorprimaryrgb": `${r}, ${g}, ${b}`,
            });
            localStorage.setItem("primaryRGB", `${r}, ${g}, ${b}`);
        }
    };

    return (
        <div className="Themeprimarycolor theme-container-primary pickr-container-primary">
            <ColorPicker onChange={handleInput} value={state} />
        </div>
    );
};

export default Themeprimarycolor;

//themeBackground
export const Themebackgroundcolor = ({ actionfunction }) => {
    const theme = store.getState();
    const [state, updateState] = useState("#b94eed");
    const handleInput = (e) => {
        const { r, g, b } = hexToRgb(e.target.value);
        updateState(e.target.value);
        actionfunction({
            ...theme,
            "bodybg": `${r}, ${g}, ${b}`,
            "darkbg": `${r + 5} ${g + 8} ${b + 5}`,
            "inputBorder": "255, 255, 255, 0.1",
            "datathememode": "dark",
            "datamenustyles": "dark",
            "dataheaderstyles": "dark"
        });
        localStorage.setItem("darkBgRGB1", `${r}, ${g}, ${b}`);
        localStorage.setItem("darkBgRGB2", `${r + 5} ${g + 8} ${b + 5}`);
        localStorage.setItem("inputBorder", "255, 255, 255, 0.1");

    };
    return (
        <div className="Themebackgroundcolor">
            <ColorPicker onChange={handleInput} value={state} />
        </div>
    );
};

export const Reset = (actionfunction) => {
    const theme = store.getState();
    Vertical(actionfunction);
    actionfunction({
        ...theme,
        lang: "en",
        dir: "ltr",
        datanavlayout: "vertical",
        datathememode: "light",
        dataheaderstyles: 'light',
        datamenustyles: 'light',
        dataverticalstyle: "default",
        toggled: "",
        datanavstyle: "",
        horstyle: "",
        datapagestyle: "regular",
        datawidth: "fullwidth",
        datamenuposition: "fixed",
        dataheaderposition: "fixed",
        // loader: "disable",
        iconoverlay: "",
        colorprimaryrgb: "",
        bodybg: "",
        light: "",
        darkbg: "",
        inputBorder: "",
        bgimg: "",
        icontext: "",
        body: {
            class: ""
        }
    });

    const token = tokenService.getLocalAccessToken();
    localStorage.clear();
    tokenService.setLocalAccessToken(token);


    const headerLightInput = document.getElementById("switcher-header-light");
    const menuLightInput = document.getElementById("switcher-menu-light");
    if (headerLightInput && menuLightInput) {
        headerLightInput.checked = true;
        menuLightInput.checked = true;
    }
};

export const Resetlandingswitcher = (actionfunction) => {
    const theme = store.getState();
    // Vertical(actionfunction);
    actionfunction({
        ...theme,
        lang: "en",
        dir: "ltr",
        datathememode: "light",
        datamenustyles: "dark",
        datanavlayout: "horizontal",
        dataheaderstyles: "light",
        dataverticalstyle: "overlay",
        toggled: "",
        datanavstyle: "menu-click",
        datamenuposition: "",
        iconoverlay: "",
        colorprimaryrgb: "",
        bgimg: "",
        icontext: "",
        body: {
            class: ""
        }
    });
    localStorage.clear();
};

export const LocalStorageBackup = (actionfunction) => {

    (localStorage.udonltr) ? Ltr(actionfunction) : "";
    (localStorage.udonrtl) ? Rtl(actionfunction) : "";
    (localStorage.udondarktheme) ? Dark(actionfunction) : "";
    (localStorage.udonlighttheme) ? Light(actionfunction) : "";
    (localStorage.udonregular) ? Regular(actionfunction) : "";
    (localStorage.udonclassic) ? Classic(actionfunction) : "";
    (localStorage.udonmodern) ? Modern(actionfunction) : "";
    (localStorage.udonfullwidth) ? Fullwidth(actionfunction) : "";
    (localStorage.udonboxed) ? Boxed(actionfunction) : "";
    (localStorage.udonmenufixed) ? FixedMenu(actionfunction) : "";
    (localStorage.udonmenuscrollable) ? scrollMenu(actionfunction) : "";
    (localStorage.udonheaderfixed) ? Headerpostionfixed(actionfunction) : "";
    (localStorage.udonheaderscrollable) ? Headerpostionscroll(actionfunction) : "";

    // (localStorage.udonloaderenable) ? Enable(actionfunction) : "";
    // (localStorage.udonloaderdisable) ? Disable(actionfunction) : "";

    (localStorage.udonnavstyles === "menu-click") ? Menuclick(actionfunction) : '';
    (localStorage.udonnavstyles === "menu-hover") ? MenuHover(actionfunction) : '';
    (localStorage.udonnavstyles === "icon-click") ? IconClick(actionfunction) : '';
    (localStorage.udonnavstyles === "icon-hover") ? IconHover(actionfunction) : '';

    (localStorage.bgimage) ? bgImage1(actionfunction) : '';
    (localStorage.bgimage) ? bgImage2(actionfunction) : '';
    (localStorage.bgimage) ? bgImage3(actionfunction) : '';
    (localStorage.bgimage) ? bgImage4(actionfunction) : '';
    (localStorage.bgimage) ? bgImage5(actionfunction) : '';
    (localStorage.udonlayout == 'horizontal') && HorizontalClick(actionfunction);
    (localStorage.udonlayout == 'vertical') && Vertical(actionfunction);

    //primitive 
    if (
        localStorage.getItem("udonltr") == null ||
        localStorage.getItem("udonltr") == "ltr"
    )
        if (localStorage.getItem("udonrtl") == "rtl") {
            document.querySelector("body")?.classList.add("rtl");
            document.querySelector("html[lang=en]")?.setAttribute("dir", "rtl");

        }

    // Theme Primary: Colors: Start
    switch (localStorage.primaryRGB) {
        case '160, 132, 249':
            primaryColor1(actionfunction);

            break;
        case '37, 199, 224':
            primaryColor2(actionfunction);

            break;
        case '176, 50, 235':
            primaryColor3(actionfunction);

            break;
        case '246, 95, 78':
            primaryColor4(actionfunction);

            break;
        case '38, 111, 254':
            primaryColor5(actionfunction);

            break;
        default:
            break;
    }
    // Theme Primary: Colors: End

    switch (localStorage.darkBgRGB1) {
        case '64, 73, 159':
            backgroundColor1(actionfunction);

            break;
        case '45, 119, 129':
            backgroundColor2(actionfunction);

            break;
        case '90, 37, 135':
            backgroundColor3(actionfunction);

            break;
        case '152, 71, 50':
            backgroundColor4(actionfunction);

            break;
        case '41, 50, 139':
            backgroundColor5(actionfunction);

            break;
        default:
            break;
    }

    //layout
    if (localStorage.udonverticalstyles) {
        const verticalStyles = localStorage.getItem("udonverticalstyles");

        switch (verticalStyles) {
            case "default":
                Defaultmenu(actionfunction);
                break;
            case "closed":
                Closedmenu(actionfunction);
                break;
            case "icontext":
                iconText(actionfunction);
                break;
            case "overlay":
                iconOverayFn(actionfunction);
                break;
            case "detached":
                DetachedFn(actionfunction);
                break;
            case "doublemenu":
                DoubletFn(actionfunction);
                break;
        }
    }

    //Theme Primary:
    if (localStorage.primaryRGB) {
        const theme = store.getState();
        actionfunction({
            ...theme,
            "colorprimaryrgb": localStorage.primaryRGB,
        });
    }

    //Theme BAckground:
    if (localStorage.darkBgRGB1) {
        const theme = store.getState();
        actionfunction({
            ...theme,
            "bodybg": localStorage.darkBgRGB1,
            "darkbg": localStorage.darkBgRGB2,
            "inputBorder": localStorage.inputBorder,
            "datathememode": "dark",
            "dataheaderstyles": "dark",
            "datamenustyles": "dark",
        });
    }

    // ThemeColor MenuColor Start
    switch (localStorage.udonMenu) {
        case 'light':
            lightMenu(actionfunction);

            break;
        case 'dark':
            darkMenu(actionfunction);

            break;
        case 'color':
            colorMenu(actionfunction);

            break;
        case 'gradient':
            gradientMenu(actionfunction);

            break;
        case 'transparent':
            transparentMenu(actionfunction);

            break;
        default:
            break;
    }

    // ThemeColor Header Colors: start
    switch (localStorage.udonHeader) {
        case 'light':
            lightHeader(actionfunction);

            break;
        case 'dark':
            darkHeader(actionfunction);

            break;
        case 'color':
            colorHeader(actionfunction);

            break;
        case 'gradient':
            gradientHeader(actionfunction);

            break;
        case 'transparent':
            transparentHeader(actionfunction);

            break;
        default:
            break;
    }

};
