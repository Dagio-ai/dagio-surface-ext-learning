import { z } from "zod";

export const definition = {
  id: "learning-lab",
  version: "0.1.0",
  title: "Learning Lab",
  description: "Learn how Surface renders a layout and runs a Data command.",
  icon: "BookOpen",
  views: [{ id: "empty", title: "Learning layout", renderer: "native-empty" }],
  forms: [],
  actionBars: [
    {
      id: "record-actions",
      title: "Learning actions",
      groups: [{ title: "Records", commands: ["copy"] }],
    },
  ],
  commands: {
    copy: {
      title: "Copy record",
      icon: "Copy",
      effect: "write",
      target: true,
      automatic: false,
      confirmation: true,
      input: z.object({}).strict(),
      output: z
        .object({
          records: z.array(z.record(z.string(), z.json())),
          count: z.number().int(),
        })
        .strict(),
    },
  },
  settings: () => [],
};
