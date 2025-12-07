// basic preprocessor (resize + canvas) used by tableParser; heavy lifting done in tableParser
export default class ImageProcessor {
  static async preprocessFile(file: File, maxDim=2000){
    const bitmap = await createImageBitmap(file)
    const canvas = document.createElement('canvas')
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height))
    canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale)
    const ctx = canvas.getContext('2d')!; ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
    return await new Promise(resolve => canvas.toBlob(b=>resolve(b), 'image/png', 0.9))
  }
}
