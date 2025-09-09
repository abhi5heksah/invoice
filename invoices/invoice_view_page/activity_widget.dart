import 'package:flutter/material.dart';
import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/model/activity_model.dart';

class ActivityWidget extends StatelessWidget {
  final List<Activity> activities;

  const ActivityWidget({Key? key, required this.activities}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.symmetric(vertical: 8),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              "Activity",
              style: Theme.of(context).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            if (activities.isEmpty)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 16),
                child: Text("No activity yet.", style: TextStyle(color: Colors.grey)),
              )
            else
              ...activities.map((a) => _ActivityEntry(activity: a)).toList(),
          ],
        ),
      ),
    );
  }
}

class _ActivityEntry extends StatelessWidget {
  final Activity activity;

  const _ActivityEntry({Key? key, required this.activity}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    // Display date and time as per your preference
    final formattedDate = _formatDate(activity.timestamp);

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            activity.description,
            style: const TextStyle(
              fontWeight: FontWeight.w500,
              color: Colors.black,
            ),
          ),
          Text(
            formattedDate,
            style: const TextStyle(
              color: Colors.black54,
              fontSize: 13,
            ),
          )
        ],
      ),
    );
  }

  String _formatDate(DateTime date) {
    // Example: Apr 15, 2023 at 10:30 AM
    return "${_month(date.month)} ${date.day}, ${date.year} at ${_formatTime(date)}";
  }

  String _month(int m) {
    const names = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    return names[m - 1];
  }

  String _formatTime(DateTime time) {
    final hour = time.hour % 12 == 0 ? 12 : time.hour % 12;
    final minute = time.minute.toString().padLeft(2, '0');
    final period = time.hour >= 12 ? "PM" : "AM";
    return "$hour:$minute $period";
  }
}
