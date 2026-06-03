import React, { useState, useCallback, useEffect, useRef } from 'react'
import Head from 'next/head'
import SiteMenu from '../components/SiteMenu'
import WidgetRail from '../components/WidgetRail'
import ProblemStatement from '../components/ProblemStatement'

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [viewportScale, setViewportScale] = useState(1)
  const menuDialogRef = useRef(null)

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  const openMenu = useCallback(() => {
    const dialog = menuDialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
    setMenuOpen(true)
  }, [])
  const getSectionScrollTop = useCallback((el) => {
    if (!el) return 0
    return window.scrollY + el.getBoundingClientRect().top
  }, [])

  const scrollToSection = useCallback(
    (event, href) => {
      if (event) event.preventDefault()
      const el = document.querySelector(href)
      if (el) {
        window.scrollTo({
          top: getSectionScrollTop(el),
          behavior: 'smooth',
        })
      }
    },
    [getSectionScrollTop]
  )

  useEffect(() => {
    const updateScale = () => {
      const w = document.documentElement.clientWidth
      setViewportScale(w / 1440)
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  return (
    <>
      <Head>
        <title>UPLIFT — Pop off.</title>
        <meta property="og:title" content="UPLIFT" />
        <meta
          name="description"
          content="We recycle party balloons to make products."
        />
      </Head>
      <SiteMenu
        ref={menuDialogRef}
        open={menuOpen}
        onClose={closeMenu}
        getScrollTop={getSectionScrollTop}
      />
      <button
        type="button"
        className="home-thq-menu-btn home-thq-menu-btn-fixed"
        aria-label="Open navigation menu"
        aria-expanded={menuOpen}
        aria-controls="site-nav-dialog"
        onClick={openMenu}
      >
        <img
          src="/menu2028-2cc.svg"
          alt=""
          className="home-thq-menu-elm"
          draggable={false}
        />
      </button>
      <div className="home-container1">
        <div
          className="home-thq-home-elm"
          style={{ '--viewport-scale': viewportScale }}
        >
          <div className="home-viewport-wrap">
            <div
              id="uplift-canvas"
              className="home-thq-desktop-elm"
            >
            <div id="home" className="home-thq-landingpage-elm">
              <img
                src="/frontimage2028-umn-1500h.png"
                alt="FRONTIMAGE2028"
                className="home-thq-frontimage-elm"
              />
              <span className="home-thq-text-elm28">pop off.</span>
              <span className="home-thq-text-elm29">UPLIFT</span>
              <div className="home-thq-ballmask-elm" aria-hidden="true">
                <img
                  src="/frontimage2028-umn-1500h.png"
                  alt=""
                  className="home-thq-ballmask-photo"
                />
              </div>
            </div>
            <div id="footer" className="home-thq-footer1-elm">
              <div className="home-thq-container-elm">
                <div className="home-thq-content-elm">
                  <div className="home-thq-text-elm10">
                    <div className="home-thq-company-elm">
                      <span className="home-thq-text-elm11">UPLIFT.</span>
                    </div>
                    <span className="home-thq-text-elm12">
                      We recycle party balloons to make products.
                    </span>
                  </div>
                  <div className="home-thq-sociallinks-elm">
                    <img
                      src="/sociallink12028-6wef.svg"
                      alt="Sociallink12028"
                      className="home-thq-sociallink1-elm"
                    />
                    <img
                      src="/sociallink22028-67pg.svg"
                      alt="Sociallink22028"
                      className="home-thq-sociallink2-elm"
                    />
                    <img
                      src="/sociallink32028-7os.svg"
                      alt="Sociallink32028"
                      className="home-thq-sociallink3-elm"
                    />
                  </div>
                </div>
                <div className="home-thq-nav-elm">
                  <div className="home-thq-column1-elm">
                    <div className="home-thq-header-elm1">
                      <span className="home-thq-text-elm13">Features</span>
                    </div>
                    <span className="home-thq-text-elm14">Core features</span>
                    <span className="home-thq-text-elm15">Pro experience</span>
                    <span className="home-thq-text-elm16">Integrations</span>
                  </div>
                  <div className="home-thq-column2-elm">
                    <div className="home-thq-header-elm2">
                      <span className="home-thq-text-elm17">INFORMATION</span>
                    </div>
                    <span className="home-thq-text-elm18">
                      address- Paschimi Marg, Vasant Vihar, New Delhi - 110057
                    </span>
                  </div>
                  <div className="home-thq-column3-elm">
                    <div className="home-thq-header-elm3">
                      <span className="home-thq-text-elm19">Support</span>
                    </div>
                    <span className="home-thq-text-elm20">Contact</span>
                    <span className="home-thq-text-elm21">
                      <span>+91 8851587068</span>
                      <br></br>
                      <span>
                        +91
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                      <br></br>
                      <span>+91 +91</span>
                    </span>
                    <span className="home-thq-text-elm25">
                      <span>email id-</span>
                      <br></br>
                      <span>uplift@gmail.com</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div id="relax" className="home-thq-stressball-elm1">
              <img
                src="/stressball2028-bfh-1500h.png"
                alt="stressball2028"
                className="home-thq-stressball-elm2"
              />
              <span className="home-thq-text-elm30">RELAX.</span>
              <div className="home-thq-stressballmask-elm" aria-hidden="true">
                <img
                  src="/stressball2028-bfh-1500h.png"
                  alt=""
                  className="home-thq-stressballmask-photo"
                />
              </div>
            </div>
            <div className="home-thq-sidebar-elm" aria-label="Quick navigation">
              <div className="home-thq-sidebar-marquee">
                <WidgetRail scrollToSection={scrollToSection} />
                <WidgetRail scrollToSection={scrollToSection} duplicate />
              </div>
            </div>
            <div id="shop" className="home-thq-shopnowpage-elm">
              <img
                src="/rectangle72028-ez1h-1500w.png"
                alt="Rectangle72028"
                className="home-thq-rectangle7-elm"
              />
              <span className="home-thq-text-elm34">SHOP NOW.</span>
              <div className="home-thq-pricingcards1-elm">
                <div className="home-thq-card1-elm">
                  <div className="home-thq-header-elm4">
                    <span className="home-thq-text-elm35">TENNIS BALLS</span>
                    <span className="home-thq-text-elm36">
                      OUR ATHELTES/GULLY CRICKETERS
                    </span>
                  </div>
                  <img
                    src="/rectangle82028-6d0m-600h.png"
                    alt="Rectangle82028"
                    className="home-thq-rectangle8-elm1"
                  />
                  <span className="home-thq-text-elm37">
                    <span>1 BALL- ₹80</span>
                    <br></br>
                    <span>
                      PACK OF 3-₹200
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </div>
                <div className="home-thq-card2-elm">
                  <div className="home-thq-plan-elm">
                    <span className="home-thq-text-elm40">STRESSBALLS</span>
                    <span className="home-thq-text-elm41">
                      MENTAL RELAXATION
                    </span>
                  </div>
                  <img
                    src="/rectangle82028-mmgy-600h.png"
                    alt="Stress ball product"
                    className="home-thq-rectangle8-elm2"
                  />
                  <span className="home-thq-text-elm42">
                    <span>1 BALL- ₹80</span>
                    <br></br>
                    <span>
                      PACK OF 3-₹200
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <ProblemStatement />
            <div id="team" className="home-thq-meettheteam-elm">
              <img
                src="/rectangle112028-7o9cd-1500w.png"
                alt="Rectangle112028"
                className="home-thq-rectangle11-elm"
              />
              <img
                src="/ellipse52028-jh66-300h.png"
                alt="Ellipse52028"
                className="home-thq-ellipse5-elm"
              />
              <img
                src="/ellipse62028-8aq-300h.png"
                alt="Ellipse62028"
                className="home-thq-ellipse6-elm"
              />
              <img
                src="/ellipse72028-528.svg"
                alt="Ellipse72028"
                className="home-thq-ellipse7-elm"
              />
              <span className="home-thq-text-elm59">MR. C?0</span>
              <span className="home-thq-text-elm60">MR. C?0</span>
              <span className="home-thq-text-elm61">MR. C?0</span>
              <span className="home-thq-text-elm62">MR. C?0</span>
              <span className="home-thq-text-elm63">
                blah blah blah
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <span className="home-thq-text-elm64">
                blah blah blah
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <span className="home-thq-text-elm65">
                blah blah blah
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <span className="home-thq-text-elm66">
                blah blah blah
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <img
                src="/ellipse32028-jjdl-300h.png"
                alt="Ellipse32028"
                className="home-thq-ellipse3-elm"
              />
              <img
                src="/img6307removebgpreview12028-6ccq-400h.png"
                alt="IMG6307removebgpreview12028"
                className="home-thq-img6307removebgpreview1-elm"
              />
            </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .home-container1 {
            width: 100%;
            min-height: 100vh;
            overflow-x: hidden;
            overflow-y: visible;
            background-color: #ffffff;
          }
          .home-thq-home-elm {
            width: calc(1440px * var(--viewport-scale, 1));
            max-width: 100vw;
            min-height: calc(7136px * var(--viewport-scale, 1));
            margin: 0 auto;
            display: block;
            overflow: hidden;
            position: relative;
            background-color: #ffffff;
          }
          .home-viewport-wrap {
            width: 100%;
            height: calc(7136px * var(--viewport-scale, 1));
            margin: 0;
            padding: 0;
            overflow: hidden;
            position: relative;
          }
          .home-thq-desktop-elm {
            top: 0;
            left: 0;
            width: 1440px;
            height: 7136px;
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-shrink: 0;
            background-color: #ffffff;
            transform: scale(var(--viewport-scale, 1));
            transform-origin: top left;
            will-change: transform;
          }
          .home-thq-footer1-elm {
            gap: 96px;
            top: 6486px;
            left: 0px;
            width: 1440px;
            display: flex;
            padding: 0 64px 120px;
            overflow: hidden;
            position: absolute;
            align-self: stretch;
            align-items: center;
            flex-shrink: 0;
            justify-content: center;
          }
          .home-thq-container-elm {
            gap: 120px;
            display: flex;
            padding: 80px 0;
            flex-grow: 1;
            align-items: flex-start;
            border-color: rgba(0, 0, 0, 0.10000000149011612);
            border-style: solid;
            border-width: 1px 0 0;
          }
          .home-thq-content-elm {
            gap: 56px;
            width: 154px;
            display: flex;
            flex-grow: 1;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
          }
          .home-thq-text-elm10 {
            gap: 8px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-company-elm {
            gap: 8px;
            width: 100px;
            display: flex;
            align-items: center;
            flex-shrink: 0;
          }
          .home-thq-text-elm11 {
            color: rgba(0, 0, 0, 1);
            height: auto;
            flex-grow: 1;
            font-size: 24px;
            font-style: Semi Bold;
            text-align: center;
            font-family: Inter;
            font-weight: 700;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm12 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 16px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-sociallinks-elm {
            gap: 24px;
            display: flex;
            align-items: center;
          }
          .home-thq-sociallink1-elm {
            width: 24px;
            height: 24px;
          }
          .home-thq-sociallink2-elm {
            width: 24px;
            height: 24px;
          }
          .home-thq-sociallink3-elm {
            width: 24px;
            height: 24px;
          }
          .home-thq-nav-elm {
            gap: 40px;
            display: flex;
            align-items: flex-start;
          }
          .home-thq-column1-elm {
            gap: 8px;
            width: 130px;
            display: flex;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .home-thq-header-elm1 {
            display: flex;
            padding: 0 0 16px;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .home-thq-text-elm13 {
            color: rgba(0, 0, 0, 1);
            height: auto;
            font-size: 16px;
            font-style: Semi Bold;
            text-align: left;
            font-family: Inter;
            font-weight: 700;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm14 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 16px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm15 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 16px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm16 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 16px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-column2-elm {
            gap: 8px;
            width: 130px;
            display: flex;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .home-thq-header-elm2 {
            display: flex;
            padding: 0 0 16px;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .home-thq-text-elm17 {
            color: rgba(0, 0, 0, 1);
            height: auto;
            font-size: 16px;
            font-style: Semi Bold;
            text-align: left;
            font-family: Inter;
            font-weight: 700;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm18 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 16px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-column3-elm {
            gap: 8px;
            width: 130px;
            display: flex;
            align-items: flex-start;
            flex-shrink: 0;
            flex-direction: column;
            justify-content: center;
          }
          .home-thq-header-elm3 {
            display: flex;
            padding: 0 0 16px;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .home-thq-text-elm19 {
            color: rgba(0, 0, 0, 1);
            height: auto;
            font-size: 16px;
            font-style: Semi Bold;
            text-align: left;
            font-family: Inter;
            font-weight: 700;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm20 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 16px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm21 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 16px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm25 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 16px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-landingpage-elm {
            top: 0px;
            left: 0px;
            width: 1440px;
            height: 1440px;
            display: flex;
            position: absolute;
            align-items: flex-start;
            flex-shrink: 1;
          }
          .home-thq-frontimage-elm {
            top: 0px;
            left: 0px;
            width: 1440px;
            height: 1440px;
            position: absolute;
            object-fit: cover;
          }
          .home-thq-text-elm28 {
            top: 264px;
            left: 110px;
            color: rgba(255, 255, 255, 1);
            width: 1220px;
            height: auto;
            position: absolute;
            font-size: 205.14341735839844px;
            font-style: Regular;
            text-align: center;
            font-family: Sekuya;
            font-weight: 400;
            line-height: normal;
            font-stretch: normal;
            text-decoration: none;
            z-index: 3;
            pointer-events: none;
          }
          .home-thq-text-elm29 {
            top: 0;
            left: 424px;
            color: rgba(255, 255, 255, 1);
            width: 566px;
            height: auto;
            position: absolute;
            font-size: 64px;
            font-style: Regular;
            text-align: center;
            font-family: Six Caps;
            font-weight: 400;
            line-height: normal;
            font-stretch: normal;
            text-decoration: none;
            z-index: 3;
          }
          .home-thq-ballmask-elm {
            top: 201px;
            left: 584px;
            width: 183px;
            height: 179px;
            position: absolute;
            border-radius: 50%;
            overflow: hidden;
            z-index: 6;
            pointer-events: none;
          }
          .home-thq-ballmask-photo {
            position: absolute;
            width: 1440px;
            height: 1440px;
            max-width: none;
            left: -584px;
            top: -202px;
          }
          .home-thq-menu-btn .home-thq-menu-elm {
            width: 58px;
            height: 58px;
            display: block;
            position: relative;
            top: auto;
            left: auto;
          }
          .home-thq-stressball-elm1 {
            top: 1440px;
            left: 0;
            width: 1440px;
            height: 1426px;
            display: flex;
            position: absolute;
            align-items: flex-start;
            flex-shrink: 1;
            overflow: hidden;
          }
          .home-thq-stressball-elm2 {
            top: 0;
            left: 0;
            width: 1440px;
            height: 1426px;
            position: absolute;
            object-fit: cover;
          }
          .home-thq-text-elm30 {
            top: 80px;
            left: 61px;
            color: rgba(0, 0, 0, 1);
            width: 1440px;
            height: auto;
            position: absolute;
            font-size: 842.1947631835938px;
            font-style: Regular;
            text-align: center;
            font-family: Jomhuria;
            font-weight: 400;
            line-height: 0.82;
            font-stretch: normal;
            text-decoration: none;
            z-index: 2;
            pointer-events: none;
          }
          .home-thq-stressballmask-elm {
            top: 626px;
            left: 378px;
            width: 685px;
            height: 699px;
            position: absolute;
            border-radius: 50%;
            overflow: hidden;
            z-index: 4;
            pointer-events: none;
          }
          .home-thq-stressballmask-photo {
            position: absolute;
            width: 1440px;
            height: 1426px;
            max-width: none;
            left: -378px;
            top: -626px;
            object-fit: cover;
          }
          .home-thq-shopnowpage-elm {
            top: 4112px;
            left: 0;
            width: 1440px;
            height: 1080px;
            display: flex;
            position: absolute;
            align-items: flex-start;
            flex-shrink: 1;
            overflow: hidden;
          }
          .home-thq-rectangle7-elm {
            top: 0;
            left: 0;
            width: 1440px;
            height: 1080px;
            position: absolute;
            object-fit: cover;
          }
          .home-thq-text-elm34 {
            top: 19px;
            left: 57px;
            color: rgba(0, 0, 0, 1);
            width: 486px;
            height: auto;
            position: absolute;
            font-size: 90.94659423828125px;
            font-style: Regular;
            text-align: center;
            font-family: Ancizar Serif;
            font-weight: 400;
            line-height: 145.00000476837158%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-pricingcards1-elm {
            gap: 37.107112884521484px;
            top: 157px;
            left: 0px;
            display: flex;
            padding: 0 74.21422576904297px 139.15167236328125px;
            position: absolute;
            align-self: stretch;
            align-items: flex-start;
            flex-shrink: 0;
          }
          .home-thq-card1-elm {
            gap: 46.576087951660156px;
            width: 652.4496459960938px;
            display: flex;
            padding: 37.107112884521484px 27.830333709716797px
              32.085750579833984px;
            overflow: hidden;
            flex-grow: 1;
            box-shadow: 0px 0px 5.102228164672852px 0px
              rgba(0, 0, 0, 0.05999999865889549);
            align-items: flex-start;
            flex-shrink: 0;
            border-color: rgba(0, 0, 0, 0.10000000149011612);
            border-style: solid;
            border-width: 0.5797986388206482px;
            border-radius: 18.553556442260742px;
            flex-direction: column;
            background-color: rgba(255, 255, 255, 1);
          }
          .home-thq-header-elm4 {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-text-elm35 {
            color: rgba(0, 0, 0, 1);
            height: auto;
            font-size: 23.191944122314453px;
            align-self: stretch;
            font-style: Semi Bold;
            text-align: left;
            font-family: Inter;
            font-weight: 700;
            line-height: 139.9999976158142%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm36 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 20.87274932861328px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 139.9999976158142%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-rectangle8-elm1 {
            width: 593px;
            height: 528px;
            object-fit: cover;
            border-radius: 16px;
          }
          .home-thq-text-elm37 {
            color: rgba(0, 0, 0, 1);
            width: 596px;
            height: auto;
            font-size: 66.24154663085938px;
            font-style: Regular;
            text-align: left;
            font-family: Inter;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-card2-elm {
            gap: 46.576087951660156px;
            width: 652.4496459960938px;
            display: flex;
            padding: 37.107112884521484px 27.830333709716797px
              27.830333709716797px;
            overflow: hidden;
            flex-grow: 1;
            box-shadow: 0px 0px 5.102228164672852px 0px
              rgba(0, 0, 0, 0.05999999865889549);
            align-items: flex-start;
            flex-shrink: 0;
            border-color: rgba(0, 0, 0, 0.10000000149011612);
            border-style: solid;
            border-width: 0.5797986388206482px;
            border-radius: 18.553556442260742px;
            flex-direction: column;
            background-color: rgba(255, 255, 255, 1);
          }
          .home-thq-plan-elm {
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-thq-text-elm40 {
            color: rgba(0, 0, 0, 1);
            height: auto;
            font-size: 23.191944122314453px;
            align-self: stretch;
            font-style: Semi Bold;
            text-align: left;
            font-family: Inter;
            font-weight: 700;
            line-height: 139.9999976158142%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm41 {
            color: rgba(0, 0, 0, 0.550000011920929);
            height: auto;
            font-size: 20.87274932861328px;
            align-self: stretch;
            font-style: Medium;
            text-align: left;
            font-family: Inter;
            font-weight: 500;
            line-height: 139.9999976158142%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-rectangle8-elm2 {
            width: 593px;
            height: 528px;
            object-fit: cover;
            border-radius: 16px;
          }
          .home-thq-text-elm42 {
            color: rgba(0, 0, 0, 1);
            width: 596px;
            height: auto;
            font-size: 66.24154663085938px;
            font-style: Regular;
            text-align: left;
            font-family: Inter;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-meettheteam-elm {
            top: 5186px;
            left: 0px;
            width: 1440px;
            height: 1210px;
            display: flex;
            position: absolute;
            align-items: flex-start;
            flex-shrink: 1;
          }
          .home-thq-rectangle11-elm {
            top: 14px;
            left: 0px;
            width: 1440px;
            height: 1196px;
            position: absolute;
            object-fit: cover;
          }
          .home-thq-ellipse5-elm {
            top: 654px;
            left: 77px;
            width: 250px;
            height: 250px;
            position: absolute;
          }
          .home-thq-ellipse6-elm {
            top: 904px;
            left: 1110px;
            width: 250px;
            height: 250px;
            position: absolute;
          }
          .home-thq-ellipse7-elm {
            top: 375px;
            left: 1110px;
            width: 250px;
            height: 250px;
            position: absolute;
          }
          .home-thq-text-elm59 {
            top: 125px;
            left: 326px;
            color: rgba(255, 255, 255, 1);
            height: auto;
            position: absolute;
            font-size: 40px;
            font-style: Regular;
            text-align: left;
            font-family: Jockey One;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm60 {
            top: 408px;
            left: 977px;
            color: rgba(255, 255, 255, 1);
            height: auto;
            position: absolute;
            font-size: 40px;
            font-style: Regular;
            text-align: left;
            font-family: Jockey One;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm61 {
            top: 654px;
            left: 327px;
            color: rgba(255, 255, 255, 1);
            height: auto;
            position: absolute;
            font-size: 40px;
            font-style: Regular;
            text-align: left;
            font-family: Jockey One;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm62 {
            top: 904px;
            left: 977px;
            color: rgba(255, 255, 255, 1);
            height: auto;
            position: absolute;
            font-size: 40px;
            font-style: Regular;
            text-align: left;
            font-family: Jockey One;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm63 {
            top: 168px;
            left: 326px;
            color: rgba(255, 255, 255, 1);
            height: auto;
            position: absolute;
            font-size: 40px;
            font-style: Regular;
            text-align: left;
            font-family: Jockey One;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm64 {
            top: 443px;
            left: 886px;
            color: rgba(255, 255, 255, 1);
            height: auto;
            position: absolute;
            font-size: 40px;
            font-style: Regular;
            text-align: left;
            font-family: Jockey One;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm65 {
            top: 697px;
            left: 327px;
            color: rgba(255, 255, 255, 1);
            height: auto;
            position: absolute;
            font-size: 40px;
            font-style: Regular;
            text-align: left;
            font-family: Jockey One;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-text-elm66 {
            top: 939px;
            left: 886px;
            color: rgba(255, 255, 255, 1);
            height: auto;
            position: absolute;
            font-size: 40px;
            font-style: Regular;
            text-align: left;
            font-family: Jockey One;
            font-weight: 400;
            line-height: 76.99999809265137%;
            font-stretch: normal;
            text-decoration: none;
          }
          .home-thq-ellipse3-elm {
            top: 129px;
            left: 63px;
            width: 250px;
            height: 250px;
            position: absolute;
          }
          .home-thq-img6307removebgpreview1-elm {
            top: 20px;
            left: 40px;
            width: 340px;
            height: 420px;
            position: absolute;
            object-fit: contain;
            object-position: center center;
          }
        `}
      </style>
    </>
  )
}

export default Home
