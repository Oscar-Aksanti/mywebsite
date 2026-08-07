export type Stat = {
  id: "youtube" | "linkedin" | "community" | "certified";
  value: number;
  suffix: string;
};

export const stats: Stat[] = [
  { id: "youtube", value: 23000, suffix: "+" },
  { id: "linkedin", value: 7000, suffix: "+" },
  { id: "community", value: 20000, suffix: "+" },
  { id: "certified", value: 1000, suffix: "+" },
];
