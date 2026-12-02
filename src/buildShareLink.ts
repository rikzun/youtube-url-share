import type { VideoLink } from "./parseVideoLink"
import type { Settings } from "./settings"

const WATCH_URL = "https://youtu.be/"
const SHORTS_URL = "https://youtube.com/shorts/"

export function buildShareLink(link: VideoLink, settings: Settings) {
    const final = new URL((link.shorts ? SHORTS_URL : WATCH_URL) + link.id)

    if (settings.keepTimestamp) {
        const timestamp = link.params.get("t")

        if (timestamp) {
            final.searchParams.set("t", timestamp)
        }
    }

    if (link.shorts) {
        if (settings.keepShareFeature && link.params.get("feature") === "share") {
            final.searchParams.set("feature", "share")
        }

        return final
    }

    if (settings.keepList) {
        const list = link.params.get("list")

        if (list) {
            final.searchParams.set("list", list)
        }
    }

    return final
}