import axios from "axios";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";

export function useContent({ open }: { open?: boolean }) {
  const [contents, setContents] = useState([]);

  useEffect(() => {
    axios
      .get(BACKEND_URL + "/api/v1/content", {
        headers: {
          authorization: localStorage.getItem("token"),
        },
      })
      .then((response) => {
        setContents(response.data.content);
        console.log(contents);
      });
  }, [open]);

  async function deleteContent(contentId: string) {
    await axios.delete(BACKEND_URL + "/api/v1/content", {
      data: {
        contentId,
      },
      headers: {
        authorization: localStorage.getItem("token"),
      },
    });
    setContents((prev) => prev.filter((c) => c._id !== contentId));
  }

  return { contents, deleteContent };
}
