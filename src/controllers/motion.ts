import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase);

CustomEase.create("waen-flow", "M0,0 C0.2,0 0.12,1 1,1");
CustomEase.create("waen-snap", "M0,0 C0.7,0 0.15,1 1,1");

export { gsap, ScrollTrigger, SplitText, useGSAP };
