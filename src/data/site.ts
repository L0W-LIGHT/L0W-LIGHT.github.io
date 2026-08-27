export interface SiteInfo {
  name: string;
  headline: string;
  tagline: string;
  note: string;
  techLine: string;
  focus: string[];
  github: string;
  linkedin: string;
  email: string;
  resumePath: string;
  location: string;
}

export const site: SiteInfo = {
  name: "Nikhil Singh",
  headline: "Portfolio",
  tagline:
    "Software engineer interested in backend systems, infrastructure, automation, and building things that work in the real world.",
  note: "I like building things, figuring out why they break, and understanding what happens underneath.",
  techLine: "Go · Python · AWS · Docker · Kubernetes · Terraform",
  focus: ["Backend Systems", "Cloud & Infrastructure", "Automation", "Networking"],
  github: "https://github.com/L0W-LIGHT",
  linkedin: "https://www.linkedin.com/in/nikhil-singh-52a20221b",
  email: "nikhil2003ncs@gmail.com",
  resumePath: "/assets/Nikhil_Singh_Resume.pdf",
  location: "Mumbai, India",
};