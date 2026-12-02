export interface VideoLink {
    id: string
    shorts: boolean
    params: URLSearchParams
}

export function parseVideoLink(origin: string): VideoLink | null {
    let url: URL
    try {
        url = new URL(origin)
    } catch {
        return null
    }

    const isYoutube = url.hostname === "youtube.com" || url.hostname === "www.youtube.com"
    const isYoutuDotBe = url.hostname === "youtu.be"

    if (isYoutuDotBe) {
        const id = url.pathname.split("/")[1]

        return id
            ? { id: id, shorts: false, params: url.searchParams }
            : null
    }

    if (isYoutube && url.pathname === "/watch") {
        const id = url.searchParams.get("v")

        return id
            ? { id: id, shorts: false, params: url.searchParams }
            : null
    }

    if (isYoutube && url.pathname.startsWith("/shorts/")) {
        const id = url.pathname.split("/")[2]

        return id
            ? { id: id, shorts: true, params: url.searchParams }
            : null
    }

    return null
}