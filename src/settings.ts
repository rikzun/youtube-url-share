import { Storage } from "./storage"

export class Settings {
    keepTimestamp: boolean
    keepList: boolean
    keepShareFeature: boolean 
    replaceShare: boolean

    constructor() {
        this.keepTimestamp = Storage.keepTimestamp.fallback
        this.keepList = Storage.keepList.fallback
        this.keepShareFeature = Storage.keepShareFeature.fallback
        this.replaceShare = Storage.replaceShare.fallback
    }

    async sync() {
        this.keepTimestamp = await Storage.keepTimestamp.getValue()
        this.keepList = await Storage.keepList.getValue()
        this.keepShareFeature = await Storage.keepShareFeature.getValue()
        this.replaceShare = await Storage.replaceShare.getValue()

        Storage.keepTimestamp.watch((value) => this.keepTimestamp = value)
        Storage.keepList.watch((value) => this.keepList = value)
        Storage.keepShareFeature.watch((value) => this.keepShareFeature = value)
        Storage.replaceShare.watch((value) => this.replaceShare = value)
    }
}