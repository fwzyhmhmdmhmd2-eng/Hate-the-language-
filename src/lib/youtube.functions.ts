import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { fetchEnglishCaptions } from "./youtube.server";

export const getCaptions = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ videoId: z.string().regex(/^[\w-]{11}$/) }).parse(d))
  .handler(async ({ data }) => ({ cues: await fetchEnglishCaptions(data.videoId) }));
