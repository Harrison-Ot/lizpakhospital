import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { presentationVideos } from "@/content/hospital";

type VideoItem = (typeof presentationVideos)[number];

export function VideoStories({ videos }: { videos: VideoItem[] }) {
  return <div className="video-grid">{videos.map((video, index) => {
    const localPath = join(process.cwd(), "public", video.src.replace(/^\//, ""));
    const isReady = existsSync(localPath);

    return <article className="video-card" key={video.src}>
      <div className="video-frame">
        {isReady ? <video controls preload="metadata" poster={video.poster} aria-label={video.title}><source src={video.src} type="video/mp4" />Your browser does not support the video element.</video> : <><Image src={video.poster} alt="" fill sizes="(max-width: 760px) 90vw, 44vw" className="cover" /><div className="video-placeholder"><span className="video-slot-number">SLOT {String(index + 1).padStart(2, "0")}</span><span className="video-placeholder-label">PRESENTATION VIDEO</span><span className="video-placeholder-title">Add approved footage</span></div></>}
      </div>
      <div className="video-card-copy"><div><span className="sample-chip">SAMPLE SLOT</span><h3>{video.title}</h3><p>{video.description}</p></div><code>{video.editPath}</code></div>
    </article>;
  })}</div>;
}
