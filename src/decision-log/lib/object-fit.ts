import type { BufferAttribute, InterleavedBufferAttribute } from "three"

export type ObjectFitCrop = {
    repeatU: number
    repeatV: number
    fitScaleX: number
    fitScaleY: number
    offsetU: number
    offsetV: number
    uvOffsetU: number
    uvOffsetV: number
}

function getPositionFraction(position: string, axis: "x" | "y") {
    const parts = position.trim().split(/\s+/)
    const value = parts[axis === "x" ? 0 : 1] ?? parts[0] ?? "50%"

    if (value === "left" || value === "top") return 0
    if (value === "right" || value === "bottom") return 1
    if (value === "center") return 0.5

    const percentage = Number.parseFloat(value)
    return value.endsWith("%") && Number.isFinite(percentage) ? percentage / 100 : 0.5
}

/**
 * Replicates CSS object-fit on a WebGL plane: cover crops via UV repeat,
 * contain shrinks the mesh scale (UVs alone can't letterbox).
 *
 * Returns the neutral crop while the media aspect is unknown (e.g. a video
 * before its metadata loads reports 0x0).
 */
export function computeObjectFit(
    planeAspect: number,
    mediaAspect: number,
    objectFit: string,
    objectPosition = "50% 50%",
): ObjectFitCrop {
    const crop: ObjectFitCrop = {
        repeatU: 1,
        repeatV: 1,
        fitScaleX: 1,
        fitScaleY: 1,
        offsetU: 0,
        offsetV: 0,
        uvOffsetU: 0,
        uvOffsetV: 0,
    }
    if (!Number.isFinite(mediaAspect) || mediaAspect <= 0) return crop

    if (objectFit === "cover") {
        if (planeAspect > mediaAspect) {
            crop.repeatV = mediaAspect / planeAspect
        } else {
            crop.repeatU = planeAspect / mediaAspect
        }
    } else if (objectFit === "contain") {
        if (planeAspect > mediaAspect) {
            crop.fitScaleX = mediaAspect / planeAspect
        } else {
            crop.fitScaleY = planeAspect / mediaAspect
        }
    }

    const positionX = getPositionFraction(objectPosition, "x")
    const positionY = getPositionFraction(objectPosition, "y")
    crop.offsetU = (1 - crop.repeatU) * positionX
    crop.offsetV = (1 - crop.repeatV) * (1 - positionY)
    crop.uvOffsetU = (crop.offsetU - positionX * (1 - crop.fitScaleX)) / crop.fitScaleX
    crop.uvOffsetV =
        (crop.offsetV - (1 - positionY) * (1 - crop.fitScaleY)) / crop.fitScaleY

    return crop
}

/** Rewrites a plane's UV grid so the texture samples the cropped region. */
export function applyUvCrop(
    uvAttribute: BufferAttribute | InterleavedBufferAttribute,
    segments: number,
    repeatU: number,
    repeatV: number,
    offsetU = (1 - repeatU) / 2,
    offsetV = (1 - repeatV) / 2,
) {
    for (let iy = 0; iy <= segments; iy++) {
        for (let ix = 0; ix <= segments; ix++) {
            const index = iy * (segments + 1) + ix
            const u = ix / segments
            const v = 1 - iy / segments
            uvAttribute.setXY(index, u * repeatU + offsetU, v * repeatV + offsetV)
        }
    }

    uvAttribute.needsUpdate = true
}
