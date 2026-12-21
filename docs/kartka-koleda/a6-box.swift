// Chrome rounds the page to 298.08 × 420 pt; trim it symmetrically to exact A6 (105 × 148 mm).
// Usage: swift a6-box.swift file.pdf
import Foundation
import PDFKit

let path = CommandLine.arguments[1]
guard let doc = PDFDocument(url: URL(fileURLWithPath: path)) else { fatalError("cannot open \(path)") }

let a6 = CGSize(width: 105 / 25.4 * 72, height: 148 / 25.4 * 72)
for i in 0..<doc.pageCount {
  guard let page = doc.page(at: i) else { continue }
  let box = page.bounds(for: .mediaBox)
  let rect = CGRect(
    x: box.minX + (box.width - a6.width) / 2,
    y: box.minY + (box.height - a6.height) / 2,
    width: a6.width,
    height: a6.height
  )
  for kind in [PDFDisplayBox.mediaBox, .cropBox, .trimBox] { page.setBounds(rect, for: kind) }
}
guard doc.write(toFile: path) else { fatalError("cannot write \(path)") }
