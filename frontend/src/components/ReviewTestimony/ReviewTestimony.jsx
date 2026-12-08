import style from "./ReviewTestimony.module.css";
import dotSmoke from "../../assets/dot_smoke.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faStar } from "@fortawesome/free-solid-svg-icons";
import PlayBtn from "../PlayBtn/PlayBtn";
import ReviewImage_1 from "../../assets/ReviewImage_1.jpg";
import mr_JohnDoe from "../../assets/mr_JohnDoe.jpg"; // changed: you imported ReviewImage_1 twice, so use the avatar file
import mrs_JohnDoe from "../../assets/mrs_JohnDoe.jpg";
import ReviewImage_2 from "../../assets/ReviewImage_2.jpg";

function ReviewTestimony() {
  return (
    <div className={style.ReviewTestimonyContainer}>
      <div className="first_section">
        <div className="headingText">
          <p>Review & Testimony</p>
          <h3>Testimonies</h3>
        </div>
        <img src={dotSmoke} alt="Dot Smoke" />
        <p>
          See All Reviews <FontAwesomeIcon icon={faArrowRight} />{" "}
          {/* changed: typo "REviews" */}
        </p>
      </div>
      <div className="ReviewTestimonyCardDiv">
        <div className="first_imgDiv">
          <img src={ReviewImage_1} alt="Review Image 1" loading="lazy" />
          <div className="PlayBtnTest">
            <PlayBtn />
          </div>
        </div>
        <div
          className={style.JohnDoeCardWrapper}
          style={{ backgroundImage: `url(${ReviewImage_2})` }}
        >
          <div className="ReviewTestimonyCard">
            <div className="fontawesomStar">
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />{" "}
              {/* changed: the original has 5 stars */}
            </div>
            <p>
              “ MEP Silo is the future of property management. I started using
              it and managing my plaza has never been easier. ”
            </p>
            <div className="RevewTestimonyByJohnDoe">
              <img src={mr_JohnDoe} alt="Mr John Doe" />
              <h4>Mr. John Doe</h4>
              <p>Mr. John Doe</p>
            </div>
          </div>
          <div className="ReviewTestimonyCard">
            <div className="fontawesomStar">
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
            </div>
            <p>
              “Organizing customers and selling property has never felt easier,
              would recommend. ”
            </p>
            <div className="RevewTestimonyByJohnDoe">
              <img src={mrs_JohnDoe} alt="Mrs John Doe" />
              <h4>Mr. John Doe</h4>
              <p>Mr. John Doe</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewTestimony;
