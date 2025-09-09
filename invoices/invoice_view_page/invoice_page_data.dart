import 'package:flutter/material.dart';
import 'package:ppv_components/features/finance/model/invoice_model.dart';
import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/data/gst_mockdb.dart';
import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/data/item_table_mockdb.dart';
import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/gst_table_widget.dart';
import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/item_table_widget.dart';

class InvoiceLeftDetail extends StatefulWidget {
  final Invoice invoice;

  const InvoiceLeftDetail({Key? key, required this.invoice}) : super(key: key);

  @override
  State<InvoiceLeftDetail> createState() => _InvoiceLeftDetailState();
}

class _InvoiceLeftDetailState extends State<InvoiceLeftDetail> {
  int selectedTab = 0;

  @override
  Widget build(BuildContext context) {
    final invoice = widget.invoice;
    return Card(
      margin: const EdgeInsets.symmetric(vertical: 8),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              "Invoice Details",
              style: Theme.of(
                context,
              ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: _InvoicePartyBox(title: "From", party: invoice.sender),
                ),
                const SizedBox(width: 28),
                Expanded(
                  child: _InvoicePartyBox(
                    title: "To",
                    party: invoice.recipient,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                _MetaLine(label: "Invoice Number", value: invoice.number),
                const SizedBox(width: 32),
                _MetaLine(
                  label: "Invoice Date",
                  value: _formatDate(invoice.date),
                ),
                const SizedBox(width: 32),
                _MetaLine(
                  label: "Due Date",
                  value: _formatDate(invoice.dueDate),
                ),
              ],
            ),
            const SizedBox(height: 20),
            Row(
              children: [
                _TabButton(
                  label: "Items",
                  selected: selectedTab == 0,
                  onTap: () => setState(() => selectedTab = 0),
                ),
                const SizedBox(width: 10),
                _TabButton(
                  label: "GST Details",
                  selected: selectedTab == 1,
                  onTap: () => setState(() => selectedTab = 1),
                ),
              ],
            ),
            const SizedBox(height: 18),

            // Dynamically load data from mock db and display
            if (selectedTab == 0)
              ItemTableWidget(items: mockItems, totals: invoice.totals)
            else
              GstDetailWidget(details: mockGstDetails),

            const SizedBox(height: 16),
            if (invoice.notes != null && invoice.notes!.isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(bottom: 8.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      "Notes",
                      style: Theme.of(context).textTheme.titleSmall?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    Text(invoice.notes!),
                  ],
                ),
              ),
            if (invoice.terms != null && invoice.terms!.isNotEmpty)
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    "Terms & Conditions",
                    style: Theme.of(context).textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  ...invoice.terms!.map(
                    (term) =>
                        Text('${invoice.terms!.indexOf(term) + 1}. $term'),
                  ),
                ],
              ),
          ],
        ),
      ),
    );
  }

  String _formatDate(DateTime date) =>
      "${date.year}-${date.month.toString().padLeft(2, '0')}-${date.day.toString().padLeft(2, '0')}";
}

// _InvoicePartyBox, _MetaLine, _TabButton as you have above—unchanged.

class _InvoicePartyBox extends StatelessWidget {
  final String title;
  final Path party;

  const _InvoicePartyBox({required this.title, required this.party,super.key})

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
        ),
        const SizedBox(height: 6),
        Text(
          party.name,
          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15),
        ),
        Text(party.address),
        Text(
          'GSTIN: ${party.gstin}',
          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
        ),
        GestureDetector(
          onTap: () => {}, // open email handler, optional
          child: Text(
            party.email,
            style: const TextStyle(
              color: Colors.blue,
              fontWeight: FontWeight.w500,
              decoration: TextDecoration.underline,
            ),
          ),
        ),
        Text(party.phone),
      ],
    );
  }
}

class _MetaLine extends StatelessWidget {
  final String label;
  final String value;

  const _MetaLine({required this.label, required this.value, Key? key})
    : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Text('$label: ', style: const TextStyle(fontWeight: FontWeight.w500)),
        Text(value),
      ],
    );
  }
}

class _TabButton extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _TabButton({
    required this.label,
    required this.selected,
    required this.onTap,
    Key? key,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 22),
        decoration: BoxDecoration(
          color: selected ? Colors.grey.shade200 : Colors.transparent,
          borderRadius: BorderRadius.circular(6),
          border: Border.all(
            color: selected ? Colors.grey.shade400 : Colors.grey.shade300,
          ),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontWeight: FontWeight.bold,
            color: selected ? Colors.black : Colors.grey,
          ),
        ),
      ),
    );
  }
}

class _ItemsTable extends StatelessWidget {
  final List<InvoiceItem> items;
  final InvoiceTotals totals;

  const _ItemsTable({required this.items, required this.totals, Key? key})
    : super(key: key);

  @override
  Widget build(BuildContext context) {
    return DataTable(
      headingRowColor: MaterialStateProperty.all(Colors.grey.shade100),
      columns: const [
        DataColumn(label: Text('Item')),
        DataColumn(label: Text('HSN/SAC')),
        DataColumn(label: Text('Quantity')),
        DataColumn(label: Text('Price')),
        DataColumn(label: Text('GST')),
        DataColumn(label: Text('Total')),
      ],
      rows: [
        ...items.map(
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
        ),
        // Subtotal, taxes, total summary as custom rows
        DataRow(
          cells: [
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(
              Text('Subtotal', style: TextStyle(fontWeight: FontWeight.w500)),
            ),
            DataCell(
              Text(
                '₹${totals.subtotal.toStringAsFixed(2)}',
                style: const TextStyle(fontWeight: FontWeight.bold),
              ),
            ),
          ],
        ),
        DataRow(
          cells: [
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(Text('')),
            DataCell(
              Text(
                'CGST (${totals.cgstPercent}%)',
                style: const TextStyle(fontWeight: FontWeight.w500),
              ),
            ),
            DataCell(Text('₹${totals.cgst.toStringAsFixed(2)}')),
          ],
        ),
        DataRow(
          cells: [
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(Text('')),
            DataCell(
              Text(
                'SGST (${totals.sgstPercent}%)',
                style: const TextStyle(fontWeight: FontWeight.w500),
              ),
            ),
            DataCell(Text('₹${totals.sgst.toStringAsFixed(2)}')),
          ],
        ),
        DataRow(
          cells: [
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(Text('')),
            const DataCell(
              Text('Total', style: TextStyle(fontWeight: FontWeight.bold)),
            ),
            DataCell(
              Text(
                '₹${totals.total.toStringAsFixed(2)}',
                style: const TextStyle(fontWeight: FontWeight.bold),
              ),
            ),
          ],
        ),
      ],
      showBottomBorder: true,
      dividerThickness: 1,
      dataRowMinHeight: 42,
      headingTextStyle: const TextStyle(fontWeight: FontWeight.bold),
    );
  }
}

class _GstDetailsBox extends StatelessWidget {
  final List<GstDetail> gstDetails;

  const _GstDetailsBox({required this.gstDetails, Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    // Replace with your actual GST detail display.
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: gstDetails
          .map(
            (d) => Padding(
              padding: const EdgeInsets.symmetric(vertical: 6),
              child: Text('${d.label}: ₹${d.amount.toStringAsFixed(2)}'),
            ),
          )
          .toList(),
    );
  }
}
