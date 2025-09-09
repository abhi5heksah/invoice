import 'package:flutter/material.dart';

class InvoiceDetailPage extends StatelessWidget {
  final Invoice invoice; // Your model from mock DB

  const InvoiceDetailPage({Key? key, required this.invoice}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final isLargeScreen = constraints.maxWidth > 1000;
        return Scaffold(
          appBar: AppBar(
            title: Text('Invoice #${invoice.number}'),
            actions: [
              // Action buttons (Download, Print, etc.)
            ],
          ),
          body: Padding(
            padding: EdgeInsets.all(16),
            child: isLargeScreen
                ? Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // LEFT DETAILS CARD
                Expanded(
                  flex: 3,
                  child: InvoiceLeftDetail(invoice: invoice),
                ),
                SizedBox(width: 16),
                // RIGHT STATUS + ACTIVITY
                Expanded(
                  flex: 2,
                  child: Column(
                    children: [
                      PaymentStatusWidget(status: invoice.status),
                      SizedBox(height: 16),
                      ActivityWidget(activities: invoice.activity),
                    ],
                  ),
                ),
              ],
            )
                : ListView(
              children: [
                InvoiceLeftDetail(invoice: invoice),
                SizedBox(height: 16),
                PaymentStatusWidget(status: invoice.status),
                SizedBox(height: 16),
                ActivityWidget(activities: invoice.activity),
              ],
            ),
          ),
        );
      },
    );
  }
}
