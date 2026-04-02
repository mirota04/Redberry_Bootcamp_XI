import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  ok: boolean;
  message: string;
};

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse<Data>,
) {
  res.status(200).json({ ok: true, message: "Hello from /api/hello" });
}
