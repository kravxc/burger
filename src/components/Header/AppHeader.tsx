import "./header.css";
import { Hamburger, List, User, Donut } from "lucide-react";

const AppHeader = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">
            <Donut></Donut>
          </div>
          <span className="logo-text">Stellar Burgers</span>
        </div>

        <nav className="nav-links">
          <div className="nav-link active">
            <Hamburger></Hamburger>
            <span>Конструктор</span>
          </div>
          <div className="nav-link">
            <List></List>
            <span>Лента заказов</span>
          </div>
        </nav>

        <div className="header-actions">
          <div className="user-avatar">
            <User></User>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
