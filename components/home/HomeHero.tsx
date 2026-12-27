// Homepage hero, ported from mu-new-theme-next
// (components/legacy/views/EvalView.jsx, .homeHeroSection and the campus film
// card; styles from public/assets/css/home.css, components.css, newmains.css).
import CampusFilm from "./CampusFilm";

const HERO_DESKTOP = "https://images.mastersunion.link/uploads/24122025/v1/Group1171280098.webp";
const HERO_MOBILE = "https://images.mastersunion.link/uploads/24122025/v1/Frame1321317322.webp";
const YEARBOOK_URL = "https://cdn.unionstack.in/uploads/10102026/v1/Masters_Union_University_Prospectus.pdf";

function DownloadIcon() {
  return (
    <svg className="home-hero__btn-icon" width="19" height="20" viewBox="0 0 19 20" fill="none" aria-hidden="true">
      <path className="home-hero__btn-arrow" d="M9.07992 11.6076C9.13506 11.6628 9.20055 11.7066 9.27263 11.7365C9.34471 11.7663 9.42197 11.7817 9.5 11.7817C9.57803 11.7817 9.65529 11.7663 9.72737 11.7365C9.79945 11.7066 9.86494 11.6628 9.92008 11.6076L12.8888 8.63883C12.944 8.58366 12.9878 8.51817 13.0176 8.44609C13.0475 8.37402 13.0628 8.29677 13.0628 8.21875C13.0628 8.14073 13.0475 8.06348 13.0176 7.99141C12.9878 7.91933 12.944 7.85384 12.8888 7.79867C12.8337 7.74351 12.7682 7.69975 12.6961 7.66989C12.624 7.64004 12.5468 7.62467 12.4688 7.62467C12.3907 7.62467 12.3135 7.64004 12.2414 7.66989C12.1693 7.69975 12.1038 7.74351 12.0487 7.79867L10.0938 9.75434V2.875C10.0938 2.71753 10.0312 2.56651 9.91985 2.45516C9.8085 2.34381 9.65747 2.28125 9.5 2.28125C9.34253 2.28125 9.19151 2.34381 9.08016 2.45516C8.96881 2.56651 8.90625 2.71753 8.90625 2.875V9.75434L6.95133 7.79867C6.83992 7.68726 6.68881 7.62467 6.53125 7.62467C6.37369 7.62467 6.22258 7.68726 6.11117 7.79867C5.99976 7.91008 5.93717 8.06119 5.93717 8.21875C5.93717 8.37631 5.99976 8.52742 6.11117 8.63883L9.07992 11.6076Z" fill="#090909" />
      <path d="M16.625 11.1875V15.9375C16.625 16.095 16.5624 16.246 16.4511 16.3573C16.3397 16.4687 16.1887 16.5312 16.0312 16.5312H2.96875C2.81128 16.5312 2.66026 16.4687 2.54891 16.3573C2.43756 16.246 2.375 16.095 2.375 15.9375V11.1875C2.375 11.03 2.43756 10.879 2.54891 10.7677C2.66026 10.6563 2.81128 10.5938 2.96875 10.5938C3.12622 10.5938 3.27724 10.6563 3.38859 10.7677C3.49994 10.879 3.5625 11.03 3.5625 11.1875V15.3438H15.4375V11.1875C15.4375 11.03 15.5001 10.879 15.6114 10.7677C15.7228 10.6563 15.8738 10.5938 16.0312 10.5938C16.1887 10.5938 16.3397 10.6563 16.4511 10.7677C16.5624 10.879 16.625 11.03 16.625 11.1875Z" fill="#090909" />
    </svg>
  );
}

export default function HomeHero() {
  return (
    <div className="home-hero-boundary">
      <section id="hero" className="home-hero">
        <div className="home-hero__media">
          {/* The photo's sky is cut away in CSS (clip-path on the image) and a pale
              pastel wash shows in its place. The sky is light, so the header keeps
              its light style here (no data-header-tone); the black film band
              below sets the dark tone itself, in CampusFilm. */}
          <div className="home-hero__sky" />
          {/* Art-directed photo: the phone layout (<=768px) gets its own portrait crop. */}
          <picture className="home-hero__picture">
            <source media="(max-width: 768px)" srcSet={HERO_MOBILE} width={780} height={1440} />
            <img
              className="home-hero__image"
              src={HERO_DESKTOP}
              width={2880}
              height={1240}
              fetchPriority="high"
              alt=""
            />
          </picture>
          <div className="home-hero__shade" />
        </div>
        <div className="home-hero__container">
          <div className="home-hero__overlay">
            <div className="home-hero__content">
              <h1 className="home-hero__title">
                Learn <br />
                <span className="home-hero__by">by</span>{" "}
                <span className="home-hero__accent">Doing</span>
              </h1>
              <div className="home-hero__actions">
                <a href={YEARBOOK_URL} target="_blank" rel="noopener noreferrer" className="home-hero__btn">
                  Download Yearbook
                  <DownloadIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CampusFilm />
    </div>
  );
}
