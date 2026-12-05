import style from "./PlayBtn.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faPlay } from "@fortawesome/free-solid-svg-icons";
function PlayBtn() {
  return (
    <div className={style.playbtn_container}>
      <FontAwesomeIcon icon={faPlay} className={style.playIcon} />
    </div>
  );
}
export default PlayBtn;
