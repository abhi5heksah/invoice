import 'package:flutter/material.dart';
import 'package:ppv_components/features/finance/screens/invoices/widgets/activity.dart';
import 'package:ppv_components/features/finance/screens/invoices/widgets/invoice_header_widget.dart';
import 'package:ppv_components/features/finance/screens/invoices/widgets/payment_status.dart';

import 'invoice_detail.dart';

class InvoiceDetailPageLayout extends StatelessWidget {
  const InvoiceDetailPageLayout({super.key});


  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: LayoutBuilder(
        builder: (context, constraints) {
          // Show desktop-style grid above 900px, stacked vertical below
          if (constraints.maxWidth > 900) {
            return Column(
              children: [
                // Header
                SizedBox(height: 80,
                    child: InvoiceHeaderWidget(invoiceNumber: '11')),
                Expanded(
                  child: Row(
                    children: [
                      // Left: Invoice + action + bottom
                      Expanded(
                        flex: 3,
                        child: Column(
                          children: [
                            // Expanded(flex: 2, child: InvoiceDetailWidget()),
                            // SizedBox(height: 60, child: ActionButtonsWidget()),
                            // Expanded(flex: 3, child: InvoiceTableWidget()),
                          ],
                        ),
                      ),
                      // Right: Payment Status + Activity
                      Expanded(
                        flex: 2,
                        child: Column(
                          children: [
                            Expanded(flex: 2, child: PaymentStatusWidget()),
                            Expanded(flex: 2, child: ActivityWidget()),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            );
          } else {
            // Responsive mobile layout, stacked vertical
            return SingleChildScrollView(
              child: Column(
                children: [
                  SizedBox(height: 80,
                      child: InvoiceHeaderWidget(invoiceNumber: '11',)),
                  InvoiceDetailWidget(invoice: null),
                  // ActionButtonsWidget(),
                  PaymentStatusWidget(),
                  SizedBox(height:80,
                  child: ActivityWidget(),),
                  // ActivityWidget(),
                  // InvoiceTableWidget(),
                ],
              ),
            );
          }
        },
      ),
    );
  }
}

