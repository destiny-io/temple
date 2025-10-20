import "./Home.css";
import React, { useState, useEffect, useRef } from "react";
// import { debounce } from "@/utility/debounce";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
// 1. 定义数据类型
interface User {
  id: number; // 最好使用唯一ID作为key
  name: string;
  href: string;
}

// 示例数据
const users: User[] = [
  { id: 1, name: "Home", href: "#" },
  { id: 2, name: "Location", href: "#" },
  { id: 3, name: "About", href: "#" },
  { id: 4, name: "Explore", href: "#" },
  { id: 5, name: "Contact", href: "#" },
];

function Home() {
  // 使用useState管理显示状态

  const [isShow, setIsShow] = useState<boolean>(false);
  const [transitionMenu, setTransitionMenu] = useState<boolean>(
    window.innerWidth > 1150 ? false : true
  );
  const [blur, setBlur] = useState<boolean>(false);
  // 处理点击事件
  const handleClick = (a: boolean = true): void => {
    setIsShow(a); // 切换显示状态
  };
  const imgRefs = useRef<(HTMLElement | null)[]>([]);
  const homeDataRefs = useRef<HTMLDivElement | null>(null);
  const lanternRefs = useRef<(HTMLElement | null)[]>([]);

  const addToRefs = (el: HTMLElement | null, index: number) => {
    if (imgRefs.current.length === 6) {
      return;
    }
    console.log(el);
    console.log(imgRefs);
    if (el && !imgRefs.current.includes(el)) {
      imgRefs.current[index] = el;
    }
  };
  const addLanternToRefs = (el: HTMLElement | null, index: number) => {
    if (lanternRefs.current.length === 2) {
      return;
    }
    console.log(el);
    console.log(lanternRefs);
    console.log(homeDataRefs);
    if (el && !lanternRefs.current.includes(el)) {
      lanternRefs.current[index] = el;
    }
  };
  useEffect(() => {
    const handleResize = () => {
      // console.log(window.innerWidth);
      // console.log(transitionMenu);
      if (window.innerWidth < 1150) {
        setTransitionMenu(true);
      } else {
        setTransitionMenu(false);
      }
    };
    const handleScroll = () => {
      if (window.scrollY > 90) {
        setBlur(true);
      } else {
        setBlur(false);
      }
    };

    // 添加事件监听
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    // 清理函数：移除事件监听
    return () => {
      window.removeEventListener("resize", handleResize);
      // handleResize.cancel(); // 清理防抖函数
    };
  }, []); // 空依赖数组表示此Effect只在组件挂载和卸载时执行

  useGSAP(() => {
    gsap.from(imgRefs.current[0], {
      duration: 5,
      opacity: 0,
      x: 400,
    });
    gsap.from(imgRefs.current[1], {
      duration: 1.5,
      opacity: 0,
      y: 400,
      delay: 0.8,
      ease: "back.out(1.5)",
    });
    gsap.from(imgRefs.current[2], {
      duration: 1.5,
      opacity: 0,
      y: 400,
      delay: 0.3,
      ease: "back.out(1.5)",
    });
    gsap.from(imgRefs.current[3], {
      duration: 1.5,
      opacity: 0,
      y: 300,
      delay: 1.8,
      ease: "back.out(1.5)",
    });
    gsap.from(imgRefs.current[4], {
      duration: 1.5,
      opacity: 0,
      y: 400,
      delay: 0.5,
      ease: "back.out(1.5)",
    });
    gsap.from(imgRefs.current[5], {
      duration: 1.5,
      opacity: 0,
      y: 200,
      delay: 0.1,
      ease: "back.out(1.5)",
    });
    gsap.from(lanternRefs.current[0], {
      duration: 1.5,
      opacity: 0,
      x: 70,
      delay: 3,
      ease: "back.out(1.5)",
    });
    gsap.from(lanternRefs.current[1], {
      duration: 1.5,
      opacity: 0,
      x: -70,
      delay: 3.5,
      ease: "back.out(1.5)",
    });
    gsap.from(homeDataRefs.current, {
      duration: 1.5,
      opacity: 0,
      y: -100,
      delay: 2.5,
      ease: "back.out(1.5)",
    });
  }, []);

  return (
    <>
      <header className={`header ${blur ? "blur-header" : ""}`} id="header">
        <nav className="nav containes">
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
              {users.map((user) => (
                <li key={user.id}>
                  <a
                    className="nav_link"
                    href={user.href}
                    onClick={() => handleClick(false)}
                  >
                    {user.name}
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

          {/* taggle button */}
          <div
            className="nav_toggle"
            id="nav-toggle"
            onClick={() => handleClick()}
          >
            <i className="ri-apps-2-line"></i>
          </div>
        </nav>
      </header>
      <main className="main">
        <section className="home">
          <img
            src="/src/assets/img/img-bg.svg"
            alt="image"
            className="home_bg"
          />
          <div className="home_container container">
            <div className="home_data" ref={homeDataRefs}>
              <h1 className="home_title">
                Welcome To <br></br> Temple
              </h1>
              <p className="home_description">
                The temple is an attractive tourist place where you could visit
                and connect to the pure land of the environment, you will
                experience peace and harmony.
              </p>
              <a href="#" className="home_button">
                Explore Place
              </a>
              <img
                src="/src/assets/img/lantern-1.svg"
                ref={(el) => addLanternToRefs(el, 0)}
                alt="image"
                className="home_lantern1"
              />
              <img
                src="/src/assets/img/lantern-2.svg"
                ref={(el) => addLanternToRefs(el, 1)}
                alt="image"
                className="home_lantern2"
              />
            </div>

            <div className="home_images">
              {Array.from({ length: 6 }, (_, index) => (
                <img
                  src={`/src/assets/img/img-${index + 1}.svg`}
                  key={index}
                  ref={(el) => addToRefs(el, index)}
                  className={`home_img-${index + 1}`}
                  alt="image"
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default React.memo(Home);
