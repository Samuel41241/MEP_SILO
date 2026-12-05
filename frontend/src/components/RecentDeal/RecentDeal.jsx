import style from "./RecentDeal.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import home1 from "../../assets/john_doe_1.png";
import home2 from "../../assets/john_doe_2.jpg";
import home3 from "../../assets/john_doe_3.png";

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
    </div>
  );
}

export default RecentDeal;
