import "./Home.css";
import React, { useRef } from "react";
// import { debounce } from "@/utility/debounce";
import gsap from "gsap";
import Header from "@/components/Header/Header";
import { useGSAP } from "@gsap/react";

function Home() {
  // 使用useState管理显示状态

  const imgRefs = useRef<(HTMLElement | null)[]>([]);
  const homeDataRefs = useRef<HTMLDivElement | null>(null);
  const lanternRefs = useRef<(HTMLElement | null)[]>([]);

  const addToRefs = (el: HTMLElement | null, index: number) => {
    console.log("被添加的元素：");
    console.log(el);
    console.log("元素列表：");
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
    if (el && !lanternRefs.current.includes(el)) {
      lanternRefs.current[index] = el;
    }
  };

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
      <Header></Header>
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
