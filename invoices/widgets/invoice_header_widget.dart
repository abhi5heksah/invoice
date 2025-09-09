// invoice_header_widget.dart
import 'package:flutter/material.dart';

class InvoiceHeaderWidget extends StatelessWidget {
  final String invoiceNumber;
  const InvoiceHeaderWidget({required this.invoiceNumber, super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final cs = theme.colorScheme;
    final text = theme.textTheme;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 18),
      child: Row(
        children: [
          // Back Arrow
          IconButton(
            onPressed: () {
              Navigator.of(context).pop();
            },
            icon: Icon(Icons.arrow_back, color: cs.onSurface, size: 26),
            tooltip: 'Back',
            style: IconButton.styleFrom(
              minimumSize: const Size(40, 40),
              padding: EdgeInsets.zero,
            ),
          ),
          const SizedBox(width: 2),
          // Main Title and Subtitle
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              RichText(
                text: TextSpan(
                  style: text.headlineSmall?.copyWith(
                    fontWeight: FontWeight.bold,
                    color: cs.onSurface,
                  ),
                  children: [
                    const TextSpan(text: 'Invoice '),
                    TextSpan(
                      text: '#$invoiceNumber',
                      style: const TextStyle(
                        fontWeight: FontWeight.bold,
                        letterSpacing: 0.5,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 4),
              Text(
                "View invoice details and manage payments",
                style: text.bodySmall?.copyWith(color: cs.onSurfaceVariant),
              ),
            ],
          ),
          const Spacer(),
          // Action Buttons
          _HeaderButton(
            icon: Icons.download,
            label: 'Download',
            theme: theme,
          ),
          _HeaderButton(
            icon: Icons.send,
            label: 'Send',
            theme: theme,
          ),
          _HeaderButton(
            icon: Icons.print,
            label: 'Print',
            theme: theme,
          ),
          // Edit Button (highlighted)
          Padding(
            padding: const EdgeInsets.only(left: 6.0),
            child: SizedBox(
              height: 40,
              child: TextButton.icon(
                onPressed: () {},
                icon: Icon(Icons.edit, color: cs.onPrimary, size: 18),
                label: Text('Edit',
                  style: text.bodyMedium?.copyWith(
                    fontWeight: FontWeight.w600,
                    color: cs.onPrimary,
                  ),
                ),
                style: TextButton.styleFrom(
                  backgroundColor: cs.primary,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(7),
                  ),
                  padding: const EdgeInsets.symmetric(horizontal: 18),
                  minimumSize: const Size(0, 40),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _HeaderButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final ThemeData theme;
  const _HeaderButton({
    required this.icon,
    required this.label,
    required this.theme,
    super.key,
  });

  @override
  Widget build(BuildContext context) {
    final cs = theme.colorScheme;
    final text = theme.textTheme;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 3.5),
      child: SizedBox(
        height: 40,
        child: OutlinedButton.icon(
          onPressed: () {},
          icon: Icon(icon, color: cs.onSurface, size: 18),
          label: Text(
            label,
            style: text.bodyMedium?.copyWith(
              color: cs.onSurface,
              fontWeight: FontWeight.w500,
            ),
          ),
          style: OutlinedButton.styleFrom(
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(7)),
            side: BorderSide(color: cs.outline, width: 1.2),
            padding: const EdgeInsets.symmetric(horizontal: 15),
            minimumSize: const Size(0, 40),
            backgroundColor: cs.surface,
          ),
        ),
      ),
    );
  }
}
