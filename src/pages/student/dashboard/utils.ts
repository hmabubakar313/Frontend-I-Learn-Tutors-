import MathImage from "@/assets/images/math.svg";
import PhysicsImage from "@/assets/images/physics.svg";

export type SubjectType = "math" | "physics";

export interface SubjectConfig {
  bgImage: string;
  titleColor: string;
}

export const subjectConfig: Record<SubjectType, SubjectConfig> = {
  math: {
    bgImage: MathImage,
    titleColor: "#A168BE",
  },
  physics: {
    bgImage: PhysicsImage,
    titleColor: "#FF9F01",
  },
};
