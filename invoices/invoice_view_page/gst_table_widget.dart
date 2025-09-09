import 'package:flutter/material.dart';
import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/model/gst_table_model.dart';

class GstDetailWidget extends StatelessWidget {
  final List<GstDetail> details;
  const GstDetailWidget({Key? key, required this.details}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: details
          .map((d) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 4.0),
        child: Text('${d.label}: ₹${d.amount.toStringAsFixed(2)}'),
      ))
          .toList(),
    );
  }
}
