import { Fragment } from "react";
import { Link } from "react-router-dom";

import { config } from "@/constants/config";

const Footer = () => {
  return (
    <Fragment>
      <footer className="footer mt-auto py-3 bg-white text-center">
        <div className="container">
          <span className="text-muted">
            {" "}
            Copyright © <span id="year">{new Date().getFullYear()}</span>
            <Link to="#" className="text-dark fw-medium">
              {" "}
              {config.appName}
            </Link>
            . All rights reserved
          </span>
        </div>
      </footer>
    </Fragment>
  );
};

export default Footer;
