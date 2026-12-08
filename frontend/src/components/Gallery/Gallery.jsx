import style from "./Gallery.module.css";
import PlayBtn from "../PlayBtn/PlayBtn";
import gallery_imag_1 from "../../assets/gallery_imag_1.jpg";
import gallery_imag_2 from "../../assets/gallery_imag_2.jpg";
import gallery_imag_3 from "../../assets/gallery_imag_3.jpg";
import gallery_imag_4 from "../../assets/gallery_imag_4.jpg";
import gallery_imag_5 from "../../assets/gallery_imag_5.jpg";
import gallery_imag_6 from "../../assets/gallery_imag_6.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function Gallery() {
  return (
    <div className={style.galleryMainContainer}>
      <div className="galleryTopDiv">
        <p>Galeri ruangan apartemen terbaik</p>
        <h2>Gallery</h2>
      </div>

      <div className="galleryImagDiv">
        <div className="firstImgBtn">
          {/* moved out of writeUp_on_img: it is now the background layer */}
          <img src={gallery_imag_1} alt="gallery image 1" />
          <div className="writeUp_on_img">
            <h3>Ultra modern properties</h3>
            <p>
              "Adequate facilities are available, making <br /> your activities
              easier."
            </p>
          </div>
          <div className="galleryPlayBtnDiv">
            <PlayBtn />
          </div>
        </div>

        <div className="otherGalleryImgs">
          <img src={gallery_imag_2} alt="Gallery Images" />
          <img src={gallery_imag_3} alt="Gallery Images" />
          <img src={gallery_imag_4} alt="Gallery Images" />
          <img src={gallery_imag_5} alt="Gallery Images" />
          <img src={gallery_imag_6} alt="Gallery Images" />
        </div>
      </div>

      <p>
        MORE IMAGES{" "}
        <span>
          View Full Gallery <FontAwesomeIcon icon={faArrowRight} />
        </span>
      </p>
    </div>
  );
}

export default Gallery;
