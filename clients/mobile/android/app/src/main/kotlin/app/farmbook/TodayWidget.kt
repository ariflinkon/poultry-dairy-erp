package app.farmbook

import android.appwidget.AppWidgetManager
import android.content.Context
import android.content.SharedPreferences
import android.net.Uri
import android.view.View
import android.widget.RemoteViews
import es.antonborri.home_widget.HomeWidgetLaunchIntent
import es.antonborri.home_widget.HomeWidgetProvider

/** The list of today on the home screen. The app writes the words (lib/src/phone.dart), this only shows them. */
class TodayWidget : HomeWidgetProvider() {
    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray,
        widgetData: SharedPreferences,
    ) {
        val count = widgetData.getString("count", null)
        val views = RemoteViews(context.packageName, R.layout.today_widget)
        if (count.isNullOrEmpty()) {
            // Nobody is signed in.
            views.setTextViewText(R.id.title, context.getString(R.string.app_name))
            views.setTextViewText(R.id.count, context.getString(R.string.widget_open))
            views.setTextViewText(R.id.lines, "")
            views.setViewVisibility(R.id.write, View.GONE)
        } else {
            val lines = (0..2).mapNotNull { widgetData.getString("line$it", null) }.filter { it.isNotEmpty() }
            views.setTextViewText(R.id.title, widgetData.getString("title", ""))
            views.setTextViewText(R.id.count, count)
            views.setTextViewText(R.id.lines, lines.joinToString("\n"))
            views.setTextViewText(R.id.write, widgetData.getString("write", ""))
            views.setViewVisibility(R.id.write, View.VISIBLE)
        }
        val app = MainActivity::class.java
        views.setOnClickPendingIntent(R.id.widget, HomeWidgetLaunchIntent.getActivity(context, app))
        views.setOnClickPendingIntent(
            R.id.write,
            HomeWidgetLaunchIntent.getActivity(context, app, Uri.parse("farmbook://write")),
        )
        appWidgetIds.forEach { appWidgetManager.updateAppWidget(it, views) }
    }
}
