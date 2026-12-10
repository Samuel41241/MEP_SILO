// OnboardingBanner.jsx
import style from "./OnboardingBanner.module.css";

function OnboardingBanner({ progress = 30, onUpdate }) {
  return (
    <section className={style.banner}>
      <div className={style.text}>
        <span className={style.tag}>Onboarding setup</span>
        <h2>Complete Your Estate Setup</h2>
        <p>Add your streets and properties to your estate</p>
        <div className={style.track}>
          <div className={style.fill} style={{ width: `${progress}%` }} />
        </div>
      </div>
      <button type="button" className={style.btn} onClick={onUpdate}>
        Update
      </button>
    </section>
  );
}

export default OnboardingBanner;
