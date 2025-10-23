import React from "react";
import vitaLogo from "../assets/vita-bg.png";

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <img src={vitaLogo} alt="Vita Logo" className="vita-logo" />
        <div className="title-text">
          <h1>
            <span className="vita-main">VITA</span>{" "}
            <span className="vita-sub">HEALTH INSURANCE COMPANY</span>
        </h1>
        </div>
      </div>

      <div className="header-right">
        {}
        <div className="banner-graphic" aria-hidden />
      </div>
    </header>
  );
}

export default Header;
