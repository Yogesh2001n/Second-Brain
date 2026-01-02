import { CloseIcon } from "../icons/CloseIcon";
import { Button } from "./ui/Button";
import { Input } from "./Input";
import { useRef, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";

enum contentType {
  Youtube = "youtube",
  Twitter = "twitter",
}

export function CreateContentModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const titleRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);
  const [type, setType] = useState(contentType.Youtube);

  async function addContent() {
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;

    await axios.post(
      BACKEND_URL + "/api/v1/content",
      {
        link,
        title,
        type,
      },
      {
        headers: {
          authorization: localStorage.getItem("token"),
        },
      }
    );

    onClose();
  }
  return (
    <div>
      {open && (
        <div className="w-screen h-screen fixed top-0 left-0 bg-black/50 flex justify-center items-center">
          <div className="flex flex-col bg-white/100 h-96 w-96 rounded-md  p-4">
            <div className="flex h-12 w-full justify-end">
              <div
                onClick={onClose}
                className="cursor-pointer hover:scale-110 duration-200"
              >
                <CloseIcon size="xl" />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <Input placeholder="Title" ref={titleRef} />
              <Input placeholder="Link" ref={linkRef} />
              <div className="flex justify-center gap-2">
                <Button
                  text="Youtube"
                  variant={
                    type === contentType.Youtube ? "primary" : "secondary"
                  }
                  size="md"
                  onClick={() => setType(contentType.Youtube)}
                />
                <Button
                  text="Twitter"
                  variant={
                    type === contentType.Twitter ? "primary" : "secondary"
                  }
                  size="md"
                  onClick={() => setType(contentType.Twitter)}
                />
              </div>
              <Button
                variant="primary"
                size="md"
                text="Submit"
                onClick={addContent}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
