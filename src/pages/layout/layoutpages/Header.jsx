import { Fragment, useEffect, useState } from "react";
import ALLImages from "../../common/arreydata/Imagedata";
import { Dropdown } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import Switcher from "./Switcher";
import store from "../../common/redux/Store";
import { connect } from "react-redux";
import { ThemeChanger } from "../../common/redux/Action";
import { useAuthContext } from "@/contexts/authContext";
import { useDnsContext } from '@/contexts/dnsContext';
import tokenService from "@/services/token.service";
import { authService } from "@/services/auth.service";

const Header = ({ ThemeChanger }) => {
  const {
    auth: { username, credits, login, loading: needProfiling },
    getProfile,
    logout,
  } = useAuthContext();
  const { loadDomains } = useDnsContext();

  //full screen function
  const [isFullScreen, setIsFullScreen] = useState(false);

  const openFullscreen = () => {
    const elem = document.documentElement;

    if (
      !document.fullscreenElement &&
      !document.webkitFullscreenElement &&
      !document.msFullscreenElement
    ) {
      requestFullscreen(elem);
    } else {
      exitFullscreen();
    }
  };

  const requestFullscreen = (elem) => {
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
    setIsFullScreen(true);
  };

  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    setIsFullScreen(false);
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement
      ) {
        setIsFullScreen(true);
      } else {
        setIsFullScreen(false);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  //Dropdown dashboard functionality
  const location = useLocation();

  useEffect(() => {
    const handleMenuItemClick = (event) => {
      const target = event.target;
      const parentDropdown = document.querySelector(
        ".dashboard-dropdown"
      )?.parentElement;
      const headerDashboardsButton = parentDropdown?.querySelector(
        ".header-dashboards-button"
      );
      if (
        target.href &&
        location.pathname === target.href &&
        headerDashboardsButton
      ) {
        headerDashboardsButton.innerHTML = `
                    ${target.innerText} Dashboard
                    <i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i>
                `;
      }
    };

    document
      .querySelectorAll(".dashboard-dropdown .dropdown-item")
      .forEach((ele) => {
        ele.addEventListener("click", handleMenuItemClick);
      });

    return () => {
      document
        .querySelectorAll(".dashboard-dropdown .dropdown-item")
        .forEach((ele) => {
          ele.removeEventListener("click", handleMenuItemClick);
        });
    };
  }, [location.pathname]);

  //Switcher functionality

  const [showSwitcher, setShowSwitcher] = useState(false);

  const handleSwitcherClick = () => {
    setShowSwitcher(true);
  };

  //Dark Model
  const ToggleDark = () => {
    const theme = store.getState();
    const isDarkMode = theme.datathememode === "dark";

    const updatedTheme = {
      ...theme,
      datathememode: isDarkMode ? "light" : "dark",
      dataheaderstyles: isDarkMode ? "light" : "dark",
      datamenustyles:
        theme.datanavlayout === "horizontal" && !isDarkMode
          ? "dark"
          : isDarkMode
          ? "light"
          : "dark",
    };

    ThemeChanger(updatedTheme);

    if (theme.datathememode === "light") {
      localStorage.setItem("udondarktheme", "dark");
      localStorage.removeItem("udonlighttheme");
    } else {
      localStorage.setItem("udonlighttheme", "light");
      localStorage.removeItem("udondarktheme");
      localStorage.removeItem("darkBgRGB1");
      localStorage.removeItem("darkBgRGB2");
      localStorage.removeItem("udonMenu");
      localStorage.removeItem("udonHeader");
    }
  };

  function menuClose() {
    const theme = store.getState();
    ThemeChanger({ ...theme, toggled: "close" });
  }

  const toggleSidebar = () => {
    const theme = store.getState();
    let sidemenuType = theme.datanavlayout;

    if (window.innerWidth <= 992) {
      ThemeChanger({ ...theme, toggled: "close" });
    }
    if (window.innerWidth >= 992) {
      if (sidemenuType === "vertical") {
        let verticalStyle = theme.dataverticalstyle;
        const navStyle = theme.datanavstyle;
        switch (verticalStyle) {
          // closed
          case "closed":
            ThemeChanger({ ...theme, datanavstyle: "" });
            if (theme.toggled === "close-menu-close") {
              ThemeChanger({ ...theme, toggled: "" });
            } else {
              ThemeChanger({ ...theme, toggled: "close-menu-close" });
            }
            break;
          // icon-overlay
          case "overlay":
            ThemeChanger({ ...theme, datanavstyle: "" });
            if (theme.toggled === "icon-overlay-close") {
              ThemeChanger({
                ...theme,
                toggled: "",
                iconOverlay: "",
                dataverticalstyle: "default",
              });
            } else {
              if (window.innerWidth >= 992) {
                ThemeChanger({
                  ...theme,
                  toggled: "icon-overlay-close",
                  iconOverlay: "",
                });
              }
            }
            break;
          // icon-text
          case "icontext":
            ThemeChanger({ ...theme, datanavstyle: "" });
            if (theme.toggled === "icon-text-close") {
              ThemeChanger({ ...theme, toggled: "" });
            } else {
              ThemeChanger({ ...theme, toggled: "icon-text-close" });
            }
            break;
          // doublemenu
          case "doublemenu":
            ThemeChanger({
              ...theme,
              datanavstyle: "",
              toggled: "double-menu-close",
            });
            if (theme.toggled !== "double-menu-close") {
              ThemeChanger({ ...theme, toggled: "double-menu-close" });
            } else {
              ThemeChanger({ ...theme, toggled: "double-menu-open" });
            }
            break;
          // detached
          case "detached":
            if (theme.toggled === "detached-close") {
              ThemeChanger({ ...theme, toggled: "", iconOverlay: "" });
            } else {
              ThemeChanger({
                ...theme,
                toggled: "detached-close",
                iconOverlay: "",
              });
            }

            break;

          // default
          case "default":
            ThemeChanger({
              ...theme,
              toggled: "icon-overlay-close",
              dataverticalstyle: "overlay",
            });
            break;
        }
        switch (navStyle) {
          case "menu-click":
            if (theme.toggled === "menu-click-closed") {
              ThemeChanger({ ...theme, toggled: "" });
            } else {
              ThemeChanger({ ...theme, toggled: "menu-click-closed" });
            }
            break;
          // icon-overlay
          case "menu-hover":
            if (theme.toggled === "menu-hover-closed") {
              ThemeChanger({ ...theme, toggled: "" });
            } else {
              ThemeChanger({ ...theme, toggled: "menu-hover-closed" });
            }
            break;
          case "icon-click":
            if (theme.toggled === "icon-click-closed") {
              ThemeChanger({ ...theme, toggled: "" });
            } else {
              ThemeChanger({ ...theme, toggled: "icon-click-closed" });
            }
            break;
          case "icon-hover":
            if (theme.toggled === "icon-hover-closed") {
              ThemeChanger({ ...theme, toggled: "" });
            } else {
              ThemeChanger({ ...theme, toggled: "icon-hover-closed" });
            }
            break;
        }
      }
    } else {
      if (theme.toggled === "close") {
        ThemeChanger({ ...theme, toggled: "open" });

        setTimeout(() => {
          if (theme.toggled == "open") {
            const overlay = document.querySelector("#responsive-overlay");

            if (overlay) {
              overlay.classList.add("active");
              overlay.addEventListener("click", () => {
                const overlay = document.querySelector("#responsive-overlay");

                if (overlay) {
                  overlay.classList.remove("active");
                  menuClose();
                }
              });
            }
          }

          window.addEventListener("resize", () => {
            if (window.screen.width >= 992) {
              const overlay = document.querySelector("#responsive-overlay");

              if (overlay) {
                overlay.classList.remove("active");
              }
            }
          });
        }, 100);
      } else {
        ThemeChanger({ ...theme, toggled: "close" });
      }
    }
  };

  useEffect(() => {
    const localLogin = tokenService.getLocalLogin();
    const token = tokenService.getLocalAccessToken();
    if (localLogin) {
      authService.processLoginSuccess(token);
    }
  }, []);

  useEffect(() => {
    if (!needProfiling) return;
    getProfile();
    loadDomains();
  }, [needProfiling]);

  return (
    <Fragment>
      <header className="app-header">
        <div className="main-header-container container-fluid">
          <div className="d-flex">
            <div className="header-content-left">
              <div className="header-element">
                <div className="horizontal-logo">
                  <Link
                    to={`${import.meta.env.BASE_URL}/dashboard`}
                    className="header-logo"
                  >
                    <img
                      src={ALLImages("logo2")}
                      alt="logo"
                      className="desktop-logo"
                    />
                    <img
                      src={ALLImages("logo5")}
                      alt="logo"
                      className="toggle-logo"
                    />
                    <img
                      src={ALLImages("logo1")}
                      alt="logo"
                      className="desktop-dark"
                    />
                    <img
                      src={ALLImages("logo4")}
                      alt="logo"
                      className="toggle-dark"
                    />
                  </Link>
                </div>
              </div>

              <div
                className="header-element mx-lg-0 mx-2"
                onClick={() => toggleSidebar()}
              >
                <Link
                  aria-label="Hide Sidebar"
                  className="sidemenu-toggle header-link animated-arrow hor-toggle horizontal-navtoggle"
                  to="#"
                >
                  <span></span>
                </Link>
              </div>
            </div>
            <div className="header-content-left"></div>
            <div className="header-content-left"></div>
          </div>

          <ul className="header-content-right">
            <li className="header-element header-theme-mode">
              <Link
                to="#"
                className="header-link layout-setting"
                onClick={() => ToggleDark()}
              >
                <span className="light-layout">
                  <i className="bi bi-moon header-link-icon"></i>
                </span>
                <span className="dark-layout">
                  <i className="bi bi-brightness-high header-link-icon"></i>
                </span>
              </Link>
            </li>
            {/* Fullscreen Button */}

            <li className="header-element header-fullscreen">
              <Link to="#" className="header-link" onClick={openFullscreen}>
                <i
                  className={`bi bi-fullscreen${
                    isFullScreen ? "-exit" : ""
                  } header-link-icon`}
                ></i>
              </Link>
            </li>

            {/* Profile Dropdown */}

            <Dropdown className="header-element" autoClose="outside">
              <Dropdown.Toggle
                as="a"
                className="header-link no-caret"
                variant=""
                id="mainHeaderProfile"
              >
                <div className="d-flex align-items-center">
                  <div className="me-sm-2 me-0">
                    <span className="avatar avatar-sm avatar-rounded text-default bg-primary">
                      {username.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div className="d-xl-block d-none lh-1">
                    <span className="fw-medium lh-1">{username}</span>
                  </div>
                </div>
              </Dropdown.Toggle>

              <Dropdown.Menu
                className="main-header-dropdown pt-0 overflow-hidden header-profile-dropdown"
                align="end"
              >
                <Dropdown.Item className="d-flex align-items-center" href="#">
                  <span className="text-bold">Your Credits:</span>{" "}
                  {credits || 0}
                </Dropdown.Item>
                <Dropdown.Item
                  className="d-flex align-items-center"
                  href={`${import.meta.env.BASE_URL}settings/update-password`}
                >
                  <i className="bi bi-lock fs-18 me-2 op-7"></i>Update Password
                </Dropdown.Item>
                <Dropdown.Item
                  className="d-flex align-items-center"
                  href="#"
                  onClick={logout}
                >
                  <i className="bi bi-box-arrow-right fs-18 me-2 op-7"></i>Log
                  Out
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <li className="header-element">
              <Link
                to="#"
                className="header-link switcher-icon"
                onClick={handleSwitcherClick}
              >
                <i className="bi bi-gear header-link-icon border-0"></i>
              </Link>
              <Switcher
                show={showSwitcher}
                onClose={() => setShowSwitcher(false)}
              />
            </li>
          </ul>
        </div>
      </header>
    </Fragment>
  );
};

const mapStateToProps = (state) => ({
  local_varaiable: state,
});

export default connect(mapStateToProps, { ThemeChanger })(Header);
