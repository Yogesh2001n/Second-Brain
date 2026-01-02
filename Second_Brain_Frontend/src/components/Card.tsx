import { DeleteIcon } from "../icons/DeleteIcon";
import { ShareIcon } from "../icons/ShareIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YouTubeIcon } from "../icons/YoutubeIcon";

interface CardProp {
  id: string;
  onDelete: (id: string) => void;
  title: string;
  link: string;
  type: "twitter" | "youtube";
  onClick?: () => void;
}

export function Card(props: CardProp) {
  return (
    <div className="max-w-80 min-w-80 border shadow-md border-gray-200 rounded-md min-h-48 h-full">
      <div className=" flex p-2 justify-between mt-2">
        <div className="flex text-xl font-semi-bold gap-2 items-center">
          {props.type === "youtube" ? <YouTubeIcon /> : <TwitterIcon />}
          {props.title}
        </div>
        <div className="flex items-center gap-2">
          <div>
            <a href={props.link} target="_blank">
              <ShareIcon size="lg" />
            </a>
          </div>
          <div
            onClick={() => props.onDelete(props.id)}
            className="cursor-pointer"
          >
            <DeleteIcon size="lg" />
          </div>
        </div>
      </div>
      <div className="w-full p-2 flex flex-col justify-center h-full min-h-48 ">
        {props.type === "youtube" && (
          <iframe
            src={props.link.replace("watch", "embed").replace("?v=", "/")}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        )}
        {props.type === "twitter" && (
          <blockquote className="twitter-tweet">
            <a href={props.link.replace("x.com", "twitter.com")}></a>
          </blockquote>
        )}
      </div>
    </div>
  );
}
