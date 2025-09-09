enum PaymentStatus {
  paid,
  unpaid,
  partiallyPaid,
  overdue,
}

class PaymentDetail {
  final PaymentStatus status;
  final double amount;
  final DateTime paymentDate;
  final String paymentMethod;
  final String transactionId;

  PaymentDetail({
    required this.status,
    required this.amount,
    required this.paymentDate,
    required this.paymentMethod,
    required this.transactionId,
  });
}