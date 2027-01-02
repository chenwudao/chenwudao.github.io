import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import fingertip from "../assets/fingertip.png";
import type { Localized } from "./site";

const optimize = async (src: ImageMetadata) =>
  (await getImage({ src, width: 720, format: "webp", quality: 88 })).src;

type Preview = { src: string; alt: Localized };

export const previews: Record<string, Preview> = {
  wholedex: {
    src: "/media/wholedex-framework.png",
    alt: { zh: "WholeDex 的动作预测、全身控制与训练方案", en: "WholeDex policy, controllers and proposed training loop" },
  },
  foredex: {
    src: "/media/foredex-framework.png",
    alt: { zh: "ForeDex 从前臂肌电信号到灵巧手关节的映射", en: "ForeDex mapping from forearm sEMG to hand targets" },
  },
  tacbound: {
    src: "/media/egg.jpg",
    alt: { zh: "机械臂放置生鸡蛋的双相机画面", en: "Two camera views of the robot placing a raw egg" },
  },
  "runahead-g1": {
    src: "/media/g1.png",
    alt: { zh: "MuJoCo 仿真中的 G1 侧推恢复和左膝曲线", en: "Simulated G1 recovery and left-knee traces in MuJoCo" },
  },
  "vision-encoder-evaluation": {
    src: "/media/is-attack.png",
    alt: { zh: "IS-Attack 方法框架及下游图像描述示例", en: "IS-Attack framework and downstream captioning example" },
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
