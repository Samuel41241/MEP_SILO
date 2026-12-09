import style from "./AboutUndersMep.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import aboutunderstImage_1 from "../../assets/aboutunderstImage_1.jpg";
import aboutunderstImage_2 from "../../assets/aboutunderstImage_2.jpg";
import dot_smoke from "../../assets/dot_smoke.png";

function RecentDeal() {
  return (
    <div className={style.recentDeal_container}>
      {/* mep-silo History */}
      <div className={style.mep_silo_history}>
        {/* left-hand side */}
        <div className={style.mepsiloHistory_image}>
          <img src={aboutunderstImage_1} alt="" className={style.image_1} />
          <img src={aboutunderstImage_2} alt="" className={style.image_2} />
          <div className={style.satisfiedCustomers}>
            <p className={style.custParagraph}>
              Where commerce meets community.
            </p>
          </div>
        </div>

        {/* right-hand side: ONE wrapper around everything */}
        <div className={style.right_hand_wrapper}>
          <div className={style.first_part}>
            <p className="">Understanding MEP Silo</p>
            <img src={dot_smoke} alt="" />
          </div>

          <div className={style.second_part_writeup}>
            <h2>
              One platform for the spaces people <br /> depend on.
            </h2>
            <p>
              MEP Silo is an infrastructure management platform designed for
              markets, estates and plazas. Developed by Stable Shield Solutions,
              it brings facility owners, managers, occupants and businesses
              together in one digital environment. MEP stands for Markets,
              Estates and Plazas. Although each has a different layout and
              purpose, all need accurate inventory, clear allocations, financial
              records and coordinated services. MEP Silo brings these
              responsibilities together while adapting to the structure of each
              facility.
            </p>
          </div>
          <div className={style.recentdeal_div}>
            <p>Recent Deals</p>
            <FontAwesomeIcon icon={faArrowRight} />
          </div>
        </div>
      </div>

      {/* SelectType */}
    </div>
  );
}

export default RecentDeal;
