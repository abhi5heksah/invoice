import 'package:flutter/material.dart';
import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/model/payment_model.dart';

// Update to accept full PaymentDetail
class PaymentStatusWidget extends StatelessWidget {
  final PaymentDetail payment;

  const PaymentStatusWidget({Key? key, required this.payment}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    Color statusColor;
    String statusLabel;
    switch (payment.status) {
      case PaymentStatus.paid:
        statusLabel = "Paid";
        statusColor = Colors.green;
        break;
      case PaymentStatus.overdue:
        statusLabel = "Overdue";
        statusColor = Colors.red;
        break;
      case PaymentStatus.partiallyPaid:
        statusLabel = "Partially Paid";
        statusColor = Colors.orange;
        break;
      case PaymentStatus.unpaid:
      default:
        statusLabel = "Unpaid";
        statusColor = Colors.grey;
    }

    return Card(
      margin: const EdgeInsets.symmetric(vertical: 8),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              "Payment Status",
              style: Theme.of(context).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Text("Status", style: const TextStyle(fontWeight: FontWeight.w500)),
                const Spacer(),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                  decoration: BoxDecoration(
                    color: statusColor.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    statusLabel,
                    style: TextStyle(color: statusColor, fontWeight: FontWeight.bold),
                  ),
                ),
              ],
            ),
            const Divider(height: 28, thickness: 1),
            _DetailLine(label: "Amount", value: "₹${payment.amount.toStringAsFixed(2)}"),
            _DetailLine(label: "Payment Date", value: "${_formatDate(payment.paymentDate)}"),
            _DetailLine(label: "Payment Method", value: payment.paymentMethod),
            _DetailLine(label: "Transaction ID", value: payment.transactionId),
          ],
        ),
      ),
    );
  }

  String _formatDate(DateTime date) {
    // Format as yyyy-mm-dd or any style you like
    return "${date.year}-${_twoDigit(date.month)}-${_twoDigit(date.day)}";
  }

  String _twoDigit(int n) => n.toString().padLeft(2, '0');
}

class _DetailLine extends StatelessWidget {
  final String label;
  final String value;

  const _DetailLine({required this.label, required this.value, Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Row(
        children: [
          Text(label, style: const TextStyle(color: Colors.black54)),
          const Spacer(),
          Text(value, style: const TextStyle(fontWeight: FontWeight.w600)),
        ],
      ),
    );
  }
}
