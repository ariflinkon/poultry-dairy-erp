import SwiftUI
import WidgetKit

// The list of today on the home screen. The app writes the words (lib/src/phone.dart), this only shows them.
struct Today: TimelineEntry {
  let date = Date()
  var title = "", count = "", write = ""
  var lines: [String] = []

  static func saved() -> Today {
    let data = UserDefaults(suiteName: "group.app.farmbook")
    func word(_ key: String) -> String { data?.string(forKey: key) ?? "" }
    return Today(
      title: word("title"), count: word("count"), write: word("write"),
      lines: (0..<3).map { word("line\($0)") }.filter { !$0.isEmpty })
  }
}

struct TodayProvider: TimelineProvider {
  func placeholder(in context: Context) -> Today { Today() }

  func getSnapshot(in context: Context, completion: @escaping (Today) -> Void) { completion(Today.saved()) }

  func getTimeline(in context: Context, completion: @escaping (Timeline<Today>) -> Void) {
    // The app asks for a new one whenever the list changes.
    completion(Timeline(entries: [Today.saved()], policy: .never))
  }
}

struct TodayView: View {
  @Environment(\.colorScheme) private var scheme
  @Environment(\.widgetFamily) private var family
  let today: Today

  private var ink: Color { scheme == .dark ? Color(hex: 0xF3EDE1) : Color(hex: 0x1F1B16) }
  private var field: LinearGradient {
    let colors: [UInt32] = scheme == .dark ? [0x5A430D, 0x3D2D0B, 0x241C0F] : [0xFFE08A, 0xFFC832, 0xF9AE0C]
    return LinearGradient(colors: colors.map { Color(hex: $0) }, startPoint: .topLeading, endPoint: .bottomTrailing)
  }

  var body: some View {
    let words = VStack(alignment: .leading, spacing: 4) {
      HStack(alignment: .center) {
        VStack(alignment: .leading, spacing: 1) {
          if !today.title.isEmpty { Text(today.title).font(.caption).lineLimit(1) }
          // Nobody is signed in when there is no count.
          Group { today.count.isEmpty ? Text("open_once") : Text(verbatim: today.count) }
            .font(.headline).minimumScaleFactor(0.7).lineLimit(2)
        }
        Spacer(minLength: 8)
        if family != .systemSmall && !today.write.isEmpty {
          Link(destination: URL(string: "farmbook://write?homeWidget")!) {
            Text(today.write).font(.headline).padding(.horizontal, 16).frame(minHeight: 44)
              .foregroundColor(scheme == .dark ? Color(hex: 0x1F1B16) : .white)
              .background(scheme == .dark ? Color(hex: 0xFFC21A) : Color(hex: 0x1F1B16))
              .clipShape(RoundedRectangle(cornerRadius: 12))
          }
        }
      }
      ForEach(Array(today.lines.enumerated()), id: \.offset) { _, line in
        Text(line).font(.subheadline).lineLimit(1)
      }
      Spacer(minLength: 0)
    }
    .foregroundColor(ink)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)

    if #available(iOSApplicationExtension 17.0, *) {
      words.containerBackground(for: .widget) { field }
    } else {
      words.padding(14).background(field)
    }
  }
}

extension Color {
  fileprivate init(hex: UInt32) {
    self.init(
      red: Double((hex >> 16) & 255) / 255, green: Double((hex >> 8) & 255) / 255, blue: Double(hex & 255) / 255)
  }
}

@main
struct TodayWidget: Widget {
  var body: some WidgetConfiguration {
    StaticConfiguration(kind: "TodayWidget", provider: TodayProvider()) { TodayView(today: $0) }
      .configurationDisplayName("widget_name")
      .description("widget_about")
      .supportedFamilies([.systemSmall, .systemMedium])
  }
}
