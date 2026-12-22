// Chrome rounds the page to 298.08 × 420 pt; redraw it centred on an exact A6 page (105 × 148 mm).
// Usage: swift a6-box.swift file.pdf
import CoreGraphics
import Foundation

let path = CommandLine.arguments[1]
let url = URL(fileURLWithPath: path)
guard let src = CGPDFDocument(url as CFURL) else { fatalError("cannot open \(path)") }

let data = NSMutableData()
var a6 = CGRect(x: 0, y: 0, width: 105 / 25.4 * 72, height: 148 / 25.4 * 72)
guard let consumer = CGDataConsumer(data: data), let ctx = CGContext(consumer: consumer, mediaBox: &a6, nil) else { fatalError("cannot create PDF") }

for i in 1...src.numberOfPages {
  guard let page = src.page(at: i) else { continue }
  let box = page.getBoxRect(.mediaBox)
  let info = [kCGPDFContextMediaBox: Data(bytes: &a6, count: MemoryLayout<CGRect>.size), kCGPDFContextTrimBox: Data(bytes: &a6, count: MemoryLayout<CGRect>.size)] as CFDictionary
  ctx.beginPDFPage(info)
  ctx.translateBy(x: -box.minX - (box.width - a6.width) / 2, y: -box.minY - (box.height - a6.height) / 2)
  ctx.drawPDFPage(page)
  ctx.endPDFPage()
}
ctx.closePDF()
try! data.write(to: url)
