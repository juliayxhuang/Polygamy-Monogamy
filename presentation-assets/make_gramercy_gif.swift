// Gramercy weight-wave GIF for the presentation (not part of the website).
// Usage: swift make_gramercy_gif.swift <font.ttf> <out.gif> <white|clear> [swash]
import Foundation
import CoreText
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

let fontPath = CommandLine.arguments[1], outPath = CommandLine.arguments[2], mode = CommandLine.arguments[3]
let swash = CommandLine.arguments.count > 4
let word = Array("Gramercy")

// ---- TBD values ----
let W = 1280, H = 720                    // pixels
let FPS = 20, SECONDS = 4.0              // 80 frames, loops
let wMin = 200.0, wMax = 900.0           // weight of a quiet letter / the letter at the crest
let sigma = 1.15                          // how many letters the crest spans
let widthFill = 0.70                      // widest frame fills this much of the width
let hold = 0.12                           // fraction of the loop where every letter rests thin, at each end

guard let prov = CGDataProvider(url: URL(fileURLWithPath: fontPath) as CFURL), let cgf = CGFont(prov) else { fatalError("font") }
func font(_ size: CGFloat, _ wght: Double) -> CTFont {
  var attrs: [CFString: Any] = [kCTFontVariationAttribute: [2003265652: wght, 1869640570: 72.0]]
  if swash { attrs[kCTFontFeatureSettingsAttribute] = [[kCTFontFeatureTypeIdentifierKey: 35, kCTFontFeatureSelectorIdentifierKey: 12]] }
  let d = CTFontDescriptorCreateWithAttributes(attrs as CFDictionary)
  return CTFontCreateWithGraphicsFont(cgf, size, nil, d)
}
func line(_ ch: Character, _ size: CGFloat, _ w: Double) -> CTLine {
  let a = NSAttributedString(string: String(ch), attributes: [NSAttributedString.Key(kCTFontAttributeName as String): font(size, w), NSAttributedString.Key(kCTForegroundColorFromContextAttributeName as String): true])
  return CTLineCreateWithAttributedString(a)
}
func adv(_ l: CTLine) -> CGFloat { var a: CGFloat = 0, d: CGFloat = 0, g: CGFloat = 0; return CGFloat(CTLineGetTypographicBounds(l, &a, &d, &g)) }
func weights(_ t: Double) -> [Double] {
  let u = max(0, min(1, (t - hold) / (1 - 2 * hold)))
  let e = u * u * (3 - 2 * u)
  let c = -2.2 + (Double(word.count) + 4.4) * e
  return word.indices.map { i in wMin + (wMax - wMin) * exp(-pow((Double(i) - c) / sigma, 2)) }
}
func width(_ size: CGFloat, _ ws: [Double]) -> CGFloat {
  var x: CGFloat = 0; for (i, ch) in word.enumerated() { x += adv(line(ch, size, ws[i])) }; return x
}
// size: the crest at the widest point fills widthFill of the frame
var size: CGFloat = 200
var widest: CGFloat = 0
for k in 0..<80 { widest = max(widest, width(size, weights(Double(k) / 80))) }
size = size * CGFloat(Double(W) * widthFill) / widest

let frames = Int(Double(FPS) * SECONDS)
guard let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: outPath) as CFURL, UTType.gif.identifier as CFString, frames, nil) else { fatalError("dest") }
CGImageDestinationSetProperties(dest, [kCGImagePropertyGIFDictionary: [kCGImagePropertyGIFLoopCount: 0]] as CFDictionary)
for k in 0..<frames {
  let ws = weights(Double(k) / Double(frames))
  let cs = CGColorSpaceCreateDeviceRGB()
  let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
  if mode == "white" { ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1)); ctx.fill(CGRect(x: 0, y: 0, width: W, height: H)) }
  ctx.setFillColor(CGColor(red: 0, green: 0, blue: 0, alpha: 1))
  ctx.setAllowsFontSmoothing(false); ctx.setShouldAntialias(true)
  var x = (CGFloat(W) - width(size, ws)) / 2
  let y = CGFloat(H) * 0.42
  for (i, ch) in word.enumerated() {
    let l = line(ch, size, ws[i])
    ctx.textPosition = CGPoint(x: x, y: y); CTLineDraw(l, ctx)
    x += adv(l)
  }
  let img = ctx.makeImage()!
  CGImageDestinationAddImage(dest, img, [kCGImagePropertyGIFDictionary: [kCGImagePropertyGIFDelayTime: 1.0 / Double(FPS)]] as CFDictionary)
}
print(CGImageDestinationFinalize(dest) ? "ok \(outPath)" : "failed")
