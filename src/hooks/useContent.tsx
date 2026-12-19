import { useEffect, useState } from "react";
import { BACKEND_URL } from "../Config";
import axios from "axios";

interface Tag {
  _id: string;
  title: string;
}

interface Content {
  _id: string;
  title: string;
  link: string;
  type: "youtube" | "twitter" | "document" | "link";
  tags: Tag[];
}

export function useContent() {
  const [contents, setContent] = useState<Content[]>([]);

  async function refresh() {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await axios.get<{ content: Content[] }>(
        `${BACKEND_URL}/api/v1/content`,
        {
          headers: {
            Authorization: token,
          },
        }
      );
      setContent(response.data.content);
    } catch (error) {
      console.error("Failed to fetch content:", error);
    }
  }

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 10 * 1000);

    return () => clearInterval(interval);
  }, []);

  return { contents, setContent, refresh };
}
