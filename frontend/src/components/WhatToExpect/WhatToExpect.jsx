import style from "./WhatToExpect.module.css";
import pix from "../../assets/whattoexpectimg.png";
import PlayBtn from "../PlayBtn/PlayBtn";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faListUl,
  faComments,
  faQuoteLeft,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";

function WhatToExpect() {
  return (
    <div className={style.WhatToExpect_cotainer}>
      <div className={style.right_hand_main}>
        <div className={style.whatToExpect_first_txt}>
          <p className="textParagraph">What To Expect?</p>
          <h2 className="textParagraphBold">
            Start Your MEP Silo Journey Today <br />
            and Get These Various Features.
          </h2>
        </div>
        {/* left handside */}
        <div className={style.whatToExpect_first_img}>
          <div className={style.img_plybtn}>
            <img
              src={pix}
              alt="Aerial view of an estate"
              className={style.img_plybtn_img}
            />{" "}
            {/* changed: alt text */}
            <div className={style.WhatToExpect_PlayBtn}>
              <PlayBtn />
            </div>
          </div>
        </div>
        {/* righthandside */}
        <div className="lefHandSideDiv">
          <div className={style.whatToExpect_righthandside}>
            <div className="right_hand_side_WhatToExpect">
              <FontAwesomeIcon icon={faShieldHalved} />
              <div className="rtup">
                <h2>Guaranteed Security</h2>
                <p>Lorem ipsum dolor sit amet</p>
              </div>
            </div>
            <div className="right_hand_side_WhatToExpect">
              <FontAwesomeIcon icon={faListUl} />
              <div className="rtup">
                <h2>Open listed Properties</h2>
                <p>Lorem ipsum dolor sit amet</p>
              </div>
            </div>
            <div className="right_hand_side_WhatToExpect">
              <FontAwesomeIcon icon={faComments} />
              <div className="rtup">
                <h2>Free Consultation</h2>
                <p>Lorem ipsum dolor sit amet</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="left_hand_main_writ_container">
        <FontAwesomeIcon icon={faQuoteLeft} />
        <div className="write_up_left_hand">
          <h3>“ Facilities memorandum are modern“</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div className="fnt_aws_texts">
          <div className="fnt_aws_text">
            <FontAwesomeIcon icon={faCircleCheck} />
            <p>24 Hours Consultation</p>
          </div>
          <div className="fnt_aws_text">
            <FontAwesomeIcon icon={faCircleCheck} />
            <p>Certificated Support Team</p>
          </div>
          <div className="fnt_aws_text">
            <FontAwesomeIcon icon={faCircleCheck} />
            <p>Office Branch</p>{" "}
            {/* changed: was a duplicate of the line above */}
          </div>
          <div className="fnt_aws_text">
            <FontAwesomeIcon icon={faCircleCheck} />
            <p>Best Work System</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhatToExpect;
