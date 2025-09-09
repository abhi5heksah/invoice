import 'package:ppv_components/features/finance/screens/invoices/invoice_view_page/model/payment_model.dart';

final mockPayment = PaymentDetail(
  status: PaymentStatus.paid,
  amount: 120000.0,
  paymentDate: DateTime(2023, 4, 15),
  paymentMethod: "Bank Transfer",
  transactionId: "TXN123456789",
);
