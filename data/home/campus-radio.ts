// "Campus Radio", content from mastersunion.org #campus-radio: the five
// episodes it shows, with the copy as on the live cards. YouTube ids come from
// the v1.3 branch (components/home/CampusRadio.tsx). Posters are copied into
// public/assets/campus-radio/.

export const CAMPUS_RADIO_URL = "https://mastersunion.org/campus-radio";

export type RadioEpisode = {
  company: string;
  name: string;
  role: string;
  title: string;
  poster: string;
  youtubeId: string;
};

export const RADIO_EPISODES: RadioEpisode[] = [
  {
    company: "Google Cloud India",
    name: "Bikram Singh Bedi",
    role: "Vice President & MD",
    title: "What Google Is Really Worried About Beyond AI",
    poster: "/assets/campus-radio/bikram-singh-bedi.jpg",
    youtubeId: "x2cTqBhJ-gw",
  },
  {
    company: "Reebok",
    name: "Joe Foster",
    role: "Founder",
    title: "How He Beat Adidas and Nike Without Competing",
    poster: "/assets/campus-radio/joe-foster.jpg",
    youtubeId: "FTPnf8jWz3E",
  },
  {
    company: "NITI Aayog",
    name: "Amitabh Kant",
    role: "Ex-CEO",
    title: "What's the Next Billion-Dollar Business Opportunity in India?",
    poster: "/assets/campus-radio/amitabh-kant.jpg",
    youtubeId: "v4_2w_p_bGo",
  },
  {
    company: "Tata Starbucks",
    name: "Sushant Dash",
    role: "CEO",
    title: "How to Build a Billion-Dollar Coffee Business",
    poster: "/assets/campus-radio/sushant-dash.jpg",
    youtubeId: "R_K07FNKii4",
  },
  {
    company: "BMW Group India",
    name: "Vikram Pawah",
    role: "President & CEO",
    title: "The Business Behind Selling 2 Million Cars a Year",
    poster: "/assets/campus-radio/vikram-pawah.jpg",
    youtubeId: "wtPk0NnUTPA",
  },
];
