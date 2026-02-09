const initialState = {
    lang: "en",
    dir: "ltr",
    datanavlayout: "vertical",
    datathememode: "light",
    dataheaderstyles: "light",
    datamenustyles: "light",
    dataverticalstyle: "default",
    stylebodybg: "",
    styledarkbg: "",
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
    inputborder: "",
    bgimg: "",
    icontext: "",
    body: {
        class: ""
    },

};

export default function reducer(state = initialState, action) {
    const { type, payload } = action;

    switch (type) {

        case "ThemeChanger":
            state = payload;
            return state;

        default:
            return state;
    }
}
