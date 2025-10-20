// Header.tsx - 新提取的子组件
import React, { useState, useEffect, useCallback } from "react";
import "./Header.css"; // 假设 CSS 保持在同一位置，或调整导入路径

// 示例数据（从 Home.tsx 移动过来）
const NAV_ITEMS: { id: number; name: string; href: string }[] = [
  { id: 1, name: "Home", href: "#" },
  { id: 2, name: "Location", href: "#" },
  { id: 3, name: "About", href: "#" },
  { id: 4, name: "Explore", href: "#" },
  { id: 5, name: "Contact", href: "#" },
];

// interface HeaderProps {
// 可以添加 props，如果需要从父组件传递数据
// }

const Header = () => {
  const [isShow, setIsShow] = useState<boolean>(false);
  const [transitionMenu, setTransitionMenu] = useState<boolean>(
    window.innerWidth > 1150 ? false : true
  );
  const [blur, setBlur] = useState<boolean>(false);

  const handleClick = (a: boolean = true): void => {
    setIsShow(a);
  };

  const handleResize = useCallback(() => {
    setTransitionMenu(window.innerWidth <= 1150);
  }, []);

  const handleScroll = useCallback(() => {
    setBlur(window.scrollY > 90);
  }, []);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    // 初始设置
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleResize, handleScroll]);

  return (
    <header className={`header ${blur ? "blur-header" : ""}`} id="header">
      <nav className="nav container">
        {" "}
        {/* 注意: 原代码有 'containes'，可能是打字错误，应为 'container' */}
        <a href="#" className="nav_logo">
          <i className="ri-ancient-gate-line"></i>
          <span>Temple</span>
        </a>
        <div
          className={`nav_menu ${isShow ? "show-menu" : ""} ${
            transitionMenu ? "transitionMenu" : ""
          }`}
          id="nav-menu"
        >
          <ul className="nav_list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  className="nav_link"
                  href={item.href}
                  onClick={() => handleClick(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li></li>
          </ul>
          {/* close button */}
          <div
            className="nav_close"
            id="nav-close"
            onClick={() => handleClick(false)}
          >
            <i className="ri-close-line"></i>
          </div>
        </div>
        {/* toggle button */}
        <div
          className="nav_toggle"
          id="nav-toggle"
          onClick={() => handleClick()}
        >
          <i className="ri-apps-2-line"></i>
        </div>
      </nav>
    </header>
  );
};

export default React.memo(Header);
