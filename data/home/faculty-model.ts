// "Faculty Model" section, ported from the Masters' Union staging homepage
// (section.modalmaster.new). Photos and company logos live in
// public/assets/faculty-model/.

export type FacultyMember = { name: string; role: string; photo: string; logo: string; org: string };

export type FacultyGroup = {
  id: string;
  share: number;
  title: string;
  note: string;
  people: FacultyMember[];
};

export const FACULTY_URL = "https://mastersunion.org/masterspage";

export const FACULTY_GROUPS: FacultyGroup[] = [
  {
    id: "practitioners",
    share: 40,
    title: "Industry Practitioners",
    note: "Leaders and entrepreneurs sharing real-world insights",
    people: [
      { name: "Mr. Rajat Mathur", role: "Managing Director", photo: "/assets/faculty-model/photo1.webp", logo: "/assets/faculty-model/image24.webp", org: "Morgan Stanley" },
      { name: "Mr. Naveen Munjal", role: "Managing Director", photo: "/assets/faculty-model/photo2.webp", logo: "/assets/faculty-model/image25.webp", org: "Hero Electric" },
      { name: "Mr. Arjun Vaidya", role: "Founder", photo: "/assets/faculty-model/photo3.webp", logo: "/assets/faculty-model/group1171280657.svg", org: "Dr. Vaidya's" },
      { name: "Mr. Manoj Kohli", role: "Former Country Head", photo: "/assets/faculty-model/photo4.webp", logo: "/assets/faculty-model/frame2043683489.webp", org: "SoftBank" },
      { name: "Captain Raghu Raman", role: "Former President", photo: "/assets/faculty-model/photo5.webp", logo: "/assets/faculty-model/image26.webp", org: "Reliance" },
      { name: "Mr Rohit Kapoor", role: "CEO, Food Marketplace", photo: "/assets/faculty-model/photo6.webp", logo: "/assets/faculty-model/image27.webp", org: "Swiggy" },
    ],
  },
  {
    id: "full-time",
    share: 30,
    title: "Full-Time Faculty",
    note: "Dedicated educators shaping core learning",
    people: [
      { name: "Dr. Garima Chaklader", role: "Ph.D", photo: "/assets/faculty-model/photo7.webp", logo: "/assets/faculty-model/frame1321317330.webp", org: "IIM Bangalore" },
      { name: "Dr. Vipin Sreekumar", role: "Ph.D", photo: "/assets/faculty-model/photo8.webp", logo: "/assets/faculty-model/image28.webp", org: "IIM Calcutta" },
      { name: "Dr. Kashika Sud", role: "Ph.D", photo: "/assets/faculty-model/photo9.webp", logo: "/assets/faculty-model/image29.webp", org: "IIM Ahmedabad" },
      { name: "Dr. Bhupesh Manoharan", role: "Ph.D", photo: "/assets/faculty-model/photo10.webp", logo: "/assets/faculty-model/image30.webp", org: "IIM Calcutta" },
      { name: "Dr. Nandini Seth", role: "Ph.D", photo: "/assets/faculty-model/photo11.webp", logo: "/assets/faculty-model/image31.webp", org: "IIM Bangalore" },
      { name: "Dr. Manu Prasad", role: "Ph.D", photo: "/assets/faculty-model/photo12.webp", logo: "/assets/faculty-model/image32.webp", org: "IIM Tiruchirappalli" },
    ],
  },
  {
    id: "visiting",
    share: 30,
    title: "Visiting Faculty",
    note: "Professors from Harvard, Stanford and Wharton",
    people: [
      { name: "Dr. Zal Phiroz", role: "Adjunct Professor, Supply Chain & Operations", photo: "/assets/faculty-model/photo13.webp", logo: "/assets/faculty-model/image33.webp", org: "Harvard University" },
      { name: "Mr. Daniel Garett", role: "Executive Director", photo: "/assets/faculty-model/photo14.webp", logo: "/assets/faculty-model/frame1321317065.webp", org: "Cornell University" },
      { name: "Mr. Rajat Baijal", role: "Adjunct Professor, Enterprise Risk Management", photo: "/assets/faculty-model/photo15.webp", logo: "/assets/faculty-model/image34.webp", org: "Columbia University" },
      { name: "Dr. Shad Morris", role: "Adjunct Professor, Management", photo: "/assets/faculty-model/photo16.webp", logo: "/assets/faculty-model/frame13213170651.webp", org: "MIT Sloan" },
      { name: "Dr. Lan Ma", role: "Adjunct Professor of Business", photo: "/assets/faculty-model/photo17.webp", logo: "/assets/faculty-model/image35.webp", org: "NYU Shanghai" },
      { name: "Dr. Rajesh Bhargave", role: "Associate Professor of Marketing", photo: "/assets/faculty-model/photo18.webp", logo: "/assets/faculty-model/image36.webp", org: "Imperial College London" },
    ],
  },
];
