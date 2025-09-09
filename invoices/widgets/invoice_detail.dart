import 'package:flutter/material.dart';
import 'package:ppv_components/features/finance/model/invoice_view_detail_page_model.dart';


class InvoiceDetailWidget extends StatefulWidget {
  final InvoiceViewDetailPage invoice;

  const InvoiceDetailWidget({
    super.key,
    required this.invoice,
  });

  @override
  State<InvoiceDetailWidget> createState() => _InvoiceDetailWidgetState();
}

class _InvoiceDetailWidgetState extends State<InvoiceDetailWidget> {
  int toggleIndex = 0;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final cs = theme.colorScheme;
    final text = theme.textTheme;

    // mock table data
    final itemColumns = [
      "Item", "HSN/SAC", "Quantity", "Price", "GST", "Total"
    ];
    final itemRows = [
      ["Website Design", "998314", "1", "₹67,796.61", "18%", "₹80,000.00"],
      ["Logo Design", "998391", "1", "₹16,949.15", "18%", "₹20,000.00"],
      ["Hosting (Monthly)", "998315", "2", "₹8,474.58", "18%", "₹20,000.00"],
    ];

    final gstColumns = [
      "HSN/SAC", "Taxable Amount", "CGST", "SGST", "Total Tax"
    ];
    final gstRows = [
      ["998314", "₹67,796.61", "₹6,101.69", "₹6,101.69", "₹12,203.39"],
      ["998391", "₹16,949.15", "₹1,525.42", "₹1,525.42", "₹3,050.85"],
      ["998315", "₹8,474.58", "₹762.71", "₹762.71", "₹1,525.42"],
      ["Total", "₹93,220.34", "₹8,389.83", "₹8,389.83", "₹16,779.66"],
    ];

    final shouldShowSummary = toggleIndex == 0;

    return Container(
      decoration: BoxDecoration(
        color: cs.surface,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [
          BoxShadow(
            color: cs.shadow.withOpacity(0.07),
            blurRadius: 6,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      padding: const EdgeInsets.all(28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Title and status
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                "Invoice Details",
                style: text.headlineSmall?.copyWith(
                  fontWeight: FontWeight.w600,
                  color: cs.onSurface,
                ),
              ),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
                decoration: BoxDecoration(
                  color: cs.secondaryContainer,
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Text(
                  widget.invoice.status,
                  style: TextStyle(
                    color: cs.secondary,
                    fontWeight: FontWeight.w600,
                    fontSize: 13,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          // Party info
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: _PartySection(
                  title: "From",
                  name: "Your Company Name",
                  address: "123 Business Street\nCity, State 12345",
                  gstin: "27AADCB2230M12T",
                  email: "contact@yourcompany.com",
                  phone: "+1 (555) 123-4567",
                  emailColor: cs.primary,
                ),
              ),
              Expanded(
                child: _PartySection(
                  title: "To",
                  name: widget.invoice.customer,
                  address: "456 Client Avenue\nClient City, State 67890",
                  gstin: "29AADCS1234M12T",
                  email: widget.invoice.email,
                  phone: widget.invoice.phone,
                  emailColor: cs.primary,
                ),
              ),
            ],
          ),
          const SizedBox(height: 18),
          // Meta row
          Row(
            children: [
              _MetaColumn(label: "Invoice Number", value: widget.invoice.invoiceId, bold: true),
              _MetaColumn(label: "Invoice Date", value: widget.invoice.date),
              _MetaColumn(label: "Due Date", value: widget.invoice.dueDate),
            ],
          ),
          const SizedBox(height: 14),
          // Toggle Tabs
          Row(
            children: [
              const SizedBox(width: 8),
              _ToggleBtn(
                labels: const ['Items', 'GST Details'],
                selectedIndex: toggleIndex,
                onChanged: (i) => setState(() => toggleIndex = i),
              ),
              const SizedBox(width: 8),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            toggleIndex == 0 ? "Items" : "GST Summary",
            style: text.titleSmall?.copyWith(
              fontWeight: FontWeight.w500,
              color: cs.onSurface,
            ),
          ),
          const SizedBox(height: 6),
          // Dynamic Table
          Expanded(
            child: CustomTable(
              columns: toggleIndex == 0 ? itemColumns : gstColumns,
              rows: toggleIndex == 0 ? itemRows : gstRows,
            ),
          ),
          // Summary block on Items tab only
          if (shouldShowSummary)
            Padding(
              padding: const EdgeInsets.only(top: 16),
              child: Align(
                alignment: Alignment.centerRight,
                child: SizedBox(
                  width: 390,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      _SummaryRow(label: "Subtotal", value: "₹93,220.34", theme: theme),
                      _SummaryRow(label: "CGST (9%)", value: "₹8,389.83", theme: theme),
                      _SummaryRow(label: "SGST (9%)", value: "₹8,389.83", theme: theme),
                      const Divider(thickness: 1, height: 18),
                      _SummaryRow(label: "Total", value: "₹1,20,000.00", bold: true, theme: theme),
                    ],
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

// --------- SUPPORT COMPONENTS BELOW ---------

class _PartySection extends StatelessWidget {
  final String title, name, address, gstin, email, phone;
  final Color emailColor;
  const _PartySection({
    required this.title,
    required this.name,
    required this.address,
    required this.gstin,
    required this.email,
    required this.phone,
    required this.emailColor,
    super.key,
  });
  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final cs = Theme.of(context).colorScheme;
    return Padding(
      padding: const EdgeInsets.only(right: 36.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: text.bodyMedium?.copyWith(fontWeight: FontWeight.bold, color: cs.onSurface)),
          const SizedBox(height: 6),
          Text(name, style: text.titleMedium?.copyWith(fontWeight: FontWeight.bold, color: cs.onSurface)),
          Text(address, style: text.bodyMedium?.copyWith(color: cs.onSurface)),
          Text("GSTIN: $gstin", style: text.bodySmall?.copyWith(color: cs.onSurfaceVariant)),
          InkWell(
            child: Text(email, style: text.bodySmall?.copyWith(color: emailColor, decoration: TextDecoration.underline)),
            onTap: () {},
          ),
          Text(phone, style: text.bodySmall?.copyWith(color: cs.onSurfaceVariant)),
        ],
      ),
    );
  }
}

class _MetaColumn extends StatelessWidget {
  final String label, value;
  final bool bold;
  const _MetaColumn({
    required this.label,
    required this.value,
    this.bold = false,
    super.key,
  });
  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final cs = Theme.of(context).colorScheme;
    return Expanded(
      child: Padding(
        padding: const EdgeInsets.only(right: 32.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: text.bodySmall?.copyWith(color: cs.onSurfaceVariant, fontWeight: FontWeight.w500)),
            const SizedBox(height: 1),
            Text(
              value,
              style: bold
                  ? text.bodyLarge?.copyWith(fontWeight: FontWeight.bold, color: cs.onSurface)
                  : text.bodyLarge?.copyWith(color: cs.onSurface),
            ),
          ],
        ),
      ),
    );
  }
}

class _SummaryRow extends StatelessWidget {
  final String label;
  final String value;
  final bool bold;
  final ThemeData theme;
  const _SummaryRow({required this.label, required this.value, this.bold = false, required this.theme, super.key});
  @override
  Widget build(BuildContext context) {
    final cs = theme.colorScheme;
    final style = bold
        ? TextStyle(fontWeight: FontWeight.bold, fontSize: 17, color: cs.onSurface)
        : TextStyle(fontWeight: FontWeight.normal, color: cs.onSurface);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 2.5),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: style),
          Text(value, style: style),
        ],
      ),
    );
  }
}

// CustomTable & ToggleBtn

class CustomTable extends StatelessWidget {
  final List<String> columns;
  final List<List<String>> rows;
  const CustomTable({required this.columns, required this.rows, super.key});
  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final dataColumns = columns
        .map((col) => DataColumn(
      label: Text(
        col,
        style: TextStyle(fontWeight: FontWeight.bold, color: cs.onSurface),
      ),
    ))
        .toList();
    final dataRows = rows
        .map((row) => DataRow(
      cells: row
          .map((cell) =>
          DataCell(Text(cell, style: TextStyle(color: cs.onSurface))))
          .toList(),
    ))
        .toList();
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: DataTable(
        columns: dataColumns,
        rows: dataRows,
        dataRowHeight: 48,
        headingRowColor:
        MaterialStateProperty.resolveWith<Color?>((_) => cs.surfaceVariant),
        border: TableBorder.symmetric(
          inside: BorderSide(color: cs.surfaceVariant, width: 1),
          outside: BorderSide.none,
        ),
      ),
    );
  }
}

class _ToggleBtn extends StatelessWidget {
  final List<String> labels;
  final int selectedIndex;
  final void Function(int) onChanged;
  const _ToggleBtn({
    required this.labels,
    required this.selectedIndex,
    required this.onChanged,
    super.key,
  });
  @override
  Widget build(BuildContext context) {
    return Row(
      children: List.generate(
        labels.length,
            (i) => Padding(
          padding: const EdgeInsets.only(right: 4.0),
          child: OutlinedButton(
            style: OutlinedButton.styleFrom(
              backgroundColor: selectedIndex == i
                  ? Theme.of(context).colorScheme.surfaceVariant
                  : Colors.transparent,
              side: BorderSide(
                color: selectedIndex == i
                    ? Theme.of(context).colorScheme.primary
                    : Theme.of(context).dividerColor,
              ),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(6),
              ),
              padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
            ),
            onPressed: () => onChanged(i),
            child: Text(
              labels[i],
              style: TextStyle(
                fontWeight:
                selectedIndex == i ? FontWeight.bold : FontWeight.normal,
                color: Theme.of(context).colorScheme.onSurface,
              ),
            ),
          ),
        ),
      ),
    );
  }
}
