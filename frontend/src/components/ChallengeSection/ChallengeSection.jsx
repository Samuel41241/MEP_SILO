import style from "./ChallengeSection.module.css";
import { challengeSect } from "../../data/challengeSection.js";

function ChallengeSection() {
  return (
    <div className={style.challengeSection}>
      <div className={style.firstPartChallengeSection}>
        <p>The challenge</p>
        <h2>
          Managing a facility should not mean managing <br /> disconnected
          systems.
        </h2>
        <p>
          Every facility brings together physical spaces, people, financial
          obligations and shared services. When those records are <br />
          scattered, everyday decisions become harder.
        </p>
      </div>
      <div className={style.challengeSecImportedData}>
        {challengeSect.map((item) => (
          <div key={item.id}>
            <p>{item.heading}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChallengeSection;
