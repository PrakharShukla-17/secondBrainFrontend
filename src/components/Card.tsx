import { ShareIcon } from "../icons/ShareIcon";

export interface CardProps{
    type:"twitter"|"youtube"|"instagram"|"reddit"
    link:string,
    title:string
}

export function Card({type,link,title}:CardProps){
    return (
      <div className="max-w-96 rounded shadow-md bg-white border border-slate-200">
        <div className="flex justify-between py-2 ">
          <div className="flex  items-center">
            <div className="pr-2 pl-2">
              <ShareIcon></ShareIcon>
            </div>
            {title}
          </div>
          <div className="flex items-center p-2 gap-1">
            <a href={link} target="_blank"><ShareIcon></ShareIcon></a>
            <ShareIcon></ShareIcon>
          </div>
        </div>

        <div className="p-2">

            {type==="twitter" &&  <blockquote className="twitter-tweet">
            <a href={link}></a>
          </blockquote>}

          {type==="youtube" && <iframe className="w-full" width="460" height="315" src={link.replace("watch?v=","embed/")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}
          
         
        </div>
      </div>
    );
}