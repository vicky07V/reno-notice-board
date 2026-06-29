import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  const id = Number(req.query.id);

  if (req.method === "GET") {
    try {
      const notice = await prisma.notice.findUnique({
        where: { id },
      });

      return res.status(200).json(notice);
    } catch {
      return res.status(500).json({
        error: "Failed to fetch notice",
      });
    }
  }

  if (req.method === "PUT") {
    const { title, body, category, priority, publishDate, image } = req.body;

    try {
      const notice = await prisma.notice.update({
        where: { id },
        data: {
          title,
          body,
          category,
          priority,
          publishDate: new Date(publishDate),
          image,
        },
      });

      return res.status(200).json(notice);
    } catch {
      return res.status(500).json({
        error: "Failed to update notice",
      });
    }
  }

  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({
        where: { id },
      });

      return res.status(200).json({
        message: "Notice deleted successfully",
      });
    } catch {
      return res.status(500).json({
        error: "Failed to delete notice",
      });
    }
  }

  return res.status(405).json({
    error: "Method Not Allowed",
  });
}