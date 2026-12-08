import style from "./RecentDeal.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faMedal,
  faCertificate,
  faQuoteLeft,
  faShop,
  faHouse,
  faBuilding,
} from "@fortawesome/free-solid-svg-icons";

import home1 from "../../assets/john_doe_1.png";
import home2 from "../../assets/john_doe_2.jpg";
import home3 from "../../assets/john_doe_3.png";
import mpesilo_historyimg_1 from "../../assets/mpesilo_historyimg_1.png";
import mpesilo_historyimg_2 from "../../assets/mpesilo_historyimg_2.jpg";
import dot_smoke from "../../assets/dot_smoke.png";

function RecentDeal() {
  return (
    <div className={style.recentDeal_container}>
      <div className={style.fist_part}>
        {/* left div */}
        <div className="left_write-up_div">
          <h5 className={style.left_write_h5}>Lorem, ipsum.</h5>
          <h2 className={style.subtitle_h2}>
            Lorem ipsum dolor sit amet <br />
            consectetur adipisicing elit.
          </h2>
        </div>
        <div className={style.recentdeal_div}>
          <p>Recent Deals</p>
          <FontAwesomeIcon icon={faArrowRight} />
        </div>
      </div>
      <div className={style.recentDeal_second_section_image}>
        <div className={style.janedoe}>
          <FontAwesomeIcon icon={faQuoteLeft} className={style.johndoe_fw} />
          <p>
            <q>
              Lorem ipsum dolor <br />
              sit amet consectetur <br />
              adipisicing elit.
            </q>
          </p>
          <h4>Jane Doe</h4>
        </div>
        <div className={style.janedavehome}>
          <img src={home1} alt="Jane Doe 1" />
          <img src={home2} alt="Jane Doe 2" />
          <img src={home3} alt="Jane Doe 3" />
        </div>
      </div>
      {/* mep-silo History */}
      <div className={style.mep_silo_history}>
        {/* left-hand side */}
        <div className={style.mepsiloHistory_image}>
          <img src={mpesilo_historyimg_1} alt="" className={style.image_1} />
          <img src={mpesilo_historyimg_2} alt="" className={style.image_2} />
          <div className={style.satisfiedCustomers}>
            <h2 className={style.percentage}>
              99 <sup>%</sup>
            </h2>
            <p className={style.custParagraph}>
              Customer <br />
              Satisfaction
            </p>
          </div>
        </div>

        {/* right-hand side: ONE wrapper around everything */}
        <div className={style.right_hand_wrapper}>
          <div className={style.first_part}>
            <p className="">MEP Silo History</p>
            <img src={dot_smoke} alt="" />
          </div>

          <div className={style.second_part_writeup}>
            <h2>
              Lorem ipsum dolor sit amet, <br />
              consectetur adipiscing elit,
            </h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do{" "}
              <br />
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className={style.mini_text_wrapper}>
            <div className={style.write_awesome}>
              <FontAwesomeIcon icon={faMedal} />
              <p>No.1, Lorem Ipsum has been the industry's standard</p>
            </div>
            <div className={style.write_awesome}>
              <FontAwesomeIcon icon={faCertificate} />
              <p>
                Lorem Ipsum has been the industry's standard dummy <br /> text
                ever since the 1500s.
              </p>
            </div>
          </div>

          <button className="primary_btn_green">LOGIN</button>
        </div>
      </div>

      {/* SelectType */}
      <div className={style.selectType}>
        <div className={style.first_selectType_writeUp}>
          <p className={style.seletType_first_para}>
            What TYPE OF FACILITY DO YOU HAVE
          </p>
          <h3>Select Type</h3>
        </div>
        <div class={style.selectTyperCards}>
          <div className={style.selecTypeCard}>
            <FontAwesomeIcon
              icon={faShop}
              className={style.selectTypeCard_Type_Awesome}
            />
            <h3 className={style.selectTypeCard_h3}>Market</h3>
            <p className={style.seletType_first_para}>
              Set up your shops today and begin
            </p>
            <button className="primary_btn_green">
              Get Started <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
          <div className={style.selecTypeCard}>
            <FontAwesomeIcon
              icon={faHouse}
              className={style.selectTypeCard_Type_Awesome}
            />
            <h3 className={style.selectTypeCard_h3}>Estate</h3>
            <p className={style.seletType_first_para}>
              Set up your plots today and begin
            </p>
            <button className="primary_btn_green">
              Get Started <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
          <div className={style.selecTypeCard}>
            <FontAwesomeIcon
              icon={faBuilding}
              className={style.selectTypeCard_Type_Awesome}
            />
            <h3 className={style.selectTypeCard_h3}>Plaza</h3>
            <p className={style.seletType_first_para}>
              Set up your suites today and begin
            </p>
            <button className="primary_btn_green">
              Get Started <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecentDeal;
