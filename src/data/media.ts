import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import arm from "../assets/robot.png";
import fingertip from "../assets/fingertip.png";
import type { Localized } from "./site";

const optimize = async (src: ImageMetadata) =>
  (await getImage({ src, width: 720, format: "webp", quality: 88 })).src;

type Preview = { src: string; alt: Localized };

export const previews: Record<string, Preview> = {
  tacbound: {
    src: "/media/egg.jpg",
    alt: { zh: "机械臂放置生鸡蛋的双相机画面", en: "Two camera views of the robot placing a raw egg" },
  },
  "runahead-g1": {
    src: "/media/g1.png",
    alt: { zh: "MuJoCo 仿真中的 G1 侧推恢复和左膝曲线", en: "Simulated G1 recovery and left-knee traces in MuJoCo" },
  },
  "vision-encoder-evaluation": {
    src: await optimize(arm),
    alt: { zh: "机械臂伸向一颗橘子的示意图", en: "Illustration of a robot gripper reaching for a tangerine" },
  },
  "croa-evaluation": {
    src: "/media/croa.png",
    alt: { zh: "CROA 公开稿件中六个模型的定向攻击成功率雷达图", en: "Radar chart of targeted success rates for six models in the CROA manuscript" },
  },
  "electrotactile-thresholds": {
    src: await optimize(fingertip),
    alt: { zh: "指尖接触电极的示意图", en: "Illustration of a fingertip touching an electrode" },
  },
  "scut-metauniverse": {
    src: "/media/campus.jpg",
    alt: { zh: "虚拟校园项目的水彩风格启动画面", en: "Watercolor start screen from the virtual campus project" },
  },
};
