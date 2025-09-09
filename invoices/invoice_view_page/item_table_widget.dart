import 'package:flutter/material.dart';
import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/model/item_table_model.dart';

class ItemTableWidget extends StatelessWidget {
  final List<InvoiceItem> items;

  const ItemTableWidget({Key? key, required this.items}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    // Add subtotal/tax/total rows if needed externally
    return DataTable(
      headingRowColor: WidgetStateProperty.all(Colors.grey.shade100),
      columns: const [
        DataColumn(label: Text('Item')),
        DataColumn(label: Text('HSN/SAC')),
        DataColumn(label: Text('Quantity')),
        DataColumn(label: Text('Price')),
        DataColumn(label: Text('GST')),
        DataColumn(label: Text('Total')),
      ],
      rows: items
          .map(
            (item) => DataRow(
          cells: [
            DataCell(Text(item.name)),
            DataCell(Text(item.hsn)),
            DataCell(Text(item.quantity.toString())),
            DataCell(Text('₹${item.price.toStringAsFixed(2)}')),
            DataCell(Text('${item.gst}%')),
            DataCell(Text('₹${item.total.toStringAsFixed(2)}')),
          ],
        ),
      )
          .toList(),
    );
  }
}
