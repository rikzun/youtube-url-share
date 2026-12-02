export namespace Storage {
    export const keepTimestamp = storage.defineItem<boolean>(
        "sync:keepTimestamp",
        { fallback: true }
    )

    export const keepList = storage.defineItem<boolean>(
        "sync:keepList",
        { fallback: false }
    )

    export const keepShareFeature = storage.defineItem<boolean>(
        "sync:keepShareFeature",
        { fallback: false }
    )

    export const replaceShare = storage.defineItem<boolean>(
        "sync:replaceShare",
        { fallback: true }
    )
}
